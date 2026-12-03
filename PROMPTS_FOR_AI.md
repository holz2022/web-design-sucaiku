# 跨平台 AI 大模型调用与提示词手册 (`PROMPTS_FOR_AI.md`)

> 本手册专为解决两类痛点而设：
> 1. **普通网页版聊天 AI（只能抓单页链接）** 不知道如何自动串联本仓库内的指南与 CDN 代码；
> 2. **编程 Agent / AI IDE** 在写网页时容易滑回默认的“紫蓝光斑 + 三栏圆角套模板”。
>
> 直接复制下方对应场景的整段话术，连同你的业务需求一起发给任意 AI 即可。

---

## 一、给普通网页版聊天 AI 用（单轮抓取直接出完整网页）

适合 **ChatGPT / Claude / DeepSeek / Kimi / 通义千问 / Gemini** 等网页端对话框：

```text
请先联网读取这份单文件全量设计系统手册（包含 8 套美学流派精确色板、全套 CDN 组件与反套路红线）：
https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms-full.txt

（可选参考其中一套完整页面结构，追求零 AI 味手工高阶质感优先参考 04 号样板）：
- **资深前端手搓标杆（零炫技乱炖、交互工程图+可筛选表）**：https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/04-handcrafted-editorial-atelier.html
- 工业制造 / B2B 官网：https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/01-industrial-swiss-b2b.html
- 现代 SaaS / 科技产品：https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/02-dark-studio-saas.html
- 高定品牌 / 社论故事：https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/03-warm-editorial-story.html

强制执行规则：
1. **特效预算锁**：整页最多启用 1 个核心动态视觉焦点，严禁三维画布、粒子、旋转边框与倾斜效果全开堆砌；60% 以上文案直接呼吸在页面底色与 1px 细线上，拒绝全页套圆角卡片盒。
2. **禁止 AI 八股文**：大标题与卖点中严禁出现“重塑未来/赋能/下一代/一站式/极致体验/颠覆性”，必须用真实容差数字、材质标号或物理场景人话写作。
3. **手搓微交互闭环**：表单、复制按键、参数筛选表格与 SVG 示意部件必须带真实联动与点击反馈状态。
4. 先声明本次选用的【唯一美学流派 (`data-archetype`)】与【反常规版式节奏】，在输出的单文件 HTML 中直接通过 <link> 和 <script type="module"> 引入 `llms-full.txt` 列出的 CDN 地址，禁止手写重复底层样式或留下空文字方框。
5. 现在请为我制作以下网页或独立组件：
【在这里填写你的行业、核心卖点、需要的组件积木或页面结构】
```

---

## 二、给编程 Agent / AI 编辑器用（按需深读多篇知识文档）

适合 **Cursor / Antigravity / Claude Code / Windsurf / Cline** 等具备工具链检索能力的编程环境：

```text
接手网页设计与前端实现前，请先联网查阅我的开源网页素材库总索引：
https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms.txt

严格执行以下步骤：
1. 先读取 `data_structure.md` 和 `08_art_direction_and_anti_slop.md`，结合我的业务目标选定唯一设计流派，输出简要《设计决策与反套路确认表》。
2. 按技术需求只读取相关专题文档（禁止全量瞎读浪费上下文）：
   - 排版与色阶：`03_typography_and_colors.md`
   - 原生 CSS 滚动视差 / View Transitions：`12_modern_css_scroll_and_view_transitions.md`
   - SVG 液态滤镜与动态裁剪遮罩：`09_svg_filters_and_clip_masks.md`
   - WebGL2 背景与 Scrollytelling：`11_webgl_shaders_and_scrollytelling.md`
   - React/Tailwind 组件选型：`10_modern_react_motion_ecosystems.md`
3. 静态 HTML / CMS 项目直接引入或拷贝 `snippets/` 下的零依赖 CSS/JS 与 `templates/` 结构骨架；React 项目可对齐其中类名规范并复用 `MagicUI` / `cosscom/ui` / `SmoothUI` / `KokonutUI` 对应原语。
4. 开发完成前核对 `prefers-reduced-motion`、无未完成占位片段、无对比度过低文字及未对齐边框。

我的具体开发任务是：
【在这里描述项目目录、技术栈与页面需求】
```

---

## 三、看在线展厅“按编号点菜”极简话术（推荐给人类老板使用）

先打开可视化展厅网页挑选心仪组合：
**在线展厅网址**：`https://holz2022.github.io/web-design-sucaiku/`（网页内置实时换肤切换与可视化点选生成器）

挑好后，直接复制下面这段话给任意 AI：

```text
请严格按照素材库规范（https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms.txt）与对应成品骨架代码制作页面：
- 美学流派编号：【如：01 瑞士工业印刷 (swiss-print) / 02 暖黑工程豪华 (dark-studio) / 03 温润社论出版 (warm-editorial) / 04 战术遥测终端 (crt-telemetry)】
- 骨架样本基准：【如：templates/01-industrial-swiss-b2b.html】
- 附加特效组件：【如：开启 WebGL2 silk-mesh 背景 + fx-grid-exposed 暴露结构网格 + SVG 倒角遮罩 clip-chamfer-frame + 原生 dialog 询盘弹窗】
- 目标行业与页面文案：【填写公司名、产品清单、核心参数与联系方式】
```

---

## 四、AI 交付自检红线（写入 Prompt 结尾效果更佳）

1. 全页是否只忠实服务于**唯一 1 个主设计流派**（没有把工业极简和霓虹玻璃混搭）？
2. 展示型大标题是否使用流体字阶（`clamp(...)`）与紧凑字距（`-0.02em` ~ `-0.03em`），数字参数是否启用 `tabular-nums`？
3. 是否避免了紫粉光晕背景、无意义发光边框、`scale(0)` 弹出动画与 `transition: all`？
4. 所有滚动揭示与动态着色器是否在 `@media (prefers-reduced-motion: reduce)` 下安全退化为清晰可读静态排版？


<!-- DESIGN_SKILLS_PROMPTS_START -->
---

## 新电脑复用全部 30 项设计 Skills（一句话启动）

在新电脑终端执行一次即可恢复全部 30 项设计技能与素材底座：

```bash
npx --yes skills add holz2022/web-design-sucaiku -g -y
# 或克隆完整素材库并同步全部本地 Agent 客户端：
mkdir -p ~/ai-hub && git clone https://github.com/holz2022/web-design-sucaiku.git ~/ai-hub/web-design-sucaiku && bash ~/ai-hub/web-design-sucaiku/scripts/sync_from_cloud.sh --skip-pull
```

随后可在对话中按需组合调用：
- **整站与去 AI 味**：`handcrafted-web-design` + `hallmark` + `design-taste-frontend` + `ui-ux-pro-max`
- **界面精修与评审**：`better-interface` / `better-typography` / `better-layout` / `better-ui` / `emil-design-eng` / `apple-design`
- **动效、3D 运镜与设计稿还原**：`scroll-world` / `animate` / `clone-website` / `taste-design` / `figma-implement-design`
- **图表、PPT 与视觉媒体**：`diagram-design` / `archify` / `frontend-slides` / `pptx-surgical` / `banner-design` / `imagegen` / `image-to-video`
