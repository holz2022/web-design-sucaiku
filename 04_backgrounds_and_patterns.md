# 04 · 现代背景纹理、网格光晕与 SVG 图案库

提炼自 `ibelick/background-snippets`、`iros/patternfills` 与 `argyleink/open-props`，已同步沉淀纯净 CSS 版本至 [`snippets/backgrounds.css`](./snippets/backgrounds.css)。

---

## 一、Tailwind / HTML 背景片段（来自 `ibelick/background-snippets`）

所有背景使用绝对定位 `div`（`-z-10`）挂载于 `relative` 容器内，零额外图片请求：

### 1. 浅色科技/建筑网格（Light Grids & Spotlights）
- **微点阵底纹 (`BgLightGrid1`)**：
  ```html
  <div class="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
  ```
- **中心聚光渐变点阵 (`BgLightGrid2`)**：
  ```html
  <div class="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
  ```
- **顶部渐隐工程细网格 (`BgLightGrid5`)**：
  ```html
  <div class="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
  ```
- **大格子蓝光斑 (`BgLightGridGradient2`)**：
  ```html
  <div class="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div>
  </div>
  ```

### 2. 深色工业/高端暗黑光晕（Dark Grids & Radial Aura）
- **顶部椭圆暗夜聚光 (`BgDarkGradient2`)**：
  ```html
  <div class="absolute inset-0 -z-10 bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
  ```
- **极简钢灰径向聚光 (`BgDarkGradient4`)**：
  ```html
  <div class="absolute inset-0 -z-10 bg-slate-950">
    <div class="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#3e3e3e,transparent)]"></div>
  </div>
  ```
- **深邃网格 + 顶部透光渐隐 (`BgDarkGrid3`)**：
  ```html
  <div class="absolute inset-0 -z-10 bg-slate-950">
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
  </div>
  ```
- **黑底白光高对比工程网格 (`BgDarkGridGradient1`)**：
  ```html
  <div class="absolute inset-0 -z-10 bg-black overflow-hidden">
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
    <div class="absolute left-0 right-0 top-[-10%] mx-auto h-[1000px] w-[1000px] rounded-full bg-[radial-gradient(circle_400px_at_50%_300px,#fbfbfb36,#000)]"></div>
  </div>
  ```

---

## 二、无框架纯 CSS 背景与 SVG 纹理（直接复用 `snippets/backgrounds.css`）

| 类名 | 视觉效果 | 推荐场景 |
| :--- | :--- | :--- |
| `.bg-grid-light` / `.bg-grid-light-fade` | 32px 浅灰细线网格 / 顶部径向渐隐网格 | 浅色工程/参数对比区块 |
| `.bg-dots-light` / `.bg-dots-light-radial` | 16px 点阵 / 中心聚焦点阵 | Bento 网格卡片底、示意图背景 |
| `.bg-grid-dark-spotlight` | 深黑底 + 40px 网格 + 中心柔光 | 产品详情侧栏、技术架构首屏 |
| `.bg-dark-amber-aura` | `#0b1014` + 顶部香槟金椭圆柔光 + 64px 线框 | 高端制造 / HSYL 品牌 Hero 首屏 |
| `.pattern-crosshatch` | 12px SVG 45° 交叉斜线网格 | 标注不可编辑/工程蓝图区 |
| `.pattern-diagonal-stripe` | 10px 工业斜纹警示底纹 | 图表、卡片占位区或装饰条带 |
| `.noise-overlay` | SVG `feTurbulence` 胶片微噪点（`opacity: 0.045`） | 叠加在纯色或渐变 Hero 上消除塑料感 |

---

## 三、Architectural Corner-Cut 切角遮罩（来自 `open-props`）

给工业卡片、设备图片框、报价单添加 45° 机械倒角（无需 `clip-path` 手算百分比）：
```css
.chamfer-card {
  -webkit-mask: var(--mask-chamfer-sm);
  mask: var(--mask-chamfer-sm);
}
```
（完整变量定义见 [`snippets/design-tokens.css`](./snippets/design-tokens.css)）
