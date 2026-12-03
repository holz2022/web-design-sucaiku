#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
SRC_SKILLS="$REPO_DIR/skills"

SKIP_PULL=false
DRY_RUN=false

for arg in "$@"; do
  case "$arg" in
    --skip-pull) SKIP_PULL=true ;;
    --dry-run) DRY_RUN=true ;;
    -h|--help)
      echo "Usage: $(basename "$0") [--skip-pull] [--dry-run]"
      echo "Sync all curated design skills from holz2022/web-design-sucaiku to local AI coding tools without touching unrelated skills."
      exit 0
      ;;
    *)
      echo "Unknown option: $arg" >&2
      exit 1
      ;;
  esac
done

if [ ! -d "$SRC_SKILLS" ]; then
  echo "Error: skills directory not found at $SRC_SKILLS" >&2
  exit 1
fi

if [ "$SKIP_PULL" = false ]; then
  if [ -n "$(git -C "$REPO_DIR" status --porcelain)" ]; then
    echo "Local repo has uncommitted changes; skipping git pull (--skip-pull implied)."
  else
    echo "Pulling latest holz2022/web-design-sucaiku (origin/main)..."
    if [ "$DRY_RUN" = true ]; then
      echo "  [dry-run] git -C $REPO_DIR pull --ff-only origin main"
    else
      git -C "$REPO_DIR" pull --ff-only origin main
    fi
  fi
fi

# Always sync to core global agent dirs; sync optional client dirs if their config root exists
TARGETS=(
  "$HOME/.agents/skills"
  "$HOME/.gemini/config/skills"
  "$HOME/.codex/skills"
)
for opt in \
  "$HOME/.claude/skills" \
  "$HOME/.kimi/skills" \
  "$HOME/.workbuddy/skills" \
  "$HOME/.hermes/skills"
do
  parent="$(dirname "$opt")"
  if [ -d "$parent" ]; then
    TARGETS+=("$opt")
  fi
done

sync_skill() {
  local src="$1"
  local dst_root="$2"
  local name
  name="$(basename "$src")"
  local dst="$dst_root/$name"

  if [ "$DRY_RUN" = true ]; then
    echo "  [dry-run] sync $name -> $dst"
    return
  fi

  local saved_cfg=""
  if [ -f "$dst/config.json" ] && [ ! -L "$dst" ]; then
    saved_cfg="$(mktemp)"
    cp "$dst/config.json" "$saved_cfg"
  fi

  if [ -L "$dst" ]; then
    rm -f "$dst"
  elif [ -d "$dst" ]; then
    rm -rf "$dst"
  fi

  cp -R "$src" "$dst"
  find "$dst" -name ".DS_Store" -delete 2>/dev/null || true

  if [ -n "$saved_cfg" ] && [ -f "$saved_cfg" ]; then
    mv "$saved_cfg" "$dst/config.json"
  fi
}

SKILL_DIRS=()
for d in "$SRC_SKILLS"/*; do
  [ -d "$d" ] && [ -f "$d/SKILL.md" ] && SKILL_DIRS+=("$d")
done

echo "Design skills to sync: ${#SKILL_DIRS[@]}"
for target in "${TARGETS[@]}"; do
  echo "Target -> $target"
  if [ "$DRY_RUN" = false ]; then
    mkdir -p "$target"
  fi
  for src in "${SKILL_DIRS[@]}"; do
    sync_skill "$src" "$target"
  done
done

echo "Done. Synced ${#SKILL_DIRS[@]} design skills across ${#TARGETS[@]} targets."
