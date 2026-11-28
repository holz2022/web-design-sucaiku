# 09 · SVG 滤镜、流体形变与动态遮罩 (`SVG Filters & Clip Masks`)

本指南提炼自 [`codrops/OnScrollSVGFilterText`](https://github.com/codrops/OnScrollSVGFilterText)、[`codrops/SVGImageHover`](https://github.com/codrops/SVGImageHover)、[`codrops/TextClipScroll`](https://github.com/codrops/TextClipScroll)、[`willianjusten/awesome-svg`](https://github.com/willianjusten/awesome-svg)、[`kokonut-labs/kokonutui`](https://github.com/kokonut-labs/kokonutui) 与 [`educlopez/smoothui`](https://github.com/educlopez/smoothui)，并已全部封装为零依赖的 [`./snippets/svg-filters.html`](./snippets/svg-filters.html)。

---

## 一、核心 SVG 滤镜原语参数库

把隐藏 `<svg style="position:absolute;width:0;height:0">` 放在 `<body>` 内任意位置，即可通过 `filter: url(#id)` 作用于任意 HTML 文字、图片或卡片：

### 1. 液态粘连合并 (`#fx-goo-metaball`)
适用于徽章融合、气泡按钮组、流式标题（源自 Codrops `goo-1..7`）：
- 核心组合：`feGaussianBlur(stdDeviation="8")` → `feColorMatrix(alpha行: 0 0 0 19 -9)` → `feComposite(operator="atop")`
- **调参技巧**：矩阵最后一行 `A_scale`（12~20）与 `A_offset`（-6~-9）控制粘连阈值；偏移越负，边缘越锐利。

### 2. 柏林噪点液体畸变 (`#fx-liquid-turbulence`)
适用于作品集图片悬停波动、文字入场扭曲（源自 Codrops `SVGImageHover` / `OnScrollSVGFilterText`）：
- 核心组合：`feTurbulence(type="turbulence", baseFrequency="0.018 0.032", numOctaves="3")` → `feDisplacementMap(scale="0..45", xChannelSelector="R", yChannelSelector="B")`
- **垂直拉丝水波**：将 `baseFrequency` 设为 `"0.009 0.8"`，适合文字垂直融化入场。
- **宽幅流体波纹**：将 `baseFrequency` 设为 `"0.01 0.003"`，适合大图柔和海浪微动。
- `svg-filters.html` 已内置原生 `SVGFilterKit.bindDisplacementHover('[data-svg-warp]')`，自动根据悬停状态平滑插值 `scale`，零 GSAP 依赖且自动响应 `prefers-reduced-motion`。

### 3. 液态折射玻璃 (`#fx-liquid-glass`)
提炼自 `kokonutui/liquid-glass-card`：
- 原理：`feTurbulence(fractalNoise, 0.04 0.04)` → `feGaussianBlur(2)` → `feDisplacementMap(scale="28")` → `feGaussianBlur(1.5)`。
- 比普通 `backdrop-filter: blur()` 多出真实的“水滴透镜边缘折射感”，配合内嵌亮边阴影可用于播放器浮层或 Dock。

### 4. RGB 色差分离 (`#fx-chromatic-split`)
提炼自高频创意视觉交互：
- 利用 3 个 `feColorMatrix` 提取 R/G/B 通道，对 R 与 B 分别应用 `feOffset(dx="+3" / "-3")`，再以 `feBlend(mode="screen")` 合回。
- 直接为图片或标题加 `.fx-chromatic-hover` 即可在悬停时产生精准胶片色散感。

### 5. 模拟胶片与印刷纸纹噪点 (`#fx-film-grain`)
- `feTurbulence(type="fractalNoise", baseFrequency="0.72", numOctaves="3", stitchTiles="stitch")` + `feColorMatrix(type="saturate", values="0")` + `feFuncA(slope="0.16")`。
- 给整个页面叠一层 `.fx-film-grain-overlay`（`mix-blend-mode: overlay; pointer-events: none`），立刻消除纯数码 Flat 色块的塑料感。

---

## 二、归一化 `objectBoundingBox` 动态矢量遮罩

提炼自 `educlopez/smoothui` (`svg-clip-mask`) 与 `codrops/TextClipScroll`：

### 核心规范
当 `<clipPath clipPathUnits="objectBoundingBox">` 时，路径坐标全部归一化为 **`0.0 ~ 1.0`**，因此同一套遮罩可以无缝套用到任意尺寸和宽高比的 `<img>`、`<video>` 或展示框上，无需按像素写死：

- `#clip-editorial-arch`（建筑拱门画框）：`.fx-clip-arch`
- `#clip-organic-blob`（有机水滴轮廓）：`.fx-clip-blob`
- `#clip-chamfer-frame`（工业 45° 双倒角机箱框）：`.fx-clip-chamfer`
- `#clip-diagonal-blade`（运动感斜切画幅）：`.fx-clip-blade`

### 形状变形（SVG Path Morph）工程注意
来自 `smoothui/svg-clip-mask` 的关键踩坑总结：
- 如需让 CSS 或 Motion 在两个 `path()` 之间丝滑变形插值，**两个路径字符串必须具有完全一致的命令序列与控制点数量**（例如同为 `M ... C ... C ... C ... C ... Z`），否则浏览器会直接瞬跳而不做缓动插值。

---

## 三、Codrops 文字随滚裁剪与 SVG 描边动画要点

1. **随滚文字裁剪揭示（TextClipScroll 模式）**：
   - 将巨型排版文字放进 SVG `<clipPath>` 内，底层放置高清图片或 `<video>`，滚动时仅通过 `scrollTrigger` 或 CSS `animation-timeline: view()` 移动文字 `xPercent` 或外框 `clip-path: inset(...)`，即可做出大牌级视差文字穿透视频效果。
2. **SVG 线条自绘（Line Drawing）**：
   - 使用固定参考比例 `pathLength="100"` 写在 SVG `<path>` 上（无需 JS 调用 `getTotalLength()` 计算像素长度！），直接令 CSS 从 `stroke-dasharray: 100; stroke-dashoffset: 100;` 动画至 `stroke-dashoffset: 0;` 即可实现任意复杂度曲线图标的滚动自绘效果。
