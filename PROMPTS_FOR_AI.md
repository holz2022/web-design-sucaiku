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
请先联网读取以下两个网址作为本次网页开发的唯一设计规范与代码底座：
1. 资源地图：https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms.txt
2. 审美准则：https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/08_art_direction_and_anti_slop.md

如果你需要参考成品页面结构，请再读取其中一个最贴近本次业务的骨架样本：
- 工业制造 / B2B 官网：https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/01-industrial-swiss-b2b.html
- 现代 SaaS / 科技产品：https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/02-dark-studio-saas.html
- 高定品牌 / 社论故事：https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/03-warm-editorial-story.html

强制执行规则：
1. 先声明本次选用的【唯一美学流派】、【主辅色彩】、【字体层级】与【动效克制原则】，严禁出现默认 AI 廉价紫粉发光渐变、无意义悬停光晕、`scale(0)` 弹窗与 `transition: all`。
2. 在输出的单文件 HTML 中，直接通过 <link> 和 <script type="module"> 引入以下免构建加速地址，禁止手写重复底层样式：
   - https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/design-tokens.css
   - https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/backgrounds.css
   - https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/bento-layouts.css
   - https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/modern-css-fx.css
   - https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/motion-utils.js
   - （如需三维背景）https://cdn.jsdelivr.net/gh/holz2022/web-design-sucaiku@main/snippets/shader-canvas.js
3. 现在请为我制作以下网页：
【在这里填写你的行业、核心卖点、栏目结构与语言要求】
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
