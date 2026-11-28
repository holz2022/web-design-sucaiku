# 11 · WebGL 着色器背景与 Scrollytelling 架构 (`WebGL Shaders & Scrollytelling`)

本指南提炼自 [`sjfricke/awesome-webgl`](https://github.com/sjfricke/awesome-webgl)、[`terkelg/awesome-creative-coding`](https://github.com/terkelg/awesome-creative-coding)、[`lusionltd/WebGL-Scroll-Sync`](https://github.com/lusionltd/WebGL-Scroll-Sync)、[`basementstudio/scrollytelling`](https://github.com/basementstudio/scrollytelling) 与 [`magicuidesign/magicui`](https://github.com/magicuidesign/magicui) (`dither.tsx`)，覆盖从零依赖原生 WebGL2 Shader 到工业级 3D 滚动叙事的工程法则。

---

## 一、零依赖 WebGL2 动态背景接入（`snippets/shader-canvas.js`）

当 Hero 首屏需要流体渐变网格、极光光幕或建筑等高线背景，但又不希望引入数百 KB 的 Three.js 时，直接调用 [`./snippets/shader-canvas.js`](./snippets/shader-canvas.js)：

```html
<section style="position:relative;min-height:85vh;overflow:hidden;">
  <canvas id="hero-shader" style="position:absolute;inset:0;width:100%;height:100%;display:block;"></canvas>
  <div style="position:relative;z-index:1;">...</div>
</section>

<script type="module">
  import { initShaderCanvas } from 'https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/shader-canvas.js';

  const ctrl = initShaderCanvas('#hero-shader', {
    preset: 'silk-mesh', // 可选: 'silk-mesh' | 'aurora-ribbon' | 'topo-contour'
    colors: ['#08090a', '#1e3a8a', '#38bdf8'],
    grain: 0.035,
    speed: 1.0,
  });
</script>
```

### 内置工程守护机制
1. **DPR 上限钳制（`<= 2`）**：在 3x/4x 视网膜屏上锁定最大 `2x`，防止片元着色器像素爆炸掉帧。
2. **离开视口/切标签自动暂停渲染**：内置 `IntersectionObserver` + `document.visibilitychange`，元素滑出屏幕后 0% GPU 占用。
3. **`prefers-reduced-motion` 自动静止**：用户开启减弱动态效果时仅渲染 1 帧高清静态纹理并停止 `requestAnimationFrame`。
4. **WebGL 不可用优雅降级**：无 WebGL2 上下文时自动退化为平滑 CSS 径向渐变背景。

---

## 二、DOM 与 WebGL 滚动精确同步架构 (`lusionltd/WebGL-Scroll-Sync`)

顶级创意工作室（Lusion）把真实 HTML `<img>` 与 WebGL 网格无缝对齐的核心架构，不依赖滚轮劫持（Scroll Hijacking）：

1. **坐标同步顶点着色器公式**（直接源自 `WebGL-Scroll-Sync/src/shaders/img.vert`）：
   ```glsl
   vec2 pixelXY = u_domXY - u_scrollOffset + u_domWH * 0.5;
   pixelXY.y = u_resolution.y - pixelXY.y; // 翻转 Y 轴对齐 DOM 与 WebGL NDC
   pixelXY += position.xy * u_domWH;
   vec2 xy = pixelXY / u_resolution * 2.0 - 1.0;
   gl_Position = vec4(xy, 0.0, 1.0);
   ```
2. **基于指数衰减的滚动速度畸变强度**：
   ```js
   const targetStrength = (Math.abs(scrollDelta) * 10) / viewportHeight;
   strength *= Math.exp(-dt * 10);
   strength += Math.min(targetStrength, 5);
   ```
   - 滚动加速时画面产生可控斜切/色散/运动模糊，停下时平滑归零，体感如物理阻尼器。
3. **固定画布逆向位移防抖**：全屏 `<canvas>` 通过 `translate(scrollOffset.x, scrollOffset.y)` 贴合视口，只绘制视口内可见网格（`item.mesh.visible = y < bottom && y + height > top`）。

---

## 三、Scrollytelling 叙事与创意编码推荐栈

| 工具 / 仓库 | 定位与体量 | 何时选用 |
| :--- | :--- | :--- |
| **`oframe/ogl`** (`OGL.js`) | 极轻量（~25KB）零 bloat WebGL 库 | 仅需平面波浪、图像扭曲过渡、简单着色器背景时，比 Three.js 快且体积小十倍 |
| **`pmndrs/three` + `@react-three/fiber`** | 完整 3D 场景生态（GLTF 模型、PBR 材质） | 产品 3D 拆解展示、空间漫游、机械结构旋转预览 |
| **`basementstudio/scrollytelling`** | React + GSAP `ScrollTrigger` 声明式时间轴 | 使用 `<Root><Pin><Parallax><Animation><Waypoint>` 编排 60–90 秒多段滚动故事，并带可视化时间轴调试器 |
| **`lygia`**（The Book of Shaders 作者） | 模块化跨平台 GLSL 函数库 | 快速组合噪点（Simplex/FBM）、SDF 有向距离场、色差、模糊与光照数学函数 |
| **`theatre-js/theatre`** | 浏览器内关键帧动画时间轴编辑器 | 需要艺术家精细调节 3D 运镜曲线与多对象编排时 |
| **`magicui/dither`（算法思路）** | Bayer Matrix 有序抖动（Ordered Dithering）+ FBM | 制造报纸网点、复古屏幕点阵或建筑地形感，比普通光滑渐变更有工艺辨识度 |

### 片元着色器避坑清单
- **加微噪点消色带（Anti-Banding）**：所有平滑渐变最后都应加上 `(hash21(gl_FragCoord.xy) - 0.5) * 0.03`，彻底消除 8-bit 屏幕上的明暗色阶断层。
- **整站最多 1 个主舞台**：遵循 `active-theory` 与 `vercel-mesh` 法则——**一个令人惊叹的 Hero WebGL/Shader 焦点**远胜页面里塞五个互相抢资源的小画布。
