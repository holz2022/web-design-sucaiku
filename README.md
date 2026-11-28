# Web Design Assets Library

开源、可跨平台 URL 直连调用的高质感网页设计素材库与前端代码底座，兼容 **原生 HTML / CSS / CMS 模板** 与 **React / Next.js / Tailwind** 项目。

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
