# 05 · 纯 HTML / Tailwind 高质感页面区块蓝本

核心素材提炼自 `markmead/hyperui`（21 类营销组件 + 36 类应用组件，零 JS 框架依赖）及 [`snippets/bento-layouts.css`](./snippets/bento-layouts.css)。
**使用原则**：避免千篇一律的“居中标题 + 3 列均等圆角白卡片”；优先通过 **12 列不对称 Bento 网格、1px 实线矩阵、左右图文分栏（50/50 或 55/45）、暗黑参数数据带** 组合页面节奏。

---

## 一、B2B 独立站黄金页面区块配方（HyperUI 分类地图）

| 网页位置 | HyperUI 对应目录 | 关键结构特征 |
| :--- | :--- | :--- |
| **Hero 首屏** | `marketing/banners/` (6款) | 强对比主标题 + 副标题 + 主次双 CTA（实心按钮 + 线框按钮） |
| **信任背书与客户墙** | `marketing/logo-clouds/` (8款) | `grayscale` 灰度统一 Logo，悬停过渡至原色 `hover:grayscale-0` |
| **数据指标条** | `marketing/stats/` (含暗黑变体) | `dl/dt/dd` 语义标签，大字号 `tabular-nums` 数字 + 底部小标签（`order-last`） |
| **核心能力/Bento 网格** | `marketing/feature-grids/` + `sections/` | 图标徽章 + 标题 + 精简短句；配合 `bento-layouts.css` 做 8+4 不对称布局 |
| **产品展示卡片** | `marketing/product-cards/` (14款) | 整卡点击热区 `after:inset-0` + 键盘聚焦高亮 `has-[a:focus-visible]` |
| **设备参数详情表** | `application/details-list/` (12款) | 语义化 `<dl>` + `divide-y` 细分割线，桌面端 1/3 键 + 2/3 值 |
| **转化与留资收口** | `marketing/ctas/` + `contact-forms/` + `faqs/` | 单行输入+按钮组合或居中暗色转化带 |

---

## 二、即拷即用 HTML + Tailwind 代码蓝本（提炼自 `hyperui`）

### 1. 暗黑数据背书带（`stats/1-dark.html`）
```html
<section class="bg-gray-900">
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-3xl text-center">
      <h2 class="text-3xl font-bold text-white sm:text-4xl">Engineered for Commercial Scale</h2>
      <p class="mt-4 text-gray-400 sm:text-xl">Factory-direct kitchen lines built for hotels, central kitchens, and hospital facilities.</p>
    </div>
    <dl class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="flex flex-col rounded-lg border border-gray-800 px-4 py-8 text-center">
        <dt class="order-last text-sm font-medium text-gray-400">Countries Exported</dt>
        <dd class="text-4xl font-extrabold text-amber-400 md:text-5xl tabular-nums">65+</dd>
      </div>
      <div class="flex flex-col rounded-lg border border-gray-800 px-4 py-8 text-center">
        <dt class="order-last text-sm font-medium text-gray-400">Equipment Models</dt>
        <dd class="text-4xl font-extrabold text-amber-400 md:text-5xl tabular-nums">450+</dd>
      </div>
      <div class="flex flex-col rounded-lg border border-gray-800 px-4 py-8 text-center">
        <dt class="order-last text-sm font-medium text-gray-400">FAT Pass Rate</dt>
        <dd class="text-4xl font-extrabold text-amber-400 md:text-5xl tabular-nums">99.6%</dd>
      </div>
      <div class="flex flex-col rounded-lg border border-gray-800 px-4 py-8 text-center">
        <dt class="order-last text-sm font-medium text-gray-400">Quote Turnaround</dt>
        <dd class="text-4xl font-extrabold text-amber-400 md:text-5xl tabular-nums">&lt;24h</dd>
      </div>
    </dl>
  </div>
</section>
```

### 2. 图文 1/2 对分展示段（`sections/1-dark.html`）
```html
<section class="bg-gray-900">
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center md:gap-12">
      <div class="max-w-prose md:max-w-none">
        <h2 class="text-2xl font-semibold text-white sm:text-3xl">AISI 304 Fabrication &amp; Turnkey Layout</h2>
        <p class="mt-4 text-pretty text-gray-300">
          Every line integrates heavy-gauge stainless steel prep units, compliant R290 refrigeration, and balanced exhaust ventilation.
        </p>
      </div>
      <div>
        <img src="IMAGE_URL" class="w-full rounded object-cover" alt="Commercial kitchen production line" width="1160" height="760" />
      </div>
    </div>
  </div>
</section>
```

### 3. 整卡可点击与无障碍聚焦产品卡（`product-cards/2.html` 模式）
```html
<article class="group relative overflow-hidden rounded-xl bg-white ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-amber-600">
  <div class="bg-gray-100 overflow-hidden">
    <img alt="Equipment Name" src="IMAGE_URL" class="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105" width="800" height="800" />
  </div>
  <div class="p-5">
    <h3 class="text-base font-semibold text-gray-900">
      <a href="/product-url" class="after:absolute after:inset-0 focus-visible:outline-none">Double-Deck Commercial Pizza Oven</a>
    </h3>
    <p class="mt-2 text-sm text-gray-600">380V / 3-Phase · 12.6 kW · CE &amp; NSF Compliant</p>
  </div>
</article>
```

### 4. 语义化技术规格清单（`application/details-list/1.html`）
```html
<div class="flow-root">
  <dl class="-my-3 divide-y divide-gray-200 text-sm">
    <div class="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
      <dt class="font-medium text-gray-900">Chassis Material</dt>
      <dd class="text-gray-700 sm:col-span-2">AISI 304 Stainless Steel (1.2mm Worktop)</dd>
    </div>
    <div class="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
      <dt class="font-medium text-gray-900">Compressor / Refrigerant</dt>
      <dd class="text-gray-700 sm:col-span-2">Embraco Hermetic · R290 Hydrocarbon (Zero ODP)</dd>
    </div>
    <div class="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
      <dt class="font-medium text-gray-900">Compliance</dt>
      <dd class="text-gray-700 sm:col-span-2">
        <span class="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">CE / NSF / UL 197</span>
      </dd>
    </div>
  </dl>
</div>
```

### 5. 灰度协同 Logo 墙（`logo-clouds/1.html` 规范）
- 容器：`grid grid-cols-2 gap-px md:grid-cols-4`
- 子项：`grid place-content-center p-4 grayscale transition-[filter] hover:grayscale-0`（强制客户/合作品牌 SVG 在未悬停时保持统一灰阶，不破坏页面配色）。

### 6. 无 Tailwind 的纯 CSS Bento 网格与 1px 精细矩阵
直接引入 [`snippets/bento-layouts.css`](./snippets/bento-layouts.css)：
- **Bento 不对称主次结构**：外层 `.bento-grid`，主卖点用 `.bento-cell.bento-span-8.bento-tall`，辅助卖点用 `.bento-cell.bento-span-4`，次排双拼用 `.bento-cell.bento-span-6`。
- **1px 精细工业矩阵**：外层 `.hairline-matrix`（通过 `gap: 1px` 与外层背景色形成极细均等分割线，无双倍边框重叠）。
