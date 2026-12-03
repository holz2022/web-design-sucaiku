# 图生视频运镜与提示词预设参考

当用户给出简短中文指令（如“让这张图慢慢动起来”、“做个商品展示视频”、“拉远镜头”）时，可以结合画面内容，将提示词润色为清晰、具体的英文运动描述（Veo 3.1 对英文电影运镜术语理解最稳定，同时也支持中文）。

## 内置 CLI 预设（`--preset`）

| 预设名 | 适用场景 | 镜头与运动效果 |
| --- | --- | --- |
| `slow-dolly-in` | 人物特写、风景主角、静物 | 镜头平稳缓慢推进，浅景深与细腻光影流动，保持主体稳定不变形 |
| `pull-back` | 宏大场景、建筑、氛围开场 | 镜头缓慢后拉，逐渐展现周围环境与空间纵深 |
| `orbit` | 3D 感产品、手办、汽车、雕塑 | 围绕主体平滑小角度环绕，呈现立体质感与高光流转 |
| `product-showcase` | 电商主图、包装、美妆/数码产品 | 商业级静物微推 + 轮廓扫光，强调不扭曲商品外观与文字 |
| `ambient-life` | 风景照、人像氛围图、壁纸动图 | 机位基本固定，让微风、发丝、水面、云层与光线自然微动 |
| `cinematic` | 通用电影感短视频 | 柔和电影滑轨运镜 + 空间视差 + 自然物理动态 |

## 常用提示词编写公式

`[主体动作] + [镜头运动] + [光影与环境动态] + [画质与稳定性约束]`

示例：
- 电商护肤品瓶身：`Close-up commercial shot, soft golden rim light slowly sweeps across the glass bottle, gentle condensation droplets glistening, ultra-smooth slow dolly-in, preserve exact label text and bottle geometry.`
- 人像照片：`The subject subtly blinks and smiles naturally while a gentle breeze softly moves their hair and clothing, warm late-afternoon sunlight flickering softly, steady handheld cinematic look.`
- 首尾帧过渡（`--image start.jpg --last-frame end.jpg`）：`Seamless smooth cinematic transition from the opening scene to the closing frame, natural motion physics, continuous lighting progression.`
