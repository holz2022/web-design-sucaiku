# 08 · 审美反套路准则与 10 大工业级视觉流派 (`Art Direction & Anti-Slop`)

本指南提炼自 `anti-slop-web-design`、`industrial-brutalist-ui`、`minimalist-ui`、`apple-design`、`emil-design-eng` 与 25 套真实商业级样式配方（`web-design-engineer`），解决 AI 制作网页最常见的“紫蓝渐变 + 玻璃拟态 + 居中三栏模板感”，让 AI 每次建站都能做出**风格鲜明、物理手感克制、像顶尖工作室亲手打造的作品**。

---

## 一、AI 网页“廉价感”红线清单（Anti-Slop 禁区）

除非用户明确指定复古 Y2K 或特定霓虹主题，以下模式**默认严禁出现**：

1. **禁止“赛博紫粉光斑”**：严禁默认使用暗底 + 紫色/青色/粉色高饱和径向发光渐变或炫彩毛玻璃按钮。
2. **禁止无意义发光阴影**：严禁在普通卡片上添加彩色外发光 `box-shadow: 0 0 30px rgba(purple)`；层次应靠色阶对比、1px 精细描边或微弱物理投影体现。
3. **禁止“假 AI 标配排版”**：严禁在主标题和正文全站共用默认 Inter 常规字重且不调字距；展示型标题应启用 `clamp(2.5rem, 5vw, 4.5rem)` + 紧凑字距（`-0.02em` ~ `-0.03em`），配合对比鲜明的正文或等宽技术参数字体。
4. **禁止千篇一律居中三栏 Bento + 装饰性小徽章**：避免每个区块都堆“闪电/火花/火箭 Icon + 圆角药丸 Tag + 等宽 3 张卡片”。
5. **禁止 `scale(0)` 弹出与 `transition: all`**：弹窗/气泡必须从 `scale(0.95)` 起步并锚定触发元素的 `transform-origin`；过渡必须只写精确属性（`transform`, `opacity`）。
6. **禁止用纯 `#000000` / 纯 `#FFFFFF` 硬冲所有场景**：高级设计几乎总是带温润底色（暖黑 `#08090A`、米白 `#F1ECDE`、工业灰 `#F4F4F0`）与克制单主色（`< 5%` 像素面积）。

---

## 二、10 大高阶美学流派速查矩阵

建站前先选定**唯一 1 个主流派**，并可直接引用 [`./snippets/modern-css-fx.css`](./snippets/modern-css-fx.css) 中对应的 `[data-archetype="..."]` 变量集：

| 流派名称 | 适用场景 | 色板规范（底色 / 墨色 / 唯一强调色） | 字体与字阶特征 | 圆角 / 阴影 / 动效规则 |
| :--- | :--- | :--- | :--- | :--- |
| **1. 瑞士工业印刷** (`swiss-print`) | 机械制造、工程装备、建筑设计、B2B 外贸独立站 | `#F4F4F0`（纸白）/ `#050505` / 信号红 `#E61919`（或克莱因蓝 `#1D4ED8`） | 无衬线精准黑体（Helvetica Now / Space Grotesk）+ Mono 规格数字；左对齐严格基线网格 | 圆角 `0px`；无投影；采用 `gap: 1px` 暴露式黑色结构网格线；`100ms` 利落切换 |
| **2. Dieter Rams / Braun 功能主义** | 硬件产品、精密设备、工业仪器展示页 | `#E4E1DC`（混凝土浅灰）/ `#191919` / Braun 橙 `#E96A26`（仅用于激活点/电源指示） | Precision Grotesk `400/500`（不用 700 粗体）+ `tabular-nums` 等宽参数表 | 圆角 `2-4px` 封顶；零阴影；规格参数表直接前置展示而非折叠；`80-120ms` 无回弹 |
| **3. 战术遥测终端** (`crt-telemetry`) | 工业监控、DevTools、实时系统看板 | `#0A0A0A` / `#EAEAEA` / `#E61919` + 单一点位 `#4AF626`（仅 telemetry 状态灯） | 全站等宽字体（IBM Plex Mono / JetBrains Mono），紧凑字号 `11-14px`，方括号 `[ ]` 与十字准星 `+` | 圆角 `0px`；可叠极淡 CRT 扫描线 `.fx-crt-scanlines`；瞬时状态闪烁 `50-80ms` |
| **4. 温润社论出版** (`warm-editorial`) | 深度品牌故事、高端工艺目录、独立出版物 | 暖米纸 `#F1ECDE` / 暖墨黑 `#1A1A18` / 烫金深青 `#1B4B5A` 或赭石 `#A04A2A` | 过渡/旧体衬线体（Source Serif / Fraunces）配大量斜体强调 + 人文无衬线 UI 标签 | 圆角 `0px`；仅在书本/画册实物卡片保留深度物理投影 `0 24px 48px rgba(0,0,0,0.18)`；缓慢交叉淡化 `1s` |
| **5. Aesop 药剂美学** | 精品消费品、餐饮酒店、质感生活方式 | 麂皮暖底 `#E8E4D9` / `#1B1B1B` / 鼠尾草绿 `#7A8470` + 极克制琥珀棕 `#7A4623` | 全站同一款典雅衬线（Weight 400 正规与斜体为主，不用粗黑体）+ `11px` 宽字距大写小标题 | 圆角 `0px`；无投影；非对称左图右文+大留白；温柔抽出动画 `450ms ease-out` |
| **6. 暖黑工程豪华** (`dark-studio`) | 现代 SaaS、AI 基础设施、B2B 效率工具（Linear / Raycast 范式） | `#08090A` / `#16171C` / `#F7F8F8` / `rgba(255,255,255,0.06)` 细边 / 单一紫 `#5E6AD2`（`<5%`面积） | Inter Tight 600 或 Geist Sans + Mono 快捷键胶囊芯片；标题字距 `-0.02em` | 圆角严格封顶 `6 / 12 / 16px`；极克制暗投影；五次方缓出 `cubic-bezier(0.22, 1, 0.36, 1)` |
| **7. 极简编辑网格** (`minimalist-ui`) | 知识库、作品集、现代企业官网 | `#FFFFFF` & `#F7F6F3` / `#2F3437` / `#EAEAEA` 1px 隔断线 + 柔和粉彩状态标签 | 大字阶反差编辑标题 + 轻盈正文，无粗重框线 | 圆角最大 `8-12px`；无渐变；悬停与滚入仅做 `translateY(12px) -> 0`（`600ms cubic-bezier(0.16,1,0.3,1)`） |
| **8. 电影级 WebGL 叙事** | 品牌发布会、年度案例展、沉浸式微站（Active Theory / Lusion / Resn） | 深黑底配单一戏剧主题色（冷蓝或暖琥珀带色偏灰，不用纯灰） | 定制或高张力超大展示字体，文字与 3D/Shader 画面融为一体 | 圆角 `0px`；整页只保留 1 个高能 Shader/WebGL 舞台焦点（见 [`11_webgl_shaders_and_scrollytelling.md`](./11_webgl_shaders_and_scrollytelling.md)），不堆碎特效 |
| **9. 20 世纪中叶几何现代主义** | 文化品牌、电影节、设计机构（Paul Rand / Saul Bass 风格） | 暖奶油 `#EBE3D2` / `#1A1A18` / 芥末黄 `#D9A441` 或砖红（每页最多 3 色） | 几何无衬线（Futura 感）配超大图形化数字与剪纸感几何块 | 圆角 `0px`；平涂无渐变、无投影；极简 SVG 纸张噪点纹理叠加 |
| **10. Bloomberg 密排情报工作台** | 金融、ERP、供应链数据控制台 | 深海军黑 `#0A0E1A` / `#11172A` / 琥珀金 `#FFA02F` + 涨跌绿红 `#00B96B` / `#F23645` | 全等宽 `11-14px` 密排数字，严格右对齐与快捷键提示 `[F9]` | 圆角 `0-2px`；无 Hero 营销区、无配图；`1px #2A3050` 线分割 4~9 窗格 |

---

## 三、Apple / Emil Kowalski 物理交互与微动效工程法则

来自 `apple-design` 与 `emil-design-eng` 的实战参数：

### 1. 黄金缓动曲线与持续时间表
```css
:root {
  --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);    /* Apple / Linear 主导退出 */
  --ease-out-emil: cubic-bezier(0.23, 1, 0.32, 1);     /* UI 弹出/菜单/Popover */
  --ease-in-out-emil: cubic-bezier(0.77, 0, 0.175, 1); /* 已有元素位移切换 */
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);       /* iOS 抽屉与底部表单 */
}
```
- **普通 UI 交互动画 `< 300ms`**（悬停 140ms，Popover 200ms，Drawer 260–350ms）。
- **高频键盘/快捷键操作 `0ms` 动画**：用户一天按上百次的命令面板切换或 Tab 切换（键盘驱动）保持瞬时响应，不用缓慢动画拖泥带水。
- **严禁使用 `ease-in` 作为元素出场**：`ease-in` 会让人感觉卡顿、发沉。出场用 `ease-out`，离场也优先用更快的 `ease-out`。

### 2. 物理按压（Tactile Press）与可中断性（Interruptibility）
- 所有可点击按钮/卡片在 `:active` 时立刻给微弱缩进反馈：
  ```css
  .tactile-btn {
    transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .tactile-btn:active {
    transform: scale(0.97);
  }
  ```
- **橡皮筋越界公式（Rubber-banding，拖拽/滚动回弹）**：
  $$\text{offset} = \frac{\text{overshoot} \times \text{dimension} \times 0.55}{\text{dimension} + 0.55 \times |\text{overshoot}|}$$
- **半透明玻璃顶缘高光（Apple Material Layer）**：毛玻璃不能只有 `backdrop-filter: blur(20px) saturate(180%)`，还必须补一条 `inset 0 1px 0 rgba(255,255,255,0.24)` 模拟顶部受光边缘。对应即插即用类为 `./snippets/modern-css-fx.css` 中的 `.fx-glass-material`。
