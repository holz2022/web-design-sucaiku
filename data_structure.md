# 网页设计与高质感视觉素材库索引 (`web_design_assets/data_structure.md`)

本目录汇总从 GitHub 开源高星设计仓库提取、清洗与实证校验的网页设计素材与工程代码片段，覆盖 **原生 HTML/CSS/JS（兼容 EyouCMS 模板）** 与 **React / Tailwind / Motion** 双技术栈。

> **检索约定**：设计新网页或改版时，按任务层精准读取下方单个子文件（不要一次性全量加载）；若需品牌/流派级美学配方（如 Dieter Rams、Linear、Aesop），可配合已安装的 `web-design-engineer` 与 `design-taste-frontend` 技能使用。

## 知识与代码索引

| 文件 | 来源 GitHub 仓库 | 核心内容与使用场景 |
| :--- | :--- | :--- |
| [`01_repo_catalog.md`](./01_repo_catalog.md) | 15 个已核验 GitHub 仓库 | 开源设计工具链总目：仓库定位、协议、适用技术栈与 CDN/CLI 接入方式 |
| [`02_stock_media_sources.md`](./02_stock_media_sources.md) | `bradtraversy/design-resources-for-developers`、`neutraltone/awesome-stock-resources` | 免费商用实拍图库、循环背景视频、SVG 波浪/纹理生成器、Mockup 与 WebP/AVIF 压缩工具 |
| [`03_typography_and_colors.md`](./03_typography_and_colors.md) | `choucisan/awesome-designer-fonts`、`argyleink/open-props`、`radix-ui/colors` | 33 款设计师字体与免费商配对方案、Radix Light/Dark/P3 无障碍色阶、4 套高质感 B2B/品牌配色预设 |
| [`04_backgrounds_and_patterns.md`](./04_backgrounds_and_patterns.md) | `ibelick/background-snippets`、`iros/patternfills`、`argyleink/open-props` | 22 款现成网格/点阵/光晕背景、SVG 平铺工业纹理、SVG 胶片噪点与切角遮罩 |
| [`05_html_tailwind_blocks.md`](./05_html_tailwind_blocks.md) | `markmead/hyperui` | 纯 HTML+Tailwind 区块蓝本（Hero、Logo 墙、数据看板、产品卡、规格表、CTA）与 Bento 网格架构 |
| [`06_motion_and_3d_recipes.md`](./06_motion_and_3d_recipes.md) | `darkroomengineering/lenis`、`nolimits4web/atropos`、`shshaw/Splitting`、`ibelick/motion-primitives`、`DavidHDev/react-bits` | Lenis 平滑滚动 + GSAP 同步、3D 视差卡片、文字拆分、磁性按钮、聚光卡片、WebGL Aurora 背景源码范式 |
| [`07_svg_icons_and_badges.md`](./07_svg_icons_and_badges.md) | `lucide-icons/lucide`、`tabler/tabler-icons`、`phosphor-icons/core`、`tailwindlabs/heroicons`、`simple-icons/simple-icons` | 统一图标选型规范 + 20 个已提取的即拷即用 Lucide SVG 图标（B2B 制造/认证/UI 常用） |

## 即插即用代码资产 (`snippets/`)

| 文件 | 用途 | 技术依赖 |
| :--- | :--- | :--- |
| [`snippets/design-tokens.css`](./snippets/design-tokens.css) | 流体字号、弹簧 `linear()` 缓动、多层真实阴影、Radix 色阶、切角遮罩与减弱动效兜底 | 纯 CSS |
| [`snippets/backgrounds.css`](./snippets/backgrounds.css) | 亮/暗工业网格、光斑、点阵、SVG 斜纹与噪点叠层 | 纯 CSS |
| [`snippets/bento-layouts.css`](./snippets/bento-layouts.css) | 12 列不对称 Bento 网格、1px 精细矩阵、Sticky 分栏与技术规格表 | 纯 CSS |
| [`snippets/motion-utils.js`](./snippets/motion-utils.js) | 聚光灯跟踪、3D 悬停倾斜、磁性 CTA、滚动进场与进度条 | 原生 ES Module（零依赖） |
