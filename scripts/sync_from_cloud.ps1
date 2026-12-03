param(
  [switch]$SkipPull,
  [switch]$DryRun
)

$ErrorActionPreference = "Stop"
$RepoDir = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$SrcSkills = Join-Path $RepoDir "skills"

if (-not (Test-Path $SrcSkills)) {
  throw "skills directory not found at $SrcSkills"
}

if (-not $SkipPull) {
  $status = git -C $RepoDir status --porcelain
  if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "Pulling latest holz2022/web-design-sucaiku (origin/main)..."
    if ($DryRun) {
      Write-Host "  [dry-run] git -C $RepoDir pull --ff-only origin main"
    } else {
      git -C $RepoDir pull --ff-only origin main
    }
  } else {
    Write-Host "Local repo has uncommitted changes; skipping git pull."
  }
}

$Targets = @(
  (Join-Path $env:USERPROFILE ".agents\skills"),
  (Join-Path $env:USERPROFILE ".gemini\config\skills"),
  (Join-Path $env:USERPROFILE ".codex\skills")
)

foreach ($opt in @(
  (Join-Path $env:USERPROFILE ".claude\skills"),
  (Join-Path $env:USERPROFILE ".kimi\skills"),
  (Join-Path $env:USERPROFILE ".workbuddy\skills"),
  (Join-Path $env:USERPROFILE ".hermes\skills")
)) {
  if (Test-Path (Split-Path $opt -Parent)) {
    $Targets += $opt
  }
}

$SkillDirs = Get-ChildItem -Path $SrcSkills -Directory | Where-Object {
  Test-Path (Join-Path $_.FullName "SKILL.md")
}

Write-Host "Design skills to sync: $($SkillDirs.Count)"
foreach ($target in $Targets) {
  Write-Host "Target -> $target"
  if (-not $DryRun) {
    New-Item -ItemType Directory -Path $target -Force | Out-Null
  }
  foreach ($skill in $SkillDirs) {
    $dst = Join-Path $target $skill.Name
    if ($DryRun) {
      Write-Host "  [dry-run] sync $($skill.Name) -> $dst"
      continue
    }
    $savedCfg = $null
    $cfgPath = Join-Path $dst "config.json"
    if ((Test-Path $cfgPath) -and -not ((Get-Item $dst).Attributes -band [IO.FileAttributes]::ReparsePoint)) {
      $savedCfg = [System.IO.Path]::GetTempFileName()
      Copy-Item -Path $cfgPath -Destination $savedCfg -Force
    }
    if (Test-Path $dst) {
      Remove-Item -Path $dst -Recurse -Force
    }
    Copy-Item -Path $skill.FullName -Destination $dst -Recurse -Force
    if ($savedCfg -and (Test-Path $savedCfg)) {
      Move-Item -Path $savedCfg -Destination (Join-Path $dst "config.json") -Force
    }
  }
}

Write-Host "Done. Synced $($SkillDirs.Count) design skills across $($Targets.Count) targets."
