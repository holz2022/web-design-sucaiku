# Web Design Assets Library

开源、可跨平台 URL 直连调用的高质感网页设计素材库与前端代码底座，兼容 **原生 HTML / CSS / CMS 模板** 与 **React / Next.js / Tailwind** 项目。

## 一、跨平台 URL 直连调用方式

将本仓库设为 **Public** 后，任意 AI Agent、网页项目或构建脚本可直接通过以下地址读取文档或引入静态样式脚本：

### 1. AI 跨平台入口（给 Claude / ChatGPT / Cursor / Antigravity 读取）
- **GitHub 仓库主页**：`https://github.com/holz2022/web-design-sucaiku`
- **AI 总索引文件**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms.txt`
- **分层目录**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/data_structure.md`

### 2. 网页直接 `<link>` / `<script>` 引入（通过 jsDelivr CDN）
```html
<!-- 1. 设计 Tokens：流体字号、弹簧缓动、多层阴影、Radix 色阶、切角遮罩 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/design-tokens.css">

<!-- 2. 现代工业/极简背景纹理：网格、点阵、光斑、SVG 斜纹、胶片噪点 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/backgrounds.css">

<!-- 3. 不对称 Bento 网格、1px 矩阵与 Sticky 分栏布局 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/bento-layouts.css">

<!-- 4. 零依赖交互动效：聚光卡片、3D 倾斜、磁性 CTA、滚动进度条 -->
<script type="module">
  import {
    initSpotlightCards,
    initTiltCards,
    initMagneticElements,
    initScrollReveal,
    initScrollProgress
  } from 'https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/motion-utils.js';

  initSpotlightCards();
  initTiltCards();
  initMagneticElements();
  initScrollReveal();
  initScrollProgress();
</script>
```

---

## 二、目录结构

- [`llms.txt`](./llms.txt) — 面向大模型与 Agent 的纯文本资源导览
- [`data_structure.md`](./data_structure.md) — 详细结构索引表
- [`01_repo_catalog.md`](./01_repo_catalog.md) — 15 个已核验 GitHub 开源设计仓库总目
- [`02_stock_media_sources.md`](./02_stock_media_sources.md) — 免费商用高清摄影、视频循环、SVG 工具、Mockup 与压缩站
- [`03_typography_and_colors.md`](./03_typography_and_colors.md) — 免费商用字体与三元配对 + Radix Colors 配色方案
- [`04_backgrounds_and_patterns.md`](./04_backgrounds_and_patterns.md) — Tailwind / 纯 CSS 背景网格、光晕、SVG 底纹与切角遮罩
- [`05_html_tailwind_blocks.md`](./05_html_tailwind_blocks.md) — 纯 HTML/Tailwind 营销与规格区块蓝本 + Bento 布局
- [`06_motion_and_3d_recipes.md`](./06_motion_and_3d_recipes.md) — Lenis + GSAP、Atropos、Splitting、Motion Primitives、React Bits 动效配方
- [`07_svg_icons_and_badges.md`](./07_svg_icons_and_badges.md) — 统一矢量图标体系与 20 枚即拷即用 Lucide 内联 SVG
- [`snippets/`](./snippets) — 4 个零依赖可直接引入的 CSS / ES Module 源码文件

---

## 三、开源来源致谢
本库素材与代码片段提取并致谢以下开源项目（各自遵循原仓库 MIT / CC0 / OFL-1.1 协议）：
`bradtraversy/design-resources-for-developers` · `neutraltone/awesome-stock-resources` · `choucisan/awesome-designer-fonts` · `argyleink/open-props` · `radix-ui/colors` · `ibelick/background-snippets` · `iros/patternfills` · `markmead/hyperui` · `ibelick/motion-primitives` · `DavidHDev/react-bits` · `nolly-studio/cult-ui` · `darkroomengineering/lenis` · `nolimits4web/atropos` · `shshaw/Splitting` · `lucide-icons/lucide`
