# 网页设计与高质感视觉素材库索引 (`web_design_assets/data_structure.md`)

本目录汇总从 GitHub 开源高星设计仓库提取、清洗与实证校验的网页设计素材与工程代码片段，覆盖 **原生 HTML/CSS/JS（兼容 EyouCMS 模板）** 与 **React / Tailwind / Motion** 双技术栈。

> **检索约定**：设计新网页或改版时，按任务层精准读取下方单个子文件（不要一次性全量加载）；若需品牌/流派级美学配方（如 Dieter Rams、Linear、Aesop），可配合已安装的 `web-design-engineer` 与 `design-taste-frontend` 技能使用。

## 交互入口、提示词手册与整页成品骨架

| 文件 | 用途与定位 | 适用场景 |
| :--- | :--- | :--- |
| [`llms-full.txt`](./llms-full.txt) | **单文件全量 AI 精华入口**（8 套流派参数、全部 CDN 链接、积木类名与版式规范全浓缩在一处） | 只能抓取单个网址的普通网页端 AI 一轮掌握全库 |
| [`registry.json`](./registry.json) | 机器可读全库结构化词典（Archetypes、Components、CDN Assets 元数据） | 智能体、代码生成器与自动化脚本按字段检索 |
| [`index.html`](./index.html) | 在线可视化素材展厅首页（支持 8 套流派一键换肤、着色器/粒子/滤镜/独立组件实时试玩与提示词生成） | 浏览器挑款预览 / GitHub Pages 展示站点 |
| [`PROMPTS_FOR_AI.md`](./PROMPTS_FOR_AI.md) | 给普通网页版 AI、编程 Agent 与“看展厅点菜”的标准复制即用提示词模板 | 跨平台喂给外部大模型快速出高质量页面 |
| [`templates/01-industrial-swiss-b2b.html`](./templates/01-industrial-swiss-b2b.html) | 完整单页骨架 01：瑞士工业印刷 + B2B 装备官网（暴露网格 + Sticky 规格书 + 原生询盘弹窗） | 工业设备、外贸建站、机械制造 |
| [`templates/02-dark-studio-saas.html`](./templates/02-dark-studio-saas.html) | 完整单页骨架 02：暖黑工程豪华 + SaaS 旗舰页（WebGL2 首屏 + Bento + BorderBeam + 3D 倾斜） | AI 工具、研发平台、现代软件官网 |
| [`templates/03-warm-editorial-story.html`](./templates/03-warm-editorial-story.html) | 完整单页骨架 03：温润社论出版 + 高定品牌叙事页（米纸衬线 + 拱门遮罩 + 液体波纹 + 裁剪揭幕） | 消费品品牌、出版专刊、工作室故事 |
| [`templates/04-handcrafted-editorial-atelier.html`](./templates/04-handcrafted-editorial-atelier.html) | **完整单页骨架 04：资深前端手搓精雕标杆**（零炫技乱炖、正交剖面图双向联动、实时可筛选规格表与状态反馈） | 对“绝对去 AI 味、专业手搓级高质感”有严苛要求的产品官网 |

## 知识与代码索引

| 文件 | 来源 GitHub 仓库 | 核心内容与使用场景 |
| :--- | :--- | :--- |
| [`01_repo_catalog.md`](./01_repo_catalog.md) | 30+ 个已核验 GitHub 仓库 | 开源设计工具链总目：基础底座 + 企业设计系统 + React 动效生态 + Codrops SVG / WebGL / CSS 规范 |
| [`02_stock_media_sources.md`](./02_stock_media_sources.md) | `bradtraversy/design-resources-for-developers`、`neutraltone/awesome-stock-resources` | 免费商用实拍图库、循环背景视频、SVG 波浪/纹理生成器、Mockup 与 WebP/AVIF 压缩工具 |
| [`03_typography_and_colors.md`](./03_typography_and_colors.md) | `choucisan/awesome-designer-fonts`、`argyleink/open-props`、`radix-ui/colors` | 33 款设计师字体与免费商配对方案、Radix Light/Dark/P3 无障碍色阶、4 套高质感 B2B/品牌配色预设 |
| [`04_backgrounds_and_patterns.md`](./04_backgrounds_and_patterns.md) | `ibelick/background-snippets`、`iros/patternfills`、`argyleink/open-props` | 22 款现成网格/点阵/光晕背景、SVG 平铺工业纹理、SVG 胶片噪点与切角遮罩 |
| [`05_html_tailwind_blocks.md`](./05_html_tailwind_blocks.md) | `markmead/hyperui` | 纯 HTML+Tailwind 区块蓝本（Hero、Logo 墙、数据看板、产品卡、规格表、CTA）与 Bento 网格架构 |
| [`06_motion_and_3d_recipes.md`](./06_motion_and_3d_recipes.md) | `darkroomengineering/lenis`、`nolimits4web/atropos`、`shshaw/Splitting`、`ibelick/motion-primitives`、`DavidHDev/react-bits` | Lenis 平滑滚动 + GSAP 同步、3D 视差卡片、文字拆分、磁性按钮、聚光卡片、WebGL Aurora 背景源码范式 |
| [`07_svg_icons_and_badges.md`](./07_svg_icons_and_badges.md) | `lucide-icons/lucide`、`tabler/tabler-icons`、`phosphor-icons/core`、`tailwindlabs/heroicons`、`simple-icons/simple-icons` | 统一图标选型规范 + 20 个已提取的即拷即用 Lucide SVG 图标（B2B 制造/认证/UI 常用） |
| [`08_art_direction_and_anti_slop.md`](./08_art_direction_and_anti_slop.md) | `anti-slop` / `industrial-brutalist` / `apple-design` / `emil-design-eng` / 25 个流派配方 | 拒绝千篇一律 AI 廉价感的红线清单、10 大高阶美学流派色板/字体规范与 Apple/Emil 物理动效法则 |
| [`09_svg_filters_and_clip_masks.md`](./09_svg_filters_and_clip_masks.md) | `codrops/OnScrollSVGFilterText`、`codrops/SVGImageHover`、`codrops/TextClipScroll`、`awesome-svg`、`kokonutui`、`smoothui` | SVG 液态粘连、Turbulence 液体形变、RGB 色散、胶片噪点与 `objectBoundingBox` 归一化动态遮罩 |
| [`10_modern_react_motion_ecosystems.md`](./10_modern_react_motion_ecosystems.md) | `magicui`、`cosscom/ui`、`smoothui`、`kokonutui`、`awesome-design-systems` | 现代 React 动效组件图谱、大厂设计系统（IBM Carbon/Primer/Polaris/Geist）与原生 CSS 平替映射 |
| [`11_webgl_shaders_and_scrollytelling.md`](./11_webgl_shaders_and_scrollytelling.md) | `awesome-webgl`、`awesome-creative-coding`、`lusionltd/WebGL-Scroll-Sync`、`basementstudio/scrollytelling` | 零依赖 WebGL2 着色器背景集成、Lusion DOM-WebGL 滚动像素同步公式与长篇 Scrollytelling 编排 |
| [`12_modern_css_scroll_and_view_transitions.md`](./12_modern_css_scroll_and_view_transitions.md) | `GoogleChromeLabs/view-transitions-toolkit`、W3C CSS Scroll-Driven / `@starting-style` | 纯 CSS 滚动驱动动画、MPA 跨页共享元素转场、`@starting-style`、`@container`、`:has()` 与 `oklch()` |
| [`13_generative_graphics_patterns_and_blocks.md`](./13_generative_graphics_patterns_and_blocks.md) | `pattern.css`、`rough-notation`、`boring-avatars`、`SplitType`、`tsparticles`、`21st-dev` | 程序化包豪斯/大理石矢量插画、12 款纯 CSS 几何底纹、硬件外框、对比拖拽滑块、数字滚动与手绘重点标注 |
| [`14_component_blocks_cookbook.md`](./14_component_blocks_cookbook.md) | Apple Dock / 原生手风琴 / 定价切换 / 时间轴 / 终端与徽章芯片 | 高定独立组件积木配方手册：单组件或局部板块直接按语义结构拷走即用 |
| [`15_unconventional_layouts_and_rhythms.md`](./15_unconventional_layouts_and_rhythms.md) | 反套路页面版式工程与中文排印规范 | 6 套打破默认三栏套路的版式蓝图与中文/西文/等宽数字混排校对法则 |
| [`16_handcrafted_craft_protocol.md`](./16_handcrafted_craft_protocol.md) | **资深前端手搓感戒律书（去 AI 味核心规范）** | 单页特效预算封顶、去盒子化排版、AI 假大空禁词对照改写、真实可交互微状态与正交线框示意图指南 |

## 即插即用代码资产 (`snippets/`)

| 文件 | 用途 | 技术依赖 |
| :--- | :--- | :--- |
| [`snippets/design-tokens.css`](./snippets/design-tokens.css) | 流体字号、弹簧 `linear()` 缓动、多层真实阴影、Radix 色阶、切角遮罩与减弱动效兜底 | 纯 CSS |
| [`snippets/backgrounds.css`](./snippets/backgrounds.css) | 亮/暗工业网格、光斑、点阵、SVG 斜纹、噪点叠层与 `pattern.css` 几何棋盘/锯齿/三角纹理 | 纯 CSS |
| [`snippets/bento-layouts.css`](./snippets/bento-layouts.css) | 12 列不对称 Bento 网格、1px 精细矩阵、Sticky 分栏与技术规格表 | 纯 CSS |
| [`snippets/modern-css-fx.css`](./snippets/modern-css-fx.css) | 8 套美学流派主题 (`data-archetype`)、`animation-timeline: view()`、View Transitions、`@starting-style`、BorderBeam、Marquee | 纯 CSS |
| [`snippets/ui-components.css`](./snippets/ui-components.css) | 硬件浏览器样机框、前后对比拖拽滑块、手绘高亮包裹、分段胶囊切换器、叠层卡片与十字准星角标 | 纯 CSS |
| [`snippets/motion-utils.js`](./snippets/motion-utils.js) | 聚光灯跟踪、3D 悬停倾斜、磁性 CTA、滚动进场与进度条 | 原生 ES Module（零依赖） |
| [`snippets/shader-canvas.js`](./snippets/shader-canvas.js) | 零依赖 WebGL2 流体网格/极光/等高线着色器画布（含懒渲染与 `reduced-motion` 兜底） | 原生 ES Module（零依赖 WebGL2） |
| [`snippets/creative-blocks.js`](./snippets/creative-blocks.js) | 包豪斯/大理石程序化 SVG 图形生成、字符波浪拆解、乱码解码、数字滚动、手绘标注、对比滑块与交互粒子星云 | 原生 ES Module（零依赖） |
| [`snippets/svg-filters.html`](./snippets/svg-filters.html) | 6 组可复用 SVG 滤镜（液态粘连/流体波纹/折射玻璃/RGB 色散/胶片噪点）+ 4 组归一化遮罩 + 原生悬停驱动器 | 纯 HTML SVG + CSS + 原生 JS |


<!-- DESIGN_SKILLS_INDEX_START -->
### 设计技能与跨设备复用目录（新增）

| 文件 / 目录 | 说明 | 适用对象 |
| :--- | :--- | :--- |
| [`skills/`](./skills) | **30 项完整设计类 Agent Skills**（架构、去 AI 味、排版、动效、Figma/Stitch、图表、PPT、视觉媒体） | Antigravity / Codex / Claude Code 等 AI 工具 |
| [`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json) | `npx skills add holz2022/web-design-sucaiku` 自动发现清单 | 新电脑 CLI 一键安装 |
| [`BOOTSTRAP.md`](./BOOTSTRAP.md) | 换新电脑全套设计与素材恢复手册（macOS / Linux / Windows PowerShell） | 新设备初始化与日常同步 |
| [`scripts/sync_from_cloud.sh`](./scripts/sync_from_cloud.sh) & [`.ps1`](./scripts/sync_from_cloud.ps1) | 云仓增量同步全部设计技能到本机多智能体目录（不破坏非设计技能） | 跨终端同步脚本 |
| [`scripts/validate_repo.mjs`](./scripts/validate_repo.mjs) | 全仓清单一致性、YAML 头、相对链接、密钥与路径泄露自动体检 | CI / 本地发版校验 |
| [`upstream-sources.json`](./upstream-sources.json) | 开源社区上游设计仓库来源与固定 Commit SHA 清单 | 版本溯源与升级参考 |
