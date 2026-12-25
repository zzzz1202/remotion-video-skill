#!/usr/bin/env python3
"""
虚拟提问者一键配音与声学空间分层工具
默认使用 Fish Audio 免费模型 (s3-pro-free)，从环境变量 FISH_API_KEY 读取密钥。
自动支持 FFmpeg「画外音/现场麦」轻度 EQ + 空间分层，直接输出可直接接入 Remotion 的 MP3。
"""
import argparse
import json
import os
import subprocess
import sys
import urllib.request
import urllib.error

PRESETS = {
    "podcast_female": {
        "name": "真人播客女（主力搭档）",
        "ref": "923cea58c01545a497d4936a36c00214",
    },
    "warm_parent": {
        "name": "温柔动听女声（家长/成长共情）",
        "ref": "faccba1a8ac54016bcfc02761285e67f",
    },
    "sharp_male": {
        "name": "青年男声（犀利追问/破立对比）",
        "ref": "54bb123f256947d08eb184541793926d",
    },
    "wukong": {
        "name": "孙悟空（趣味彩蛋）",
        "ref": "8d96d5525334476aa67677fb43059dc5",
    },
    "daiyu": {
        "name": "林黛玉（古典彩蛋）",
        "ref": "124d1a68316e4cb8a048bbe054ab3138",
    },
}


def get_fish_key() -> str:
    key = os.environ.get("FISH_API_KEY", "").strip()
    if not key and sys.platform == "win32":
        try:
            key = subprocess.check_output(
                ["powershell", "-NoProfile", "-Command",
                 "[Environment]::GetEnvironmentVariable('FISH_API_KEY', 'User')"],
                text=True,
            ).strip()
        except Exception:
            key = ""
    return key


def generate_fish(text: str, ref_id: str, out_raw: str, model: str = "s3-pro-free"):
    key = get_fish_key()
    if not key:
        raise RuntimeError("未找到环境变量 FISH_API_KEY，请先配置后再运行。")
    payload = json.dumps({
        "text": text,
        "reference_id": ref_id,
        "format": "mp3",
    }).encode("utf-8")
    req = urllib.request.Request(
        "https://api.fish.audio/v1/tts",
        data=payload,
        headers={
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/json",
            "model": model,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
    with open(out_raw, "wb") as f:
        f.write(data)


def apply_voiceover_fx(in_path: str, out_path: str):
    # 轻度「画外音/现场麦」声学分层：削去极低/极高频 + 极轻空间感 + 音量压低 3dB 避让主讲人
    af = "highpass=f=220,lowpass=f=4800,aecho=0.8:0.88:18:0.12,volume=-3dB"
    subprocess.run(
        ["ffmpeg", "-y", "-i", in_path, "-af", af, "-c:a", "libmp3lame", "-b:a", "128k", out_path],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def probe_duration(path: str) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", path],
        text=True,
    ).strip()
    return float(out)


def main():
    parser = argparse.ArgumentParser(description="生成虚拟提问者配音（Fish Audio 免费 s3-pro-free）")
    parser.add_argument("text", help="提问文本（建议 15~35 字，可用 [break] 加停顿）")
    parser.add_argument("-o", "--out", required=True, help="输出 MP3 路径")
    parser.add_argument("--role", default="podcast_female", choices=list(PRESETS.keys()), help="预设角色")
    parser.add_argument("--ref", default="", help="自定义 Fish Audio 社区 reference_id（覆盖 --role）")
    parser.add_argument("--model", default="s3-pro-free", help="默认免费模型 s3-pro-free")
    parser.add_argument("--raw", action="store_true", help="跳过画外音声学滤镜，保留原始干声")
    args = parser.parse_args()

    ref_id = args.ref.strip() or PRESETS[args.role]["ref"]
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)

    if args.raw:
        generate_fish(args.text, ref_id, args.out, args.model)
    else:
        tmp_raw = args.out + ".raw.mp3"
        generate_fish(args.text, ref_id, tmp_raw, args.model)
        try:
            apply_voiceover_fx(tmp_raw, args.out)
        finally:
            if os.path.exists(tmp_raw):
                os.remove(tmp_raw)

    dur = probe_duration(args.out)
    print(f"OK | Out={args.out} | Role={args.role} | Model={args.model} | Duration={dur:.2f}s | FX={'OFF' if args.raw else 'ON'}")


if __name__ == "__main__":
    main()
