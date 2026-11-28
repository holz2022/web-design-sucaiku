# 01 · GitHub 开源网页设计资源仓库总目

本清单全部经过 GitHub 实测拉取与文件结构核验，按网页设计的 7 个核心环节分类。使用时按项目技术栈选择对应方案：**EyouCMS / 静态 HTML 站优先选用「原生 CSS/JS 兼容层」；React / Next.js 站可直接引入「Motion/Tailwind 注册表组件」**。

---

## 一、全栈资源导航与图库目录

| 仓库 | 地址 | 核心资产 | 协议 / 特点 |
| :--- | :--- | :--- | :--- |
| `bradtraversy/design-resources-for-developers` | https://github.com/bradtraversy/design-resources-for-developers | 图库、视频、字体、色板、SVG 工具、HTML 模板、动画库、设计灵感画廊（1,600+ 行分类目录） | 开源导航目录 |
| `neutraltone/awesome-stock-resources` | https://github.com/neutraltone/awesome-stock-resources | 按版权严格分类的免费商用摄影、视频、插画、矢量、纹理、音效源 | CC0 1.0 |

---

## 二、设计系统 Tokens、配色与字体

| 仓库 | 地址 | 适用栈 | 核心资产 |
| :--- | :--- | :--- | :--- |
| `argyleink/open-props` | https://github.com/argyleink/open-props | 原生 CSS / Tailwind / 任意框架 | CSS 自定义属性：弹簧 `linear()` 缓动、多层阴影、流体字号、SVG 噪点滤镜、切角遮罩（已提炼至 `snippets/design-tokens.css`） |
| `radix-ui/colors` | https://github.com/radix-ui/colors | 原生 CSS / React / Tailwind | 科学校验的 12 级明暗自适应无障碍色阶（含广色域 `display-p3` 及透明通道） |
| `choucisan/awesome-designer-fonts` | https://github.com/choucisan/awesome-designer-fonts | 全平台 | 33 款资深设计师高频使用的精选字体（含 19 款可免费商用 OFL-1.1 字体、适用场景与平替对照） |

---

## 三、现代背景纹理与 SVG 图案

| 仓库 | 地址 | 适用栈 | 核心资产 |
| :--- | :--- | :--- | :--- |
| `ibelick/background-snippets` | https://github.com/ibelick/background-snippets | Tailwind / 纯 CSS | 22 款即拷即用的暗/亮色网格、点阵与径向聚光灯背景 |
| `iros/patternfills` | https://github.com/iros/patternfills | 纯 CSS / SVG | MIT 开源 SVG Data-URI 平铺底纹（交叉网格、斜纹、点阵、碳纤微纹理） |

---

## 四、现成 HTML / Tailwind 页面区块与模板

| 仓库 | 地址 | 适用栈 | 核心资产 |
| :--- | :--- | :--- | :--- |
| `markmead/hyperui` | https://github.com/markmead/hyperui | 纯 HTML + Tailwind（无框架依赖） | 21 类营销区块（Banner/Hero/Logo 墙/数据指标/产品卡/CTA/FAQ）+ 36 类应用界面区块，均含亮暗双色变体 |
| `themesberg/flowbite` | https://github.com/themesberg/flowbite | 纯 HTML + Tailwind + 轻量 JS | 依赖 `data-*` 属性驱动的弹窗、下拉、轮播与手风琴组件 |
| `uiverse-io/galaxy` | https://github.com/uiverse-io/galaxy | 纯 HTML + CSS / Tailwind | 大型开源微交互 UI 元素库（按钮、卡片、加载器、开关、输入框） |

---

## 五、高质感动效、3D 视差与创意交互

| 仓库 | 地址 | 适用栈 | 核心资产 |
| :--- | :--- | :--- | :--- |
| `ibelick/motion-primitives` | https://github.com/ibelick/motion-primitives | React + Tailwind + Motion | 33 个高定微交互原语：`Magnetic`、`Tilt`、`BorderTrail`、`Spotlight`、`ScrollProgress`、`TextShimmer`、`MorphingDialog` |
| `DavidHDev/react-bits` | https://github.com/DavidHDev/react-bits | React + Tailwind + GSAP / WebGL | 海量创意动效：`MagicBento`、`SpotlightCard`、`TiltedCard`、`SplitText`、`BlurText`、`CountUp`、`ShinyText` 及 `Aurora`/`DotGrid`/`Waves` 等着色器背景 |
| `nolly-studio/cult-ui` | https://github.com/nolly-studio/cult-ui | React + shadcn/ui | 硬件展示框、扭曲玻璃（Distorted Glass）、Dither 抖动图像、动态岛、边框光束 |
| `codse/animata` | https://github.com/codse/animata | React + Tailwind | 手工精制文字动效、卡片翻转与页面过渡组件 |
| `darkroomengineering/lenis` | https://github.com/darkroomengineering/lenis | 原生 JS / React / Vue | 行业标准的轻量平滑滚动引擎，完美兼容 `position: sticky` 与 GSAP `ScrollTrigger` |
| `nolimits4web/atropos` | https://github.com/nolimits4web/atropos | 原生 JS / Web Component / React | 零依赖触控友好 3D 视差悬停卡片库 |
| `shshaw/Splitting` | https://github.com/shshaw/Splitting | 原生 JS + CSS 变量 | 将标题自动拆分为字/词/行并注入 `--char-index` CSS 变量，零复杂度实现序列文字入场 |

---

## 六、统一矢量图标体系

| 仓库 | 地址 | 规模与特点 |
| :--- | :--- | :--- |
| `lucide-icons/lucide` | https://github.com/lucide-icons/lucide | 4,280+ 文件（SVG + JSON 元数据），24×24 统一 2px 描边规范，适合工业/B2B/SaaS 全站统一 |
| `tabler/tabler-icons` | https://github.com/tabler/tabler-icons | 数千枚 MIT 协议 24×24 矢量图标，支持自定义描边粗细 |
| `phosphor-icons/core` | https://github.com/phosphor-icons/core | 支持 Thin / Light / Regular / Bold / Fill / Duotone 六种字重，适合数据图表与技术示意 |
| `tailwindlabs/heroicons` | https://github.com/tailwindlabs/heroicons | Tailwind 官方 Outline / Solid / Mini 图标套件 |
| `simple-icons/simple-icons` | https://github.com/simple-icons/simple-icons | 品牌官方矢量 Logo（支付、社媒、云服务、技术栈徽标） |

---

## 七、企业级设计系统与无样式无障碍原语

| 仓库 | 地址 | 适用栈 | 核心资产 |
| :--- | :--- | :--- | :--- |
| `alexpate/awesome-design-systems` | https://github.com/alexpate/awesome-design-systems | 全平台参考 | 150+ 顶级企业设计系统总目（Shopify Polaris、IBM Carbon、GitHub Primer、Porsche、Siemens iX、Vercel Geist） |
| `shadcn-ui/ui` | https://github.com/shadcn-ui/ui | React + Tailwind | 开源可拷贝 UI 组件工程标准与注册表生态（Blocks / Themes / CLI） |
| `radix-ui/primitives` & `mui/base-ui` | https://github.com/mui/base-ui | React | 零样式高可访问性底层原语（Dialog/Combobox/Popover/Select 状态机与键盘焦点标准） |
| `saadeghi/daisyui` | https://github.com/saadeghi/daisyui | 纯 CSS / Tailwind | 语义化主题变量切换与轻量无 JS 样式插件体系 |
| `cosscom/ui` | https://github.com/cosscom/ui | React + Base UI + Tailwind | Origin UI / Coss UI：工程极净的 Autocomplete、Composer、OTP、PreviewCard 与 Chat 流式组件 |

---

## 八、现代 React 动效生态（AI 时代交互组件）

| 仓库 | 地址 | 适用栈 | 核心资产 |
| :--- | :--- | :--- | :--- |
| `magicuidesign/magicui` | https://github.com/magicuidesign/magicui | React + Tailwind + Motion | 60+ 营销页动效原语：`marquee`、`border-beam`、`animated-beam`、`dither`、`blur-fade`、`orbiting-circles`、`globe` |
| `educlopez/smoothui` | https://github.com/educlopez/smoothui | React + Motion + Tailwind | AI 对话流组件（`ai-reasoning`、`ai-tool-call`、`ai-diff`）+ `svg-clip-mask`、`svg-draw-on-scroll`、`card-swipe-deck` |
| `kokonut-labs/kokonutui` | https://github.com/kokonut-labs/kokonutui | React + Tailwind + Motion | `liquid-glass-card`、`halftone-background`、`flow-field`、`caustics-background`、`detent-dial`、`split-flap-text` |
| `motiondivision/motion` | https://github.com/motiondivision/motion | React / 原生 JS / Vue | 声明式弹簧物理动画引擎，兼容原版 `motion`（3KB 原生 `animate`）与 React `<motion>` |

---

## 九、SVG 滤镜、WebGL 着色器与 Scrollytelling 创意编码

| 仓库 | 地址 | 适用栈 | 核心资产 |
| :--- | :--- | :--- | :--- |
| `codrops/OnScrollSVGFilterText` | https://github.com/codrops/OnScrollSVGFilterText | 原生 HTML / SVG / GSAP | 7 组 `feGaussianBlur` + `feColorMatrix` + `feTurbulence` + `feDisplacementMap` 随滚粘连字体特效 |
| `codrops/SVGImageHover` | https://github.com/codrops/SVGImageHover | 原生 HTML / SVG | 基于鼠标准距与速度驱动 `feDisplacementMap scale` 的液体画像悬停畸变 |
| `codrops/TextClipScroll` | https://github.com/codrops/TextClipScroll | 原生 HTML / SVG / Lenis | SVG `<clipPath>` 巨型文字与图片/视频视差滚动同步裁剪 |
| `lusionltd/WebGL-Scroll-Sync` | https://github.com/lusionltd/WebGL-Scroll-Sync | 原生 Three.js / GLSL | 顶流创意工作室 Lusion 开源的 DOM 图片位置与 WebGL 网格无缝像素同步与滚动速度色散算法 |
| `basementstudio/scrollytelling` | https://github.com/basementstudio/scrollytelling | React + GSAP | `<Root><Pin><Parallax><Animation>` 声明式长篇滚动叙事与可视化时间轴调试器 |
| `sjfricke/awesome-webgl` | https://github.com/sjfricke/awesome-webgl | WebGL2 / GLSL | 精选 `OGL.js`、`TWGL`、`Three.js`、`Shadertoy` 与 WebGL2 优化实践大全 |
| `terkelg/awesome-creative-coding` | https://github.com/terkelg/awesome-creative-coding | GLSL / Canvas / WebGL | 《The Book of Shaders》、`Lygia` 着色器库、`Theatre.js`、噪声算法与生成艺术大全 |
| `willianjusten/awesome-svg` | https://github.com/willianjusten/awesome-svg | SVG / CSS / SMIL | 完整 SVG 滤镜、遮罩、SMIL 与矢量动画专题知识索引 |
| `GoogleChromeLabs/view-transitions-toolkit` | https://github.com/GoogleChromeLabs/view-transitions-toolkit | 原生 CSS / JS | 原生多页（MPA）与单页（SPA）共享元素跨视图过渡工具包 |

---

## 十、生成式矢量图形、纯样式几何底纹与高视觉交互积木

| 仓库 | 地址 | 适用栈 | 核心资产 |
| :--- | :--- | :--- | :--- |
| `bansal/pattern.css` | https://github.com/bansal/pattern.css | 纯 CSS | 棋盘格、交叉点阵、锯齿波纹、斜切三角、斜纹与文字图案镂空（已集成至 `snippets/backgrounds.css`） |
| `rough-stuff/rough-notation` & `rough` | https://github.com/rough-stuff/rough-notation | 原生 JS / SVG | 手绘钢笔下划线、红圈重点标示与草图风格图形 |
| `boringdesigners/boring-avatars` | https://github.com/boringdesigners/boring-avatars | SVG / 原生提取 | 基于名字种子确定性生成包豪斯几何构成与流体大理石纹理 SVG（已提炼为原生版至 `snippets/creative-blocks.js`） |
| `lukePeavey/SplitType` & `mattboldt/typed.js` | https://github.com/lukePeavey/SplitType | 原生 JS | 字符波浪拆分入场、打字机解码与随机字符加密解码动效 |
| `tsparticles/tsparticles` | https://github.com/tsparticles/tsparticles | 原生 Canvas / React | 鼠标排斥交互式粒子连线网络与动态粒子背景 |
| `21st-dev` / `aceternity-ui` / `eldoraui` | https://github.com/21st-dev | React + Tailwind + Motion | 高视觉辨识度落地页积木、设备外框与前后对比滑块范式 |
