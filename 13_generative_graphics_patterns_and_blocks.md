# 13 · 生成式矢量图形、几何底纹与高表现力界面积木 (`Generative Graphics & UI Blocks`)

为了彻底摆脱“全是素色方框和纯文字卡片”的单调网页感，本指南整理自 [`bansal/pattern.css`](https://github.com/bansal/pattern.css)、[`rough-stuff/rough-notation`](https://github.com/rough-stuff/rough-notation)、[`rough-stuff/rough`](https://github.com/rough-stuff/rough)、[`boringdesigners/boring-avatars`](https://github.com/boringdesigners/boring-avatars)、[`lukePeavey/SplitType`](https://github.com/lukePeavey/SplitType)、[`mattboldt/typed.js`](https://github.com/mattboldt/typed.js)、[`tsparticles/tsparticles`](https://github.com/tsparticles/tsparticles) 与 [`21st-dev`](https://github.com/21st-dev) / `Aceternity` / `Eldora UI` / `Tailark` 等高视觉辨识度仓库，并提炼为零依赖的 [`./snippets/ui-components.css`](./snippets/ui-components.css) 与 [`./snippets/creative-blocks.js`](./snippets/creative-blocks.js)。

---

## 一、程序化生成矢量插画与定制几何图块 (`renderBauhausArtSVG` / `renderMarbleArtSVG`)

当页面缺少定制摄影大图时，**绝不要留白框或丑陋占位符**！通过确定性种子哈希直接用矢量图形实时生成艺术封面与几何头像（源自 `boringdesigners/boring-avatars` 算法）：
- `renderBauhausArtSVG(seed, palette, size, square)`：包豪斯风格几何构成（叠加圆、切角矩形、跨轴标线），极适合工业站、设计作品集卡片封面与团队成员头像。
- `renderMarbleArtSVG(seed, palette, size, square)`：高高斯模糊叠加多边形形成的有机流体大理石纹理，适合品牌专题页和 SaaS 能力图标底座。

---

## 二、纯样式高密度几何底纹墙 (`snippets/backgrounds.css`)

整合 `ibelick/background-snippets`、`iros/patternfills` 与 `bansal/pattern.css`，现提供 12+ 种即插即用底纹类名，改变父容器的文字颜色 `color` 即可无缝切换图案线条色：
- **现代科技网格与聚光**：`.bg-grid-light`、`.bg-grid-light-fade`、`.bg-grid-dark`、`.bg-grid-dark-spotlight`、`.bg-dark-amber-aura`、`.bg-dark-blue-aura`
- **密排点阵**：`.bg-dots-light`、`.bg-dots-dark`、`.pattern-cross-dots-md`
- **包豪斯/工业几何度量纹理**：`.pattern-crosshatch`（交叉网格）、`.pattern-diagonal-stripe`（斜条纹）、`.pattern-checks-md`（棋盘格）、`.pattern-zigzag-md`（锯齿波纹）、`.pattern-triangles-md`（三角斜切）、`.pattern-diagonal-lines-md`、`fx-text-pattern`（文字纹理镂空填色）

---

## 三、物理交互积木组件 (`ui-components.css` + `creative-blocks.js`)

| 组件积木 | 样式类 / 调用函数 | 视觉效果与适用场景 |
| :--- | :--- | :--- |
| **硬件浏览器样机窗框** | `.ui-browser-frame` + `.ui-browser-bar` | 展示软件仪表盘、后台界面或产品核心截图的精装窗口外框 |
| **前后对比拖拽滑块** | `.ui-compare` + `initCompareSlider()` | 拖动对比条左右切换对比“改造前 vs 改造后”效果，交互趣味性强 |
| **手绘感重点标记动画** | `[data-rough="circle \| underline \| box"]` + `initHandDrawnHighlight()` | 源自 `rough-notation`：在标题关键词周围自动绘制手绘感红圈、波浪下划线或标记框 |
| **逐字波浪拆解入场** | `[data-split-wave]` + `initSplitWave()` | 源自 `SplitType`：将标题拆为字符级节点并按 `--char-i` 延迟三维旋转向上揭示 |
| **矩阵乱码解码动效** | `[data-scramble]` + `initScrambleText()` | 悬停或点击触发军工/极客级随机符号解码过渡 |
| **流体数字滚动计数** | `[data-count-to="99.8"]` + `initCountUp()` | 借鉴 `number-flow` 四次方缓出曲线，滚动进入视口时从 0 精准滚动至指标峰值 |
| **立体叠层卡片组** | `.ui-card-stack` > `.stack-layer` | 三张叠放卡片，悬停时扇形展开展示客户证言、工艺步骤或产品特性 |
| **交互粒子星云连线** | `initParticleConstellation('#canvas')` | 2D 画布粒子流场（支持鼠标轻微排斥与近距连线，内置视口休眠与减弱动态保护） |
| **工业十字准星角标框** | `.ui-crosshair-box` | 在四角自动生成 `+` 对位准星标记，强化工程图纸感 |
| **分段胶囊控制器** | `.ui-segmented` | 类似 Apple / Origin UI 的月付/年付或视图模式切换胶囊 |

---

## 四、8 套高辨识度流派皮肤扩展

[`./snippets/modern-css-fx.css`](./snippets/modern-css-fx.css) 已由原来的 4 套流派扩展至 **8 套高跨越风格预设**，只需给 `<html>` 或 `<section>` 添加对应 `data-archetype` 属性即可瞬间换骨：
1. `swiss-print`：瑞士工业印刷（纸白 + 信号红 + 0px 暴露黑框）
2. `dark-studio`：暖黑工程豪华（暖黑 + 克制紫 + 细描边）
3. `warm-editorial`：温润社论出版（暖米纸 + 赭石 + 衬线书卷气）
4. `crt-telemetry`：战术遥测终端（纯黑 + 信号绿 + 扫描线）
5. `forest-atelier`：深森林有机奢华（深松墨绿 + 哑光香槟金 + 象牙白）
6. `bauhaus-poster`：包豪斯原色撞击（原浆奶油 + 钴蓝 + 强对比粗框）
7. `ocean-glass`：深海极光架构（午夜深海蓝 + 冰川青玻璃边框）
8. `chrome-y2k`：液态铬银未来（冷工业银 + 靛蓝 + 饱和高圆角）
