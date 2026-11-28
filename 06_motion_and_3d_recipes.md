# 06 · 高级动效、交互物理引擎与 3D / WebGL 配方

提炼自 `darkroomengineering/lenis`、`nolimits4web/atropos`、`shshaw/Splitting`、`ibelick/motion-primitives` 与 `DavidHDev/react-bits`。
**两条核心铁律**：
1. 任何非静态交互必须包裹 `@media (prefers-reduced-motion: reduce)` 降级保护；
2. 动画优先驱动 `transform` 和 `opacity`（GPU 合成层），避免触发 `width/height/top/left` 重排。

---

## 一、原生 HTML / CMS 可直接接入的 Awwwards 动效栈

对应零框架版本已封装至 [`snippets/motion-utils.js`](./snippets/motion-utils.js)（支持聚光灯跟踪、3D 视差卡片、磁性按钮、滚动渐显与顶部进度条）。

### 1. Lenis 平滑阻尼滚动 + GSAP ScrollTrigger 同步（`darkroomengineering/lenis`）
保留原生 `position: sticky` 与锚点跳转，消除机械滚动感：
```html
<link rel="stylesheet" href="https://unpkg.com/lenis@1.3.29/dist/lenis.css">
<script src="https://unpkg.com/lenis@1.3.29/dist/lenis.min.js"></script>
<script>
  const lenis = new Lenis({ autoRaf: true });
  // 若页面同时引入了 GSAP ScrollTrigger：
  // lenis.on('scroll', ScrollTrigger.update);
  // gsap.ticker.add((time) => lenis.raf(time * 1000));
  // gsap.ticker.lagSmoothing(0);
</script>
```

### 2. Atropos 3D 视差卡片（`nolimits4web/atropos`）
- 核心机制：用 `requestAnimationFrame` 队列批量更新 `transform` 与高光层，默认参数 `rotateXMax: 15`、`rotateYMax: 15`、`activeOffset: 50`、`shadow: true`、`highlight: true`。
- 适用场景：核心单品设备展示卡、数字画册封面、工程案例主图卡片。
- 若不想引第三方包，直接给元素加 `data-tilt data-tilt-max="10"` 并调用 `snippets/motion-utils.js` 中的 `initTiltCards()`。

### 3. Splitting.js 标题逐字/逐词拆分动画（`shshaw/Splitting`）
自动把 `<h1>` 拆成带 `--char-index` 的 `<span>`，仅用 CSS 即可实现杂志级文字逐字交错浮现：
```css
.splitting .char {
  display: inline-block;
  animation: charRise 0.65s cubic-bezier(0.19, 1, 0.22, 1) both;
  animation-delay: calc(var(--char-index) * 24ms);
}
@keyframes charRise {
  from { opacity: 0; transform: translateY(0.45em); }
  to   { opacity: 1; transform: translateY(0); }
}
```

---

## 二、React / Next.js 高定微交互配方（来自 `motion-primitives` & `react-bits`）

### 1. 边框流光轨迹 (`BorderTrail` — `ibelick/motion-primitives`)
利用 CSS `offset-path` 与 `mask-composite: intersect` 实现无重排的精准 1px 沿边光点流转：
```tsx
<div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]">
  <motion.div
    className="absolute aspect-square w-[60px] bg-amber-400"
    style={{ offsetPath: 'rect(0 auto auto 0 round 60px)' }}
    animate={{ offsetDistance: ['0%', '100%'] }}
    transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
  />
</div>
```

### 2. 磁性吸附按钮 (`Magnetic` — `ibelick/motion-primitives`)
- 物理弹簧参数：`{ stiffness: 26.7, damping: 4.1, mass: 0.2 }`，配合光标距离衰减公式 `scale = 1 - distance / range`。
- 原生 JS 平替：`<a data-magnetic data-magnetic-strength="0.35">`。

### 3. 光标聚光灯卡片 (`SpotlightCard` — `DavidHDev/react-bits`)
关键视觉增强技巧（可直接迁移到纯 CSS）：
- **暗黑卡片底色**：`#111111` + `1px solid rgba(255, 255, 255, 0.08)` + `box-shadow: 0 24px 48px -24px rgba(0,0,0,0.6)`；
- **光滑衰减径向光斑**：使用 14 段平滑 Hermite + 高斯衰减渐变代替生硬的双色 `radial-gradient`，配合微弱胶片噪点图层消除光晕色带（Color Banding）。

### 4. React Bits 高级创意模块速查表
| 分类 | 精选组件名 | 适用页面位置 |
| :--- | :--- | :--- |
| **Backgrounds (WebGL/Canvas)** | `Aurora`, `Beams`, `DotGrid`, `GridMotion`, `Grainient`, `LiquidChrome`, `Silk`, `Topography`, `Waves` | 品牌首屏背景、暗黑工业专题底纹 |
| **Components** | `MagicBento`, `SpotlightCard`, `TiltedCard`, `FlowingMenu`, `GlassSurface`, `ScrollStack`, `Masonry` | 核心能力矩阵、设备目录导航、案例瀑布流 |
| **TextAnimations** | `SplitText` (GSAP ScrollTrigger), `BlurText`, `CountUp`, `DecryptedText`, `ShinyText`, `SplitFlapText` | Hero 主标题、关键产能数据滚动计数、技术标牌 |

> **克制使用提醒**：每页最多保留 **1–2 处** 焦点动效（如首屏文字入场 + 卡片聚光灯）。过多 WebGL 背景与粒子同屏会拉低 LCP/INP 性能并显得浮夸。
