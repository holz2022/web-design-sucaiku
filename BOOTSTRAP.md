# 新电脑一键复用指南 (`BOOTSTRAP`)

本仓库 `holz2022/web-design-sucaiku` 已将 **全套网页设计素材（8 大美学流派、16 份指南、9 份零依赖 CSS/JS 源码、4 套 HTML 模板）** 与 **30 项精选设计 Agent Skills** 统一收敛在同一个云仓。换新电脑或重装环境时，任选以下一种方式即可 1 分钟恢复完整设计工作流。

---

## 方式一：一条命令通过 Vercel Skills CLI 全局安装（最省心）

适用于任何已安装 Node.js 的 macOS / Linux / Windows 终端，可一步安装仓库 `skills/` 下的 30 项设计技能到全局技能目录（Antigravity / Codex / Claude Code 等自动识别）：

```bash
# 安装设计类 30 项 Skills（本仓）
npx --yes skills add holz2022/web-design-sucaiku -g -y

# 若需同时恢复姐妹仓的业务运营、SEO/广告与研发工程 67 项 Skills（互补零冲突）：
npx --yes skills add holz2022/agent-skills -g -y
```

如果只需要同步其中某一项设计技能（例如 `diagram-design` 或 `hallmark`）：

```bash
npx --yes skills add holz2022/web-design-sucaiku --skill diagram-design hallmark -g -y
```

---

## 方式二：克隆全仓 + 自动同步到本地全平台（推荐，含设计素材源码与剧本）

把全套 CSS/JS 底层代码、`templates/` 模板、16 份设计规范与 30 项设计 Skills 一起拉到本地 `~/ai-hub/web-design-sucaiku`：

### macOS / Linux

```bash
mkdir -p ~/ai-hub
git clone https://github.com/holz2022/web-design-sucaiku.git ~/ai-hub/web-design-sucaiku
chmod +x ~/ai-hub/web-design-sucaiku/scripts/sync_from_cloud.sh
bash ~/ai-hub/web-design-sucaiku/scripts/sync_from_cloud.sh --skip-pull

# 如需连同非设计业务/研发 67 项 Skills 一并全仓同步：
git clone https://github.com/holz2022/agent-skills.git ~/ai-hub/agent-skills
chmod +x ~/ai-hub/agent-skills/scripts/sync_from_cloud.sh
bash ~/ai-hub/agent-skills/scripts/sync_from_cloud.sh --skip-pull
```

### Windows PowerShell

```powershell
New-Item -ItemType Directory -Path "$env:USERPROFILE\ai-hub" -Force | Out-Null
git clone https://github.com/holz2022/web-design-sucaiku.git "$env:USERPROFILE\ai-hub\web-design-sucaiku"
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\ai-hub\web-design-sucaiku\scripts\sync_from_cloud.ps1" -SkipPull

# 如需连同非设计业务/研发 67 项 Skills 一并全仓同步：
git clone https://github.com/holz2022/agent-skills.git "$env:USERPROFILE\ai-hub\agent-skills"
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\ai-hub\agent-skills\scripts\sync_from_cloud.ps1" -SkipPull
```

**同步脚本行为说明：**
- 默认同步目标：`~/.agents/skills`、`~/.gemini/config/skills`、`~/.codex/skills`；若本机存在 `~/.claude`、`~/.kimi`、`~/.workbuddy`、`~/.hermes`，则一并同步。
- **不会删除非设计类技能**：只按 `skills/` 内的 30 个目录名精准覆盖安装，保留本机原有的 SEO、工程或业务 Skills。
- 支持 `--dry-run`（或 `-DryRun`）预览目标路径；日常云仓拉新直接运行 `bash ~/ai-hub/web-design-sucaiku/scripts/sync_from_cloud.sh`。
- 若启用 `image-to-video` 图生视频，会在目标目录保留本地 `config.json` API 密钥不被覆盖，密钥需通过该技能 `--set-key` 在新电脑单独写入。

---

## 方式三：零克隆直连（给在线大模型或浏览器调试使用）

- **单链接全能入口**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms-full.txt`
- **机器结构词典**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/registry.json`
- **在线交互展厅**：`https://holz2022.github.io/web-design-sucaiku/`
- **jsDelivr 静态加速底座**：`https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/design-tokens.css`（完整清单见 `README.md` 与 `registry.json`）

---

## 本地校验（维护仓库时运行）

```bash
node ~/ai-hub/web-design-sucaiku/scripts/validate_repo.mjs
```

预期通过输出包含 `VALIDATE_OK skills=30 ... broken=0 abs=0 secrets=0`。
