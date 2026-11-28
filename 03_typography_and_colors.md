# 03 · 设计师级字体体系与无障碍高级配色

提炼自 `choucisan/awesome-designer-fonts`、`argyleink/open-props` 与 `radix-ui/colors`。**核心防同质化原则**：拒绝所有页面默认使用 `Inter` + 蓝紫渐变，按品牌气质选择精确的「展示字体 + 正文字体 + 技术数字等宽字体」三元组合。

---

## 一、精选可免费商用字体库（SIL OFL-1.1 / ITF FFL / Unlicense）

以下字体均可**免费用于商业外贸独立站**（避免商业字库侵权风险），可直接从 Google Fonts / Fontshare / Vercel 引入：

| 字体名 | 分类 | 可变字体 | 核心气质与适用场景 | 来源 |
| :--- | :--- | :--- | :--- | :--- |
| **Instrument Serif** | Serif | No | 极窄高优雅衬线，大标题高级编辑感（品牌站/奢华工业主视觉首选） | Google Fonts |
| **DM Serif Display** | Serif | No | 强粗细对比展示衬线，适合杂志感主标与高端品牌宣言 | Google Fonts |
| **Instrument Sans** | Sans | Yes | 兼顾冷静结构与大字号辨识度，适合作品集与高端产品站 | Google Fonts |
| **Bricolage Grotesque** | Sans | Yes | 视觉字号可调，大字号极富张力，小字号克制易读 | Google Fonts |
| **Darker Grotesque** | Sans | Yes | 紧凑带粗野主义（Brutalist）锐角的现代无衬线，强视觉记忆点 | Google Fonts |
| **Overused Grotesk** | Sans | Yes | 带个性细节的 Helvetica 风格，多语种字符集覆盖全 | GitHub OFL-1.1 |
| **Switzer** | Sans | Yes | 9 字重经典瑞士新粗黑，对齐 Neue Montreal / Suisse Intl 质感 | Fontshare |
| **Geist** | Sans | Yes | Vercel 出品，紧凑高密度、极具现代工程精密感 | Vercel / Google Fonts |
| **IBM Plex Sans** | Sans | Yes | 机械精密与人文平衡，适合长篇技术白皮书与 B2B 数据站 | Google Fonts |
| **Plus Jakarta Sans** | Sans | Yes | 几何开阔，现代 SaaS / 方案型网站常用（耐看且友好） | Google Fonts |
| **DM Sans** | Sans | Yes | 低对比度几何无衬线，小字号清晰度极高 | Google Fonts |
| **Rethink Sans** | Sans | Yes | 带微妙怪诞细节的现代体，比纯中性字体更有品牌性格 | Google Fonts |
| **Figtree** | Sans | Yes | 温和现代，适合清晰易读的导航与正文 | Google Fonts |
| **Be Vietnam Pro** | Sans | No | 专为多语种与拉丁扩展优化的现代体 | Google Fonts |
| **Metropolis** | Sans | No | 极简几何（类似 Gotham/Montserrat），Unlicense 免费 | GitHub |
| **JetBrains Mono** | Mono | Yes | 高 x 字高极易扫读，适合参数表、SKU 编号、技术规格标 | JetBrains / Google Fonts |
| **DM Mono** | Mono | No | 柔和紧凑等宽，适合编辑感眉题（Eyebrow）与表格数据 | Google Fonts |

> **商业付费字体的开源平替参考**（源自 `awesome-designer-fonts` 映射）：
> - `Neue Montreal` / `Suisse Intl` / `Helvetica Neue` → 用 **Switzer**（Fontshare）或 **Instrument Sans** / **Overused Grotesk** 平替
> - `Berkeley Mono` → 用 **JetBrains Mono** 或 **IBM Plex Mono** 平替
> - `Awesome Serif` → 用 **Instrument Serif** 或 **Cormorant Garamond** / **DM Serif Display** 平替
> - `Axiforma` / `Circular` → 用 **Plus Jakarta Sans** 或 **DM Sans** 平替

---

## 二、4 套开箱即用的字体三元配对（已规避“AI 味”）

| 风格流派 | H1/H2 展示标题 | 正文 UI / 长文 | 技术规格/数值/眉题 |
| :--- | :--- | :--- | :--- |
| **1. 高定工业编辑风（适合制造/品牌官网）** | `Instrument Serif` (400/500, tight tracking `-0.025em`) | `Instrument Sans` 或 `Plus Jakarta Sans` | `DM Mono`（`font-variant-numeric: tabular-nums`） |
| **2. 精密工程 / 科技硬件风** | `Bricolage Grotesque` 或 `Space Grotesk` (600/700) | `IBM Plex Sans` | `JetBrains Mono` |
| **3. 瑞士极简架构风** | `Switzer` 或 `Overused Grotesk` (600, `-0.03em`) | `Switzer` (400) | `IBM Plex Mono` |
| **4. 杂志叙事 / 深度内容风** | `DM Serif Display` (400) | `DM Sans` 或 `Source Sans 3` | `DM Mono` |

> **多语种提醒**（服务西班牙/俄语/阿拉伯语市场时）：
> - 西语（ES）：上述 Google Fonts 几乎全部原生支持；
> - 俄语西里尔（RU）：优先选用 `IBM Plex Sans`、`Inter`、`Space Grotesk`、`Plus Jakarta Sans`（或回退 `Noto Sans`）；
> - 阿拉伯语（AR）：搭配 `IBM Plex Sans Arabic` 或 `Noto Sans Arabic`（Google Fonts）。

---

## 三、Radix Colors 科学色阶与 4 套高质感页面配色方案

以下十六进制值全部直接提取自 `radix-ui/colors`（`src/light.ts` & `src/dark.ts`），保证 WCAG 对比度与灰阶协调性（1-2 背景层，3-5 组件底色，6-8 边框，9-10 实色/悬停，11-12 文本）：

### 方案 A · 黑曜石与香槟金（Obsidian & Champagne — 奢华制造 / HSYL 风格增强）
- **Dark 背景层**：`#121211` (`goldDark.1`) / `#1b1a17` (`goldDark.2`) / 卡片边框 `#2d2b26` (`goldDark.4`)
- **Light 纸张层**：`#fdfdfc` (`gold.1`) / `#faf9f2` (`gold.2`) / 分割线 `#eae6db` (`gold.4`)
- **主体文字**：暗底 `#e8e2d9` (`goldDark.12`) · 次文字 `#cbb99f` (`goldDark.11`)；亮底 `#3b352b` (`gold.12`) · 次文字 `#71624b` (`gold.11`)
- **品牌强调色**：`#978365` (`gold.9`) / `#b99b68`（香槟金）

### 方案 B · 瑞士建筑白纸（Architectural Sand — 极简干净 / 展厅感）
- **背景层**：`#fdfdfc` (`sand.1`) / 区块交替 `#f1f0ef` (`sand.3`)
- **边框线**：`#dad9d6` (`sand.6`) / 悬停边框 `#bcbbb5` (`sand.8`)
- **主体文字**：`#21201c` (`sand.12`) / 次文字 `#63635e` (`sand.11`)
- **工业安全强调色**：`#ffc53d` (`amber.9`，亮底用深琥珀 `#ab6400` 做文字强调）

### 方案 C · 精密冷灰暗黑（Precision Slate Dark — 硬件 / SaaS / 工程控制台）
- **背景层**：`#111113` (`slateDark.1`) / 卡片底 `#18191b` (`slateDark.2`) / 悬浮态 `#212225` (`slateDark.3`)
- **边框线**：`#272a2d` (`slateDark.4`) / `#363a3f` (`slateDark.6`)
- **主体文字**：`#edeef0` (`slateDark.12`) / 次文字 `#b0b4ba` (`slateDark.11`)
- **理性强调色**：`#0090ff` (`blueDark.9`) 或 `#3b9eff` (`blueDark.10`)

### 方案 D · 暖铜画廊风（Warm Bronze Editorial — 高客单工艺/餐饮设备/设计机构）
- **背景层**：`#fdfcfc` (`bronze.1`) / `#fdf7f5` (`bronze.2`) / `#f6edea` (`bronze.3`)
- **边框线**：`#dfcdc5` (`bronze.6`)
- **主体文字**：`#43302b` (`bronze.12`) / `#7d5e54` (`bronze.11`)
- **强调色**：`#a18072` (`bronze.9`)
