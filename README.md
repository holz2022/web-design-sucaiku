# Web Design Assets & Skills Library (`web-design-sucaiku`)

开源、可跨平台 URL 直连调用的高质感网页设计素材库与前端代码底座，兼容 **原生 HTML / CSS / CMS 模板** 与 **React / Next.js / Tailwind** 项目。

<!-- DESIGN_SKILLS_BANNER -->
> **设计素材 + 设计 Skills 一体化仓库**：除 8 大流派、16 份指南、9 份零依赖 CSS/JS 底层代码与 4 套标杆模板外，本仓已同步收录全部 **30 项精选设计类 Agent Skills**，换新电脑一条命令即可完整复用（见 [`BOOTSTRAP.md`](./BOOTSTRAP.md)）。

## 一、跨平台 URL 直连调用方式

将本仓库设为 **Public** 后，任意 AI Agent、网页项目或构建脚本可直接通过以下地址读取文档或引入静态样式脚本：

### 1. AI 跨平台入口（给 Claude / ChatGPT / Cursor / Antigravity 读取）
- **在线可视化展厅**：`https://holz2022.github.io/web-design-sucaiku/`（可直接在浏览器预览 8 套流派换肤、着色器、SVG 滤镜、独立组件与生成提示词）
- **单文件全量 AI 直读入口（推荐给网页端聊天 AI）**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms-full.txt`（把全部规范、色值、CDN 与积木类名浓缩在一个网址里，单轮抓取即完全掌握）
- **机器可读组件词典**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/registry.json`
- **提示词手册**：[`PROMPTS_FOR_AI.md`](./PROMPTS_FOR_AI.md) — 直接复制给外部大模型的话术模板
- **GitHub 仓库主页**：`https://github.com/holz2022/web-design-sucaiku`
- **AI 轻量导航清单**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms.txt`
- **分层目录**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/data_structure.md`

### 2. 网页直接 `<link>` / `<script>` 引入（通过 jsDelivr CDN）
```html
<!-- 1. 设计 Tokens：流体字号、弹簧缓动、多层阴影、Radix 色阶、切角遮罩 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/design-tokens.css">

<!-- 2. 现代工业/极简背景纹理：网格、点阵、光斑、SVG 斜纹、胶片噪点 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/backgrounds.css">

<!-- 3. 不对称 Bento 网格、1px 矩阵与 Sticky 分栏布局 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/bento-layouts.css">

<!-- 4. 现代 CSS 视觉流派与原生滚动/转场（Scroll-Driven、View Transitions、BorderBeam、Marquee） -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/modern-css-fx.css">

<!-- 5. 零依赖交互动效 + WebGL2 流体/极光/等高线着色器背景 -->
<script type="module">
  import {
    initSpotlightCards,
    initTiltCards,
    initMagneticElements,
    initScrollReveal,
    initScrollProgress
  } from 'https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/motion-utils.js';
  import { initShaderCanvas } from 'https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/shader-canvas.js';

  initSpotlightCards();
  initTiltCards();
  initMagneticElements();
  initScrollReveal();
  initScrollProgress();
  // initShaderCanvas('#hero-canvas', { preset: 'silk-mesh' });
</script>
```
> 注：如需液态形变、粘连合并、RGB 色散、胶片噪点与归一化矢量遮罩，可直接拉取 [`snippets/svg-filters.html`](https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/snippets/svg-filters.html) 内联至 `<body>`。

---

## 二、目录结构

- [`index.html`](./index.html) — 在线可视化素材展厅首页（实时换肤、着色器与滤镜预览、提示词生成器）
- [`PROMPTS_FOR_AI.md`](./PROMPTS_FOR_AI.md) — 跨平台 AI 大模型复制即用提示词模板与防廉价感自检清单
- [`llms.txt`](./llms.txt) — 面向大模型与 Agent 的纯文本资源导览
- [`data_structure.md`](./data_structure.md) — 详细结构索引表
- [`templates/`](./templates) — 4 套可直接打开或改写的完整单页成品骨架（资深手搓精雕标杆 / 瑞士工业风 / 暖黑 SaaS / 温润社论）
- [`01_repo_catalog.md`](./01_repo_catalog.md) — 30+ 个已核验 GitHub 开源设计仓库总目
- [`02_stock_media_sources.md`](./02_stock_media_sources.md) — 免费商用高清摄影、视频循环、SVG 工具、Mockup 与压缩站
- [`03_typography_and_colors.md`](./03_typography_and_colors.md) — 免费商用字体与三元配对 + Radix Colors 配色方案
- [`04_backgrounds_and_patterns.md`](./04_backgrounds_and_patterns.md) — Tailwind / 纯 CSS 背景网格、光晕、SVG 底纹与切角遮罩
- [`05_html_tailwind_blocks.md`](./05_html_tailwind_blocks.md) — 纯 HTML/Tailwind 营销与规格区块蓝本 + Bento 布局
- [`06_motion_and_3d_recipes.md`](./06_motion_and_3d_recipes.md) — Lenis + GSAP、Atropos、Splitting、Motion Primitives、React Bits 动效配方
- [`07_svg_icons_and_badges.md`](./07_svg_icons_and_badges.md) — 统一矢量图标体系与 20 枚即拷即用 Lucide 内联 SVG
- [`08_art_direction_and_anti_slop.md`](./08_art_direction_and_anti_slop.md) — AI 防廉价感红线、10 大工业级美学流派矩阵与 Apple/Emil 物理动效原则
- [`09_svg_filters_and_clip_masks.md`](./09_svg_filters_and_clip_masks.md) — Codrops SVG 液态滤镜、胶片噪点、RGB 色散与 `objectBoundingBox` 动态遮罩
- [`10_modern_react_motion_ecosystems.md`](./10_modern_react_motion_ecosystems.md) — MagicUI、cosscom/ui、SmoothUI、KokonutUI 与企业级设计系统及原生平替指南
- [`11_webgl_shaders_and_scrollytelling.md`](./11_webgl_shaders_and_scrollytelling.md) — WebGL2 着色器画布、Lusion DOM-WebGL 滚动像素同步与 Scrollytelling 编排
- [`12_modern_css_scroll_and_view_transitions.md`](./12_modern_css_scroll_and_view_transitions.md) — 原生 CSS Scroll-Driven 滚动动画、View Transitions、`@starting-style`、`@container` 与 `oklch()`
- [`13_generative_graphics_patterns_and_blocks.md`](./13_generative_graphics_patterns_and_blocks.md) — 程序化矢量图形、12 款纯 CSS 几何底纹、对比滑块、数字滚动与粒子连线积木
- [`14_component_blocks_cookbook.md`](./14_component_blocks_cookbook.md) — 物理放大 Dock 坞、零 JS 手风琴、动态定价对比卡、时间轴与遥测终端组件配方
- [`15_unconventional_layouts_and_rhythms.md`](./15_unconventional_layouts_and_rhythms.md) — 打破常规的 6 套页面版式骨架与中文高定排印混排法则
- [`16_handcrafted_craft_protocol.md`](./16_handcrafted_craft_protocol.md) — 资深前端去 AI 味手搓戒律书（特效节制锁、去卡片盒排版、禁词替换与真实微交互）
- [`llms-full.txt`](./llms-full.txt) & [`registry.json`](./registry.json) — 面向普通聊天 AI 与编程智能体的单文件全量入口与结构化组件词典
- [`snippets/`](./snippets) — 9 个零依赖可直接引入的 CSS / ES Module / SVG 源码文件

---

## 三、开源来源致谢
本库素材与代码片段提取并致谢以下开源项目（各自遵循原仓库 MIT / CC0 / OFL-1.1 协议）：
`bradtraversy/design-resources-for-developers` · `neutraltone/awesome-stock-resources` · `choucisan/awesome-designer-fonts` · `argyleink/open-props` · `radix-ui/colors` · `ibelick/background-snippets` · `iros/patternfills` · `markmead/hyperui` · `ibelick/motion-primitives` · `DavidHDev/react-bits` · `nolly-studio/cult-ui` · `magicuidesign/magicui` · `cosscom/ui` · `educlopez/smoothui` · `kokonut-labs/kokonutui` · `codrops/*` (`OnScrollSVGFilterText` / `SVGImageHover` / `TextClipScroll`) · `lusionltd/WebGL-Scroll-Sync` · `basementstudio/scrollytelling` · `alexpate/awesome-design-systems` · `terkelg/awesome-creative-coding` · `sjfricke/awesome-webgl` · `willianjusten/awesome-svg` · `darkroomengineering/lenis` · `nolimits4web/atropos` · `shshaw/Splitting` · `lucide-icons/lucide`


<!-- DESIGN_SKILLS_HUB_START -->
---

## 新电脑一键复用 30 项设计 Agent Skills（含 Antigravity / Codex / Claude Code）

- **方式一（Vercel Skills CLI 一条命令全局安装）**：

```bash
# 1. 设计类 30 项 Skills + 设计素材体系（本仓）
npx --yes skills add holz2022/web-design-sucaiku -g -y

# 2. 姐妹仓：业务增长、SEO/广告与研发工程 67 项 Skills（互补零冲突）
npx --yes skills add holz2022/agent-skills -g -y
```

- **方式二（克隆全仓素材与脚本并跨平台同步，详看 [`BOOTSTRAP.md`](./BOOTSTRAP.md)）**：

```bash
mkdir -p ~/ai-hub && git clone https://github.com/holz2022/web-design-sucaiku.git ~/ai-hub/web-design-sucaiku
bash ~/ai-hub/web-design-sucaiku/scripts/sync_from_cloud.sh --skip-pull
```

### 网页架构、反 AI 味与审美审计（7 项）

| # | Skill | 用途说明 | 入口 |
| :--- | :--- | :--- | :--- |
| **1** | `handcrafted-web-design` | **资深前端手搓感网页构建协议（Handcrafted Web Design）**：结合 web-design-sucaiku 8 大流派与去 AI 味七大铁律，直接调用零依赖 CSS/ES Module 积木构建手搓级网页。 | [`SKILL.md`](./skills/handcrafted-web-design/SKILL.md) |
| **2** | `hallmark` | **反 AI 味网页设计协议与审美审计（Hallmark）**：通过结构差异化、Token 锁定、反模板门禁与自检评分消除千篇一律的 AI 网页感，支持新建、审计、重构与 DNA 提取。 | [`SKILL.md`](./skills/hallmark/SKILL.md) |
| **3** | `design-taste-frontend` | **反模板审美与真浏览器门禁设计套件（Taste Skill v2.5.1）**：自带 69 张实拍图库、产品渲染、FX 着色器/组件原语、字体排版系统与无头浏览器一致性门禁脚本的完整工程套件。 | [`SKILL.md`](./skills/design-taste-frontend/SKILL.md) |
| **4** | `ui-ux-pro-max` | **全栈 UI/UX 设计智能知识库（UI/UX Pro Max）**：内置 80 套视觉风格、194 套行业配色、74 组字体配对、141 条 UX 准则与 23 种技术栈规范的本地可检索设计引擎。 | [`SKILL.md`](./skills/ui-ux-pro-max/SKILL.md) |
| **5** | `frontend-design` | **设计总监视角前端界面设计指南（Frontend Design）**：从题材本质出发制定鲜明视觉方向、字体个性与高定版式细节，适用于落地页、后台面板与创意 Web 应用。 | [`SKILL.md`](./skills/frontend-design/SKILL.md) |
| **6** | `redesign-existing-projects` | **存量网站审美审计与无损改版升级（Redesign）**：在不破坏既有业务逻辑的前提下，对现有网页或应用进行去模板化审计并系统提升视觉质感，兼容任意 CSS 技术栈。 | [`SKILL.md`](./skills/redesign-existing-projects/SKILL.md) |
| **7** | `web-design-guidelines` | **Vercel Web 界面规范与无障碍审计（Web Interface Guidelines）**：依据 Vercel Web Interface Guidelines 对界面交互、无障碍、表单、聚焦态与前端最佳实践做系统性合规检查。 | [`SKILL.md`](./skills/web-design-guidelines/SKILL.md) |

### 排版细节、表面工艺与 UI 抛光（7 项）

| # | Skill | 用途说明 | 入口 |
| :--- | :--- | :--- | :--- |
| **1** | `better-interface` | **七维度 UI/UX 界面评审编排器（Better Interface）**：联动无障碍、布局、文案、排版、色彩、UI 抛光与动效 7 个专业检查面，输出按影响排序的一站式界面体检报告。 | [`SKILL.md`](./skills/better-interface/SKILL.md) |
| **2** | `better-typography` | **精密网页字体与排版细节打磨（Better Typography）**：系统校准字阶比例、无单位行高、最优行宽、等宽数字 tabular-nums、悬垂标点与换行截断细节。 | [`SKILL.md`](./skills/better-typography/SKILL.md) |
| **3** | `better-layout` | **空间结构、对齐与多语言自适应布局（Better Layout）**：以留白层级取代无意义边框盒，并从视口缩放、长语种翻译膨胀与 RTL 镜像对响应式网格进行结构耐压校核。 | [`SKILL.md`](./skills/better-layout/SKILL.md) |
| **4** | `better-ui` | **表面质感、同心圆角与图标细节抛光（Better UI）**：用具体工程参数打磨半透明描边、同心圆角半径（outer = inner + padding）、光学对齐、复合阴影与图标状态。 | [`SKILL.md`](./skills/better-ui/SKILL.md) |
| **5** | `emil-design-eng` | **Emil Kowalski 交互工艺与微动效准则（Design Engineering）**：聚焦高性能动效曲线、可打断交互、触摸设备热区、极克制过渡时长与现代 Web 组件手感打磨。 | [`SKILL.md`](./skills/emil-design-eng/SKILL.md) |
| **6** | `apple-design` | **Apple 人机交互、物理弹簧与半透明材质规范（Apple Design）**：将苹果原生手势物理、弹簧阻尼参数、可打断 Sheet 转场、光学字距与克制质感体系迁移至 Web 界面。 | [`SKILL.md`](./skills/apple-design/SKILL.md) |
| **7** | `standalone-ui-blocks` | **高定独立网页组件与局部积木锻造（Standalone UI Blocks）**：不重写整站，仅按需精准打造定价开关卡、参数筛选表、手风琴、对比滑块或硬件视窗等高复用局部组件。 | [`SKILL.md`](./skills/standalone-ui-blocks/SKILL.md) |

### 动效物理、3D 运镜、克隆、Stitch 与 Figma（7 项）

| # | Skill | 用途说明 | 入口 |
| :--- | :--- | :--- | :--- |
| **1** | `scroll-world` | **3D 沉浸式滚轮一镜到底落地页生成（Scroll World）**：通过场景分镜采访、无切镜镜头飞行视频管线与跨框架滚轮擦洗（scroll-scrub）引擎打造影院级 3D 官网。 | [`SKILL.md`](./skills/scroll-world/SKILL.md) |
| **2** | `animate` | **从零设计网页动效与物理交互状态（Animate）**：按“是否需要动效、运动意图、工具选型、缓动曲线与打断退出状态”顺序落地真实可运行的前端动画代码。 | [`SKILL.md`](./skills/animate/SKILL.md) |
| **3** | `clone-website` | **网页布局、样式、动效与资源高精度复刻（Clone Website）**：逆向拆解参考网站的视觉层级、响应式断点、图片素材与 Framer/CSS 交互动画并重建为可维护工程代码。 | [`SKILL.md`](./skills/clone-website/SKILL.md) |
| **4** | `taste-design` | **Google Stitch 语义化 DESIGN.md 规范编译（Taste Design）**：Google 官方 Stitch 技能，将反模板审美准则编译为配色 Token、排版尺度与动态约束完备的语义化 DESIGN.md。 | [`SKILL.md`](./skills/taste-design/SKILL.md) |
| **5** | `stitch-extract-design-md` | **从源码或线上 URL 逆向提取 DESIGN.md（Stitch Extract）**：扫描现有前端仓库或在线网址的 Tailwind、CSS 变量与组件样式，一键反向沉淀标准 DESIGN.md 设计系统文档。 | [`SKILL.md`](./skills/stitch-extract-design-md/SKILL.md) |
| **6** | `figma` | **Figma MCP 设计上下文提取与变量衔接规范（Figma）**：通过 Figma MCP 获取设计稿结构、截图、Design Tokens 与切图资产，并将设计节点严格映射为生产前端代码。 | [`SKILL.md`](./skills/figma/SKILL.md) |
| **7** | `figma-implement-design` | **Figma 节点 1:1 像素级还原前端实现工作流（Figma Implement）**：围绕 Figma URL / node-id 建立取稿、变量映射、资产下载与视觉一致性验收闭环，确保 1:1 还原设计稿。 | [`SKILL.md`](./skills/figma-implement-design/SKILL.md) |

### 专业图表、演示文稿、海报与视觉媒体（9 项）

| # | Skill | 用途说明 | 入口 |
| :--- | :--- | :--- | :--- |
| **1** | `diagram-design` | **54 种出版级 HTML/SVG 专业图表生成器（Diagram Design）**：覆盖架构图、流程图、时序图、ER 图、桑基图、漏斗图与甘特图等 54 类图表，支持 Mermaid/Draw.io 导入与导出。 | [`SKILL.md`](./skills/diagram-design/SKILL.md) |
| **2** | `archify` | **交互式系统架构图与一页式图解引擎（Archify）**：将系统架构、代码证据或业务流程生成支持明暗主题、动效推演与 SVG/WebM 导出的独立可探索 HTML 图解页。 | [`SKILL.md`](./skills/archify/SKILL.md) |
| **3** | `frontend-slides` | **零依赖高动效 HTML 演示文稿生成（Frontend Slides）**：从零创作或将 PPT/PPTX 转为单文件浏览器演示文稿，具备 16:9 零溢出锁定、视觉方向探索与丝滑转场。 | [`SKILL.md`](./skills/frontend-slides/SKILL.md) |
| **4** | `pptx-surgical` | **现有 .pptx 幻灯片无损局部微创编辑（PPTX Surgical）**：仅修改点名页的标题、正文与数据，逐字节保留原始母版、think-cell、内嵌表格与字体而不重打包整套 PPT。 | [`SKILL.md`](./skills/pptx-surgical/SKILL.md) |
| **5** | `kimi-design` | **信息图、社交海报与排版简历 DSL 生成（Kimi Design）**：通过结构化 YAML DSL（.pptd）编排文字、图形、图片、表格与图表，稳定导出高清晰度海报长图或 PPTX。 | [`SKILL.md`](./skills/kimi-design/SKILL.md) |
| **6** | `banner-design` | **多平台广告主图、网站首屏横幅与社媒头图设计（Banner Design）**：提供极简、复古、波普、玻璃拟态、双色调与社论排版等艺术方向，输出适配 X/YouTube/广告投放的多尺寸横幅规范。 | [`SKILL.md`](./skills/banner-design/SKILL.md) |
| **7** | `beautiful-article` | **期刊杂志级长文章视觉编排与阅读体验（Beautiful Article）**：为独立博客、深度报道与技术长文注入出版级网格比例、引文区块、首字下沉与图注节奏。 | [`SKILL.md`](./skills/beautiful-article/SKILL.md) |
| **8** | `imagegen` | **OpenAI Image API 商业产品图、首屏主视觉与修图 CLI（ImageGen）**：通过内置 CLI 结构化生成网站 Hero 视觉、产品棚拍图、概念图与批量透明底/遮罩修图，确保可复现出图。 | [`SKILL.md`](./skills/imagegen/SKILL.md) |
| **9** | `image-to-video` | **Google Gemini Veo 图生视频与产品运镜脚本（Image-to-Video）**：将本地产品静物图、首尾帧或整文件夹素材一键转化为 24fps 影院级运镜产品短视频，内置 6 套镜头预设。 | [`SKILL.md`](./skills/image-to-video/SKILL.md) |
