# 12 · 现代原生 CSS：Scroll-Driven、View Transitions 与容器查询 (`Modern Native CSS`)

许多以往必须引入 GSAP ScrollTrigger、Framer Motion 或多套 JS 监听器的效果，如今在现代浏览器（Chrome 115+ / Edge 115+ / Safari 18+）中均已具备**原生合成线程加速（60–120fps）的纯 CSS 标准语法**，且已全部集成到 [`./snippets/modern-css-fx.css`](./snippets/modern-css-fx.css)。

---

## 一、原生滚动驱动动画 (`CSS Scroll-Driven Animations`)

无需 `window.addEventListener('scroll')` 或 `IntersectionObserver`，动画进度直接由 GPU 合成线程同步滚动条或元素进出视口进度：

```css
@supports (animation-timeline: view()) {
  /* 1. 元素进入视口下沿 -> 到达 30% 高度期间完成揭示，随反向滚动自然倒放 */
  .reveal-on-scroll {
    animation: fx-scroll-reveal-up linear both;
    animation-timeline: view();
    animation-range: entry 5% cover 30%;
  }

  /* 2. 全站顶部阅读进度条：直接绑定页面根滚动条 */
  .reading-progress {
    transform-origin: left center;
    animation: fx-scroll-bar-scale linear both;
    animation-timeline: scroll(root);
  }
}
```
> 对应本地现成类：`.fx-scroll-reveal`、`.fx-scroll-clip-unveil`（图片视差裁剪展开）、`.fx-scroll-progress-native`。

---

## 二、多页与单页跨视图平滑转场 (`View Transitions API`)

参考 [`GoogleChromeLabs/view-transitions-toolkit`](https://github.com/GoogleChromeLabs/view-transitions-toolkit) 与 W3C 规范：

### 1. 纯 CSS 开启跨页面丝滑过渡（MPA 多页网站零 JS 直接可用）
只需在两个同源 HTML 页面的样式表中加入：
```css
@view-transition {
  navigation: auto;
}
```
再给前后两个页面上的同一件商品大图/标题赋予相同的 `view-transition-name`（如 `.vt-hero-media` / `style="view-transition-name: product-hero"`），用户点击链接跳转详情页时，商品图片会自动以共享元素飞行变形（Shared Element Morph）到新位置。

### 2. SPA 状态切换（配合 JS `document.startViewTransition`）
```js
if (document.startViewTransition) {
  document.startViewTransition(() => updateDOM());
} else {
  updateDOM();
}
```

---

## 三、`@starting-style` + `allow-discrete`（原生弹窗与 Popover 入场）

过去 `<dialog>` 和 `popover` 在 `display: none` 切 `block` 时无法触发 CSS `transition`。现在仅需 10 行原生 CSS 即可实现 iOS 级优雅淡入缩放（已内置于 `.fx-popover` / `.fx-dialog`）：

```css
dialog[open] {
  opacity: 1;
  transform: translateY(0) scale(1);
}
dialog {
  transition: opacity 220ms ease, transform 260ms cubic-bezier(0.32, 0.72, 0, 1),
              display 260ms allow-discrete, overlay 260ms allow-discrete;
}
@starting-style {
  dialog[open] {
    opacity: 0;
    transform: translateY(8px) scale(0.96);
  }
}
```

---

## 四、`@container` 容器查询 + `:has()` 结构选择器 + `oklch()`

1. **容器查询（`@container`）彻底解耦媒体查询**：
   - 组件写在 3 栏 Bento 网格、侧边栏或全宽板块时，各自按自身宽度切换布局（`.fx-cq-container` + `.fx-cq-split`），不再因为只写了 `@media (min-width: 768px)` 而在窄列里挤爆。
2. **`:has()` 纯 CSS 同级聚焦弱化（Sibling Dimming）**：
   - 无需 JS `onMouseEnter` 改状态：`.fx-dim-siblings:has(> *:hover) > *:not(:hover) { opacity: 0.48; }`，悬停画廊/产品矩阵中的一张卡时，其余卡片自动退隐衬托焦点。
3. **`@property` 驱动渐变角度动画**：
   - 给自定义变量注册 `<angle>` 类型后，即可直接用 `@keyframes` 平滑旋转 `conic-gradient` 实现极光流光边框（`.fx-border-beam`）。
4. **`oklch()` 感知均匀色彩空间**：
   - 与传统 HSL 不同，调整 `oklch(L C H)` 的色相 `H` 时，人眼感知亮度 `L` 保持绝对一致，适合跨深浅色系生成和谐配色而不产生“蓝色显得比黄色暗很多”的失衡。

---

## 五、渐进增强与可访问性底线

所有视差、位移、无限跑马灯与视图转场效果**必须**包裹在以下兜底规则内：
```css
@media (prefers-reduced-motion: reduce) {
  .fx-scroll-reveal,
  .fx-border-beam::before,
  .fx-marquee-track {
    animation: none !important;
    transform: none !important;
    opacity: 1 !important;
  }
}
```
[`./snippets/modern-css-fx.css`](./snippets/modern-css-fx.css) 已内置完整的 `@supports` 与 `prefers-reduced-motion` 保护，直接引入即可安全上线。
