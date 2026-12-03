---
name: image-to-video
description: "Generate AI videos from local images (single image, first+last frame interpolation, or batch folder processing) directly inside Antigravity using Google Gemini Veo models (Veo 3.1 / Veo 3.1 Fast). Use whenever the user asks to turn images into AI videos, animate a photo, batch-generate videos from a folder of images, or mentions '图生视频', '图片生视频', '图片转AI视频', '让图片动起来', or 'Veo'."
---

# Image-to-AI-Video Skill（Antigravity 平台原生图生视频工作流）

使用本 Skill 在 Antigravity 对话中直接把本地单张图片、首尾帧图片或整个图片文件夹转为 AI 视频（`.mp4`），底层调用 Google Gemini **Veo** API（支持 `veo-3.1-generate-preview` 与 `veo-3.1-fast-generate-preview`）。

核心脚本：[scripts/img2vid.py](./scripts/img2vid.py)
运镜与提示词预设：[references/presets.md](./references/presets.md)

## 执行流程

### 1. 检查运行环境与 API Key

先运行自检命令确认本地环境与密钥状态：

```bash
python3 ~/.agents/skills/image-to-video/scripts/img2vid.py --check
```

- 如果输出显示 `API Key: 未配置`：
  - 提示用户提供或自行在终端配置 Gemini API Key（支持以下任一方式）：
    1. 在终端执行一次性保存（本地 600 权限）：
       `python3 ~/.agents/skills/image-to-video/scripts/img2vid.py --set-key "你的_GEMINI_API_KEY"`
    2. 或设置环境变量：`export GEMINI_API_KEY="你的_GEMINI_API_KEY"`
  - 如果用户还未开通 Key，告知前往 Google AI Studio 获取。

### 2. 理解图片与润色提示词

- 如果用户提供了本地图片路径，必要时先用 `read_file` 查看图片内容，以便写出更贴合画面细节的运动/运镜描述。
- 参考 [references/presets.md](./references/presets.md) 将用户的简短需求扩写为自然、稳定的视频提示词（或直接搭配 `--preset`）。
- 若用户未指定模型、比例、时长：
  - 默认模型：`veo-3.1-generate-preview`（批量或需要更快更省成本时推荐加 `--fast` 使用 `veo-3.1-fast-generate-preview`）
  - 默认画幅：`--aspect-ratio auto`（按原图横竖自动匹配 `16:9` 或 `9:16`）
  - 默认时长：`--duration 8`（可选 `4` / `5` / `6` / `8`）
  - 默认分辨率：`--resolution 720p`（可选 `1080p`）

### 3. 批量任务前先做预检（建议）

对于批量文件夹任务，先跑一次 `--dry-run` 确认发现的图片数量、尺寸、画幅和输出路径，避免误消耗额度：

```bash
python3 ~/.agents/skills/image-to-video/scripts/img2vid.py \
  --folder "/path/to/images" \
  --preset product-showcase \
  --fast \
  --dry-run
```

### 4. 执行视频生成

- **单图生视频**（默认输出到原图同目录 `<原名>.mp4`）：
  ```bash
  python3 ~/.agents/skills/image-to-video/scripts/img2vid.py \
    --image "/path/to/photo.jpg" \
    --prompt "Smooth slow dolly-in, gentle breeze moving leaves, cinematic warm light" \
    --preset cinematic
  ```

- **首尾帧插值生视频**（从首帧平滑过渡到尾帧）：
  ```bash
  python3 ~/.agents/skills/image-to-video/scripts/img2vid.py \
    --image "/path/to/start.jpg" \
    --last-frame "/path/to/end.jpg" \
    --prompt "Seamless cinematic camera transition between start and end frame" \
    --output "/path/to/transition.mp4"
  ```

- **批量文件夹生视频**（保留子目录结构，自动生成 UTF-8 CSV 报告）：
  ```bash
  python3 ~/.agents/skills/image-to-video/scripts/img2vid.py \
    --folder "/path/to/photos" \
    --prompt "Commercial showcase motion" \
    --preset product-showcase \
    --fast \
    --output-dir "/path/to/output_videos"
  ```
  > 若用户希望视频直接保存在原图同目录，改用 `--output-to-source`；默认跳过已生成的同名 `.mp4`（支持断点续跑），如需覆盖加 `--overwrite`。

### 5. 结果验证与交付

- 确认生成的 `.mp4` 文件存在且体积大于 0。
- 在回复中给出可点击的 `file://` 视频链接（以及批量 CSV 报告链接）。
- 如用户需要立即播放预览，可执行 `open "<video.mp4>"` 在 macOS QuickTime 中打开。
