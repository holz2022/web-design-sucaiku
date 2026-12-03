#!/usr/bin/env python3
"""
Image-to-AI-Video CLI for Antigravity Skill (Powered by Google Gemini Veo API).

Supports:
  - Single image to video (--image)
  - First + last frame interpolation (--image + --last-frame)
  - Batch folder image to video (--folder)
  - Built-in cinematic / product camera presets (--preset)
  - Automatic HEIC/BMP/TIFF conversion & aspect ratio detection
  - Dry-run validation (--dry-run) and environment check (--check)
  - Local API key storage (--set-key) with 0600 permissions
"""

import argparse
import base64
import csv
import datetime
import io
import json
import os
import stat
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

API_BASE = "https://generativelanguage.googleapis.com/v1beta"
DEFAULT_MODEL = "veo-3.1-generate-preview"
FAST_MODEL = "veo-3.1-fast-generate-preview"

CONFIG_PATH = Path(__file__).resolve().parent.parent / "config.json"

SUPPORTED_EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp", ".bmp", ".heic", ".heif", ".tif", ".tiff"
}

NATIVE_MIME = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
}

PRESETS: Dict[str, str] = {
    "slow-dolly-in": (
        "Smooth, steady slow dolly-in camera movement toward the main subject, "
        "subtle natural light shifts, shallow depth of field, cinematic 24fps film look, "
        "preserve original subject details and composition."
    ),
    "pull-back": (
        "Gentle cinematic camera pull-back gradually revealing more of the surrounding scene, "
        "smooth stabilization, natural atmosphere and lighting continuity."
    ),
    "orbit": (
        "Smooth slow orbital camera arc around the central subject, maintaining sharp focus, "
        "soft specular highlights, studio-grade motion stability."
    ),
    "product-showcase": (
        "Clean commercial product video shot, slow subtle camera push-in with gentle rim light sweep "
        "across surfaces, crisp textures, premium studio aesthetic, no distortion of product shape or text."
    ),
    "ambient-life": (
        "Subtle lifelike ambient motion while keeping the camera nearly static: gentle breeze moving "
        "hair, foliage, or fabric, softly drifting clouds and natural shimmering light."
    ),
    "cinematic": (
        "Cinematic slow camera glide with rich atmospheric lighting, gentle parallax depth, "
        "natural realistic physics and subtle ambient motion, filmic color fidelity."
    ),
}


def load_saved_config() -> Dict[str, Any]:
    if not CONFIG_PATH.exists():
        return {}
    try:
        return json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    except Exception:
        return {}


def save_api_key(api_key: str, base_url: Optional[str] = None) -> None:
    cfg = load_saved_config()
    cfg["api_key"] = api_key.strip()
    if base_url:
        cfg["api_base"] = base_url.rstrip("/")
    CONFIG_PATH.parent.mkdir(parents=True, exist_ok=True)
    CONFIG_PATH.write_text(json.dumps(cfg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    os.chmod(CONFIG_PATH, stat.S_IRUSR | stat.S_IWUSR)
    print(f"API Key saved to {CONFIG_PATH} (permissions: 600).")


def resolve_api_key(cli_key: Optional[str]) -> Optional[str]:
    if cli_key and cli_key.strip():
        return cli_key.strip()
    for env_name in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        val = os.environ.get(env_name, "").strip()
        if val:
            return val
    cfg = load_saved_config()
    saved = str(cfg.get("api_key", "")).strip()
    return saved or None


def resolve_api_base(cli_base: Optional[str]) -> str:
    if cli_base and cli_base.strip():
        return cli_base.strip().rstrip("/")
    env_base = os.environ.get("GEMINI_API_BASE", "").strip()
    if env_base:
        return env_base.rstrip("/")
    cfg = load_saved_config()
    saved = str(cfg.get("api_base", "")).strip()
    return saved.rstrip("/") if saved else API_BASE


def read_image_as_payload(image_path: Path) -> Tuple[Dict[str, str], Tuple[int, int]]:
    """
    Loads an image file, converts unsupported formats (HEIC/BMP/TIFF) or oversized images
    to JPEG/PNG, and returns ({"bytesBase64Encoded": ..., "mimeType": ...}, (width, height)).
    """
    ext = image_path.suffix.lower()
    width, height = 0, 0
    raw_bytes: Optional[bytes] = None
    mime_type: str = NATIVE_MIME.get(ext, "image/jpeg")

    try:
        from PIL import Image, ImageOps  # type: ignore

        with Image.open(image_path) as im:
            im = ImageOps.exif_transpose(im)
            width, height = im.size
            needs_convert = ext not in {".jpg", ".jpeg", ".png"} or image_path.stat().st_size > 15 * 1024 * 1024
            if not needs_convert:
                raw_bytes = image_path.read_bytes()
                mime_type = "image/png" if ext == ".png" else "image/jpeg"
            else:
                # Cap longest edge at 2048px to keep upload crisp & fast
                max_edge = 2048
                if max(width, height) > max_edge:
                    im.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)
                    width, height = im.size
                buf = io.BytesIO()
                if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
                    im.convert("RGBA").save(buf, format="PNG", optimize=True)
                    mime_type = "image/png"
                else:
                    im.convert("RGB").save(buf, format="JPEG", quality=92)
                    mime_type = "image/jpeg"
                raw_bytes = buf.getvalue()
    except Exception:
        # Fallback for HEIC/HEIF on macOS via built-in `sips` if Pillow lacks HEIF plugin
        if ext in {".heic", ".heif", ".bmp", ".tif", ".tiff"} and sys.platform == "darwin":
            with tempfile.NamedTemporaryFile(suffix=".jpg", delete=False) as tmp:
                tmp_path = Path(tmp.name)
            try:
                subprocess.run(
                    ["/usr/bin/sips", "-s", "format", "jpeg", "-s", "formatOptions", "92", str(image_path), "--out", str(tmp_path)],
                    check=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
                raw_bytes = tmp_path.read_bytes()
                mime_type = "image/jpeg"
                # Query dimensions via sips
                out = subprocess.check_output(
                    ["/usr/bin/sips", "-g", "pixelWidth", "-g", "pixelHeight", str(tmp_path)],
                    text=True,
                )
                for line in out.splitlines():
                    if "pixelWidth:" in line:
                        width = int(line.split(":")[-1].strip())
                    elif "pixelHeight:" in line:
                        height = int(line.split(":")[-1].strip())
            finally:
                tmp_path.unlink(missing_ok=True)
        else:
            raw_bytes = image_path.read_bytes()
            mime_type = NATIVE_MIME.get(ext, "image/jpeg")

    assert raw_bytes is not None
    b64 = base64.b64encode(raw_bytes).decode("ascii")
    return {"bytesBase64Encoded": b64, "mimeType": mime_type}, (width, height)


def detect_aspect_ratio(dims: Tuple[int, int], requested: str) -> str:
    if requested != "auto":
        return requested
    w, h = dims
    if w > 0 and h > 0 and h > w:
        return "9:16"
    return "16:9"


def compose_prompt(user_prompt: str, preset: Optional[str]) -> str:
    parts = []
    if user_prompt.strip():
        parts.append(user_prompt.strip())
    if preset:
        preset_text = PRESETS.get(preset)
        if preset_text:
            parts.append(preset_text)
    if not parts:
        return PRESETS["cinematic"]
    return " ".join(parts)


def http_json_request(
    url: str,
    api_key: str,
    method: str = "GET",
    payload: Optional[Dict[str, Any]] = None,
    timeout: int = 120,
) -> Dict[str, Any]:
    headers = {
        "x-goog-api-key": api_key,
        "Accept": "application/json",
    }
    data = None
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"

    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            body = resp.read().decode("utf-8")
            return json.loads(body) if body else {}
    except urllib.error.HTTPError as e:
        err_body = ""
        try:
            err_body = e.read().decode("utf-8", errors="replace")
        except Exception:
            pass
        hint = ""
        if e.code in (401, 403):
            hint = "（请检查 API Key 是否正确，以及该 Key 是否已开通 Veo 视频生成/计费权限）"
        elif e.code == 404:
            hint = "（模型名称在当前端点不存在，可尝试 --model veo-3.1-generate-preview 或 veo-3.1-fast-generate-preview）"
        elif e.code == 429:
            hint = "（触发限流或配额不足，请稍后重试）"
        raise RuntimeError(f"HTTP {e.code} {e.reason} {hint}\n{err_body[:600]}") from e
    except urllib.error.URLError as e:
        raise RuntimeError(f"网络请求失败：{e.reason}（如在国内网络环境，请确认代理已开启）") from e


def download_video_uri(uri: str, api_key: str, dest: Path) -> int:
    """Downloads generated video from Gemini Files URI (following redirects cleanly)."""
    # Attach key both via header and query fallback if needed by redirect target
    req = urllib.request.Request(uri, headers={"x-goog-api-key": api_key})
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_suffix(dest.suffix + ".part")
    try:
        with urllib.request.urlopen(req, timeout=300) as resp:
            with tmp.open("wb") as f:
                while True:
                    chunk = resp.read(1024 * 256)
                    if not chunk:
                        break
                    f.write(chunk)
        tmp.replace(dest)
        return dest.stat().st_size
    except urllib.error.HTTPError as e:
        tmp.unlink(missing_ok=True)
        # Retry with ?key=... if redirect stripped custom header
        sep = "&" if "?" in uri else "?"
        fallback_url = f"{uri}{sep}key={urllib.parse.quote(api_key)}"
        req2 = urllib.request.Request(fallback_url)
        with urllib.request.urlopen(req2, timeout=300) as resp:
            with tmp.open("wb") as f:
                while True:
                    chunk = resp.read(1024 * 256)
                    if not chunk:
                        break
                    f.write(chunk)
        tmp.replace(dest)
        return dest.stat().st_size
    except Exception:
        tmp.unlink(missing_ok=True)
        raise


def extract_video_from_operation(op: Dict[str, Any]) -> Tuple[Optional[str], Optional[bytes], Optional[str]]:
    """
    Returns (video_uri, inline_bytes, error_or_filter_reason).
    """
    if "error" in op and op["error"]:
        err = op["error"]
        return None, None, f"API 错误 ({err.get('code', '')}): {err.get('message', err)}"

    resp = op.get("response", {}) or {}
    gvr = resp.get("generateVideoResponse", {}) or {}

    # Check safety / RAI filters
    filtered_reasons = gvr.get("raiMediaFilteredReasons") or []
    if filtered_reasons and not gvr.get("generatedSamples"):
        return None, None, f"内容被安全策略过滤：{'; '.join(str(r) for r in filtered_reasons)}"

    samples = gvr.get("generatedSamples") or resp.get("videos") or []
    if not samples:
        return None, None, f"未返回生成视频数据：{json.dumps(resp, ensure_ascii=False)[:400]}"

    first = samples[0]
    video_obj = first.get("video", first) if isinstance(first, dict) else {}
    if isinstance(video_obj, dict):
        uri = video_obj.get("uri")
        if uri:
            return uri, None, None
        b64 = video_obj.get("bytesBase64Encoded")
        if b64:
            return None, base64.b64decode(b64), None

    return None, None, f"无法解析视频结果结构：{json.dumps(first, ensure_ascii=False)[:400]}"


def generate_single_video(
    image_path: Path,
    output_path: Path,
    prompt: str,
    model: str,
    api_key: Optional[str],
    api_base: str,
    aspect_ratio: str,
    resolution: str,
    duration: int,
    negative_prompt: Optional[str],
    last_frame_path: Optional[Path],
    poll_interval: int,
    timeout_seconds: int,
    dry_run: bool,
) -> Dict[str, Any]:
    started = time.time()
    image_obj, dims = read_image_as_payload(image_path)
    resolved_ar = detect_aspect_ratio(dims, aspect_ratio)

    instance: Dict[str, Any] = {
        "prompt": prompt,
        "image": image_obj,
    }
    if last_frame_path is not None:
        last_obj, _ = read_image_as_payload(last_frame_path)
        instance["lastFrame"] = last_obj

    parameters: Dict[str, Any] = {
        "aspectRatio": resolved_ar,
        "durationSeconds": duration,
        "sampleCount": 1,
    }
    if resolution:
        parameters["resolution"] = resolution
    if negative_prompt and negative_prompt.strip():
        parameters["negativePrompt"] = negative_prompt.strip()

    payload = {
        "instances": [instance],
        "parameters": parameters,
    }

    endpoint = f"{api_base}/models/{model}:predictLongRunning"

    if dry_run:
        img_kb = len(image_obj["bytesBase64Encoded"]) * 3 / 4 / 1024
        print(f"[DRY-RUN] 源文件: {image_path}")
        print(f"          尺寸: {dims[0]}x{dims[1]} | 编码后: {image_obj['mimeType']} ({img_kb:.1f} KB)")
        if last_frame_path:
            print(f"          尾帧图: {last_frame_path}")
        print(f"          目标文件: {output_path}")
        print(f"          模型: {model} | 比例: {resolved_ar} | 分辨率: {resolution} | 时长: {duration}s")
        print(f"          提示词: {prompt}")
        print(f"          端点: {endpoint}")
        return {
            "status": "预检通过",
            "source": str(image_path),
            "output": str(output_path),
            "model": model,
            "aspect_ratio": resolved_ar,
            "duration": duration,
            "bytes": 0,
            "elapsed": round(time.time() - started, 1),
            "note": "dry-run",
        }

    if not api_key:
        raise RuntimeError(
            "未检测到 GEMINI_API_KEY。请先设置环境变量 `export GEMINI_API_KEY=...` "
            "或运行 `--set-key <你的Key>` 保存密钥。"
        )

    print(f"==> 提交生成任务：{image_path.name} ({dims[0]}x{dims[1]} -> {resolved_ar}, {resolution}, {duration}s, {model})")
    op = http_json_request(endpoint, api_key=api_key, method="POST", payload=payload, timeout=180)
    op_name = op.get("name")
    if not op_name:
        raise RuntimeError(f"API 未返回 operation name：{json.dumps(op, ensure_ascii=False)[:400]}")

    poll_url = f"{api_base}/{op_name}"
    print(f"    任务已提交 ({op_name})，开始轮询生成进度……")

    poll_start = time.time()
    while True:
        elapsed = time.time() - poll_start
        if elapsed > timeout_seconds:
            raise RuntimeError(f"等待超时（>{timeout_seconds}s），任务名称：{op_name}")

        time.sleep(poll_interval)
        status_obj = http_json_request(poll_url, api_key=api_key, method="GET", timeout=60)
        if status_obj.get("done") is True:
            uri, inline_bytes, err = extract_video_from_operation(status_obj)
            if err:
                raise RuntimeError(err)

            if uri:
                print(f"    生成完成，正在下载视频 -> {output_path}")
                size_bytes = download_video_uri(uri, api_key=api_key, dest=output_path)
            elif inline_bytes:
                output_path.parent.mkdir(parents=True, exist_ok=True)
                output_path.write_bytes(inline_bytes)
                size_bytes = len(inline_bytes)
            else:
                raise RuntimeError("未获取到视频文件数据")

            total_elapsed = round(time.time() - started, 1)
            print(f"    ✓ 完成：{output_path} ({size_bytes / 1024 / 1024:.2f} MB，用时 {total_elapsed}s)")
            return {
                "status": "成功",
                "source": str(image_path),
                "output": str(output_path),
                "model": model,
                "aspect_ratio": resolved_ar,
                "duration": duration,
                "bytes": size_bytes,
                "elapsed": total_elapsed,
                "note": op_name,
            }
        else:
            print(f"    … 生成中（已等待 {int(time.time() - poll_start)}s）", flush=True)


def collect_folder_images(folder: Path, recursive: bool) -> List[Path]:
    files: List[Path] = []
    iterator = folder.rglob("*") if recursive else folder.glob("*")
    for p in iterator:
        if not p.is_file():
            continue
        if any(part.startswith(".") for part in p.relative_to(folder).parts):
            continue
        if p.suffix.lower() in SUPPORTED_EXTENSIONS:
            files.append(p)
    files.sort(key=lambda x: str(x.relative_to(folder)).lower())
    return files


def write_batch_report(rows: List[Dict[str, Any]], report_dir: Path) -> Path:
    ts = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
    report_path = report_dir / f"视频生成报告_{ts}.csv"
    report_dir.mkdir(parents=True, exist_ok=True)
    with report_path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["状态", "源图片", "输出视频", "模型", "比例", "时长(秒)", "体积(B)", "耗时(秒)", "说明"])
        for r in rows:
            writer.writerow([
                r["status"], r["source"], r["output"], r["model"],
                r["aspect_ratio"], r["duration"], r["bytes"], r["elapsed"], r["note"]
            ])
    return report_path


def run_check(args: argparse.Namespace) -> int:
    key = resolve_api_key(args.api_key)
    base = resolve_api_base(args.api_base)
    has_pil = False
    pil_ver = "未安装"
    try:
        import PIL  # type: ignore
        has_pil = True
        pil_ver = getattr(PIL, "__version__", "已安装")
    except Exception:
        pass
    has_sips = Path("/usr/bin/sips").exists()

    print("=== Image-to-Video 环境自检 ===")
    print(f"Python:     {sys.version.split()[0]}")
    print(f"Pillow:     {pil_ver} ({'可用' if has_pil else '将使用 sips/原生读取'})")
    print(f"macOS sips: {'可用' if has_sips else '不可用'}")
    print(f"API Base:   {base}")
    print(f"默认模型:   {DEFAULT_MODEL} / 快速模型: {FAST_MODEL}")
    if key:
        masked = key[:6] + "..." + key[-4:] if len(key) > 12 else "***"
        print(f"API Key:    已配置 ({masked})")
    else:
        print("API Key:    未配置（请运行 --set-key <YOUR_GEMINI_API_KEY> 或设置环境变量 GEMINI_API_KEY）")
    print(f"内置运镜预设: {', '.join(PRESETS.keys())}")
    return 0


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        description="图片生 AI 视频工具（基于 Google Gemini Veo API）"
    )
    p.add_argument("--check", action="store_true", help="检查本地环境与 API Key 配置状态")
    p.add_argument("--list-presets", action="store_true", help="列出所有内置运镜/风格预设")
    p.add_argument("--set-key", metavar="KEY", help="安全保存 Gemini API Key 到本地 Skill 配置（权限 600）")

    p.add_argument("--image", type=Path, help="单张源图片路径")
    p.add_argument("--last-frame", type=Path, help="可选：尾帧图片路径（首尾帧过渡生视频，Veo 3.1 支持）")
    p.add_argument("--folder", type=Path, help="批量处理：源图片文件夹路径")
    p.add_argument("--no-recursive", action="store_true", help="批量模式不递归子目录")

    p.add_argument("--prompt", default="", help="视频动作/运镜/氛围描述提示词（建议英文，中文亦可）")
    p.add_argument("--preset", choices=sorted(PRESETS.keys()), help="附加内置运镜/风格预设")
    p.add_argument("--negative-prompt", help="不希望出现的画面元素")

    p.add_argument("--model", default=DEFAULT_MODEL, help=f"Veo 模型名称（默认：{DEFAULT_MODEL}，快速：{FAST_MODEL}）")
    p.add_argument("--fast", action="store_true", help=f"快捷切换到快速模型（{FAST_MODEL}）")
    p.add_argument("--aspect-ratio", default="auto", choices=["auto", "16:9", "9:16"], help="输出画幅比例（默认 auto 按原图横竖自动判断）")
    p.add_argument("--resolution", default="720p", choices=["720p", "1080p"], help="视频分辨率（默认 720p）")
    p.add_argument("--duration", type=int, default=8, choices=[4, 5, 6, 8], help="视频时长秒数（默认 8）")

    p.add_argument("--output", type=Path, help="单图模式：输出 MP4 路径（默认在原图同目录生成 <原名>.mp4）")
    p.add_argument("--output-dir", type=Path, help="批量模式：输出目录路径")
    p.add_argument("--output-to-source", action="store_true", help="批量模式：直接输出到原图所在目录（<原名>.mp4）")
    p.add_argument("--overwrite", action="store_true", help="目标 MP4 已存在时允许覆盖（默认自动跳过已存在的视频）")

    p.add_argument("--api-key", help="临时指定 Gemini API Key")
    p.add_argument("--api-base", help="自定义 API Base URL（默认官方端点）")
    p.add_argument("--poll-interval", type=int, default=10, help="轮询间隔秒数（默认 10）")
    p.add_argument("--timeout", type=int, default=600, help="单条视频生成超时秒数（默认 600）")
    p.add_argument("--dry-run", action="store_true", help="仅预检图片编码与请求参数，不实际调用 API")
    return p


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()

    if args.list_presets:
        for k, v in PRESETS.items():
            print(f"- {k}:\n    {v}")
        return 0

    if args.set_key:
        save_api_key(args.set_key, args.api_base)
        return 0

    if args.check:
        return run_check(args)

    if not args.image and not args.folder:
        parser.print_help()
        return 1

    model = FAST_MODEL if args.fast else args.model
    api_key = resolve_api_key(args.api_key)
    api_base = resolve_api_base(args.api_base)
    full_prompt = compose_prompt(args.prompt, args.preset)

    if args.image:
        img = args.image.expanduser().resolve()
        if not img.is_file():
            print(f"错误：找不到图片文件：{img}", file=sys.stderr)
            return 1
        last_frame = args.last_frame.expanduser().resolve() if args.last_frame else None
        if last_frame and not last_frame.is_file():
            print(f"错误：找不到尾帧图片：{last_frame}", file=sys.stderr)
            return 1

        out_path = args.output.expanduser().resolve() if args.output else img.with_suffix(".mp4")
        if out_path.exists() and not args.overwrite and not args.dry_run:
            # Avoid silently clobbering existing video
            stem = out_path.stem
            ts = datetime.datetime.now().strftime("%H%M%S")
            out_path = out_path.with_name(f"{stem}_{ts}.mp4")

        try:
            generate_single_video(
                image_path=img,
                output_path=out_path,
                prompt=full_prompt,
                model=model,
                api_key=api_key,
                api_base=api_base,
                aspect_ratio=args.aspect_ratio,
                resolution=args.resolution,
                duration=args.duration,
                negative_prompt=args.negative_prompt,
                last_frame_path=last_frame,
                poll_interval=args.poll_interval,
                timeout_seconds=args.timeout,
                dry_run=args.dry_run,
            )
            return 0
        except Exception as e:
            print(f"生成失败：{e}", file=sys.stderr)
            return 1

    # Batch folder mode
    folder = args.folder.expanduser().resolve()
    if not folder.is_dir():
        print(f"错误：找不到文件夹：{folder}", file=sys.stderr)
        return 1

    images = collect_folder_images(folder, recursive=not args.no_recursive)
    if not images:
        print(f"文件夹中未找到支持的图片：{folder}")
        return 1

    if args.output_to_source:
        report_dir = folder
    elif args.output_dir:
        report_dir = args.output_dir.expanduser().resolve()
    else:
        report_dir = folder.parent / f"{folder.name}_videos"

    print(f"共发现 {len(images)} 张图片，准备批量生成视频……")
    rows: List[Dict[str, Any]] = []
    failed = 0

    for idx, img in enumerate(images, start=1):
        rel = img.relative_to(folder)
        if args.output_to_source:
            out_path = img.with_suffix(".mp4")
        else:
            out_path = (report_dir / rel).with_suffix(".mp4")

        print(f"\n[{idx}/{len(images)}] {rel}")
        if out_path.exists() and not args.overwrite and not args.dry_run:
            print(f"    跳过（目标视频已存在）：{out_path}")
            rows.append({
                "status": "跳过",
                "source": str(rel),
                "output": str(out_path),
                "model": model,
                "aspect_ratio": args.aspect_ratio,
                "duration": args.duration,
                "bytes": out_path.stat().st_size,
                "elapsed": 0,
                "note": "目标文件已存在",
            })
            continue

        try:
            row = generate_single_video(
                image_path=img,
                output_path=out_path,
                prompt=full_prompt,
                model=model,
                api_key=api_key,
                api_base=api_base,
                aspect_ratio=args.aspect_ratio,
                resolution=args.resolution,
                duration=args.duration,
                negative_prompt=args.negative_prompt,
                last_frame_path=None,
                poll_interval=args.poll_interval,
                timeout_seconds=args.timeout,
                dry_run=args.dry_run,
            )
            row["source"] = str(rel)
            rows.append(row)
        except Exception as e:
            failed += 1
            print(f"    ✗ 失败：{e}", file=sys.stderr)
            rows.append({
                "status": "失败",
                "source": str(rel),
                "output": "",
                "model": model,
                "aspect_ratio": args.aspect_ratio,
                "duration": args.duration,
                "bytes": 0,
                "elapsed": 0,
                "note": str(e),
            })

    if not args.dry_run:
        report_path = write_batch_report(rows, report_dir)
        print(f"\n批量任务结束：共 {len(images)} 张，失败 {failed} 张。CSV 报告：{report_path}")
    else:
        print(f"\n[DRY-RUN] 预检完成，共 {len(images)} 张图片就绪。")

    return 0 if failed == 0 else 2


if __name__ == "__main__":
    sys.exit(main())
