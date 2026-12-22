"""
Remotion B-roll 自动检索与下载工具（支持 Pexels & Pixabay）
用法示例：
  python scripts/fetch_broll.py "forest mist" --source pexels --type video --orientation portrait --limit 3 --download
  python scripts/fetch_broll.py "red lantern" --source pixabay --type photo --limit 3 --download
"""

import argparse
import json
import os
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

WORKSPACE_ROOT = Path(__file__).resolve().parent.parent
ENV_PATH = WORKSPACE_ROOT / ".env"
DEFAULT_OUT_DIR = WORKSPACE_ROOT / "public" / "broll"


def load_env(path: Path) -> dict[str, str]:
    env: dict[str, str] = {}
    if not path.exists():
        return env
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def http_get_json(url: str, headers: dict[str, str] | None = None) -> dict:
    req = urllib.request.Request(url, headers=headers or {"User-Agent": "RemotionBrollFetcher/1.0"})
    with urllib.request.urlopen(req, timeout=25) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_file(url: str, dst: Path) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "RemotionBrollFetcher/1.0"})
    with urllib.request.urlopen(req, timeout=60) as resp, open(dst, "wb") as f:
        while True:
            chunk = resp.read(65536)
            if not chunk:
                break
            f.write(chunk)


def search_pexels(api_key: str, query: str, media_type: str, orientation: str, limit: int) -> list[dict]:
    q = urllib.parse.quote(query)
    headers = {"Authorization": api_key, "User-Agent": "RemotionBrollFetcher/1.0"}
    results: list[dict] = []

    if media_type == "video":
        url = f"https://api.pexels.com/videos/search?query={q}&orientation={orientation}&per_page={limit}"
        data = http_get_json(url, headers=headers)
        for v in data.get("videos", []):
            files = [f for f in v.get("video_files", []) if f.get("file_type") == "video/mp4"]
            # 优先挑选 1080p 左右清晰度，避免 4K 体积过大拖慢渲染
            files.sort(key=lambda x: abs((x.get("width") or 0) - 1080))
            if not files:
                continue
            best = files[0]
            results.append({
                "source": "pexels",
                "type": "video",
                "id": v["id"],
                "width": best.get("width"),
                "height": best.get("height"),
                "duration": v.get("duration"),
                "url": best["link"],
                "ext": "mp4",
            })
    else:
        url = f"https://api.pexels.com/v1/search?query={q}&orientation={orientation}&per_page={limit}"
        data = http_get_json(url, headers=headers)
        for p in data.get("photos", []):
            results.append({
                "source": "pexels",
                "type": "photo",
                "id": p["id"],
                "width": p.get("width"),
                "height": p.get("height"),
                "url": p["src"].get("large2x") or p["src"].get("original"),
                "ext": "jpg",
            })
    return results


def search_pixabay(api_key: str, query: str, media_type: str, orientation: str, limit: int) -> list[dict]:
    q = urllib.parse.quote(query)
    pb_orient = "vertical" if orientation == "portrait" else "horizontal"
    results: list[dict] = []

    per_page = max(3, limit)
    if media_type == "video":
        url = f"https://pixabay.com/api/videos/?key={api_key}&q={q}&per_page={per_page}"
        data = http_get_json(url)
        for v in data.get("hits", [])[:limit]:
            videos = v.get("videos", {})
            best = videos.get("large") or videos.get("medium") or videos.get("small")
            if not best or not best.get("url"):
                continue
            results.append({
                "source": "pixabay",
                "type": "video",
                "id": v["id"],
                "width": best.get("width"),
                "height": best.get("height"),
                "duration": v.get("duration"),
                "url": best["url"],
                "ext": "mp4",
            })
    else:
        url = f"https://pixabay.com/api/?key={api_key}&q={q}&orientation={pb_orient}&image_type=photo&per_page={limit}"
        data = http_get_json(url)
        for p in data.get("hits", []):
            results.append({
                "source": "pixabay",
                "type": "photo",
                "id": p["id"],
                "width": p.get("imageWidth"),
                "height": p.get("imageHeight"),
                "url": p.get("largeImageURL"),
                "ext": "jpg",
            })
    return results


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch Pexels/Pixabay B-roll for Remotion")
    parser.add_argument("query", help="Search keywords (English recommended)")
    parser.add_argument("--source", choices=["pexels", "pixabay"], default="pexels")
    parser.add_argument("--type", choices=["video", "photo"], default="video")
    parser.add_argument("--orientation", choices=["portrait", "landscape"], default="portrait")
    parser.add_argument("--limit", type=int, default=3)
    parser.add_argument("--download", action="store_true", help="Download results into public/broll/")
    parser.add_argument("--out-dir", default=str(DEFAULT_OUT_DIR))
    args = parser.parse_args()

    env = load_env(ENV_PATH)
    api_key = env.get("PEXELS_API_KEY" if args.source == "pexels" else "PIXABAY_API_KEY")
    if not api_key:
        print(f"Missing API key for {args.source} in {ENV_PATH}", file=sys.stderr)
        return 1

    items = (
        search_pexels(api_key, args.query, args.type, args.orientation, args.limit)
        if args.source == "pexels"
        else search_pixabay(api_key, args.query, args.type, args.orientation, args.limit)
    )

    slug = re.sub(r"[^a-zA-Z0-9_-]+", "_", args.query).strip("_")[:40] or "broll"
    out_dir = Path(args.out_dir)

    for idx, item in enumerate(items, 1):
        if args.download:
            filename = f"{args.source}_{slug}_{item['id']}.{item['ext']}"
            dst = out_dir / filename
            download_file(item["url"], dst)
            item["local_path"] = str(dst)
            item["static_file"] = f"broll/{filename}"
        print(json.dumps(item, ensure_ascii=False))

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
