#!/usr/bin/env python3
"""
扫描 photos/ 目录，生成 manifest.json。
只用标准库，不需要安装任何依赖。
"""
import json
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
PHOTOS_DIR = ROOT / "photos"
MANIFEST = ROOT / "manifest.json"

ALLOWED = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".bmp", ".svg"}


def main():
    PHOTOS_DIR.mkdir(exist_ok=True)

    images = []
    for p in PHOTOS_DIR.iterdir():
        if not p.is_file():
            continue
        if p.suffix.lower() not in ALLOWED:
            continue
        images.append({
            "name": p.name,
            "url": "photos/" + quote(p.name),
            "size": p.stat().st_size,
            "_mtime": p.stat().st_mtime,
        })

    # 新上传的排在前面
    images.sort(key=lambda x: x["_mtime"], reverse=True)
    for img in images:
        img.pop("_mtime", None)

    manifest = {"count": len(images), "images": images}
    MANIFEST.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"已生成 manifest.json，共 {len(images)} 张图片")


if __name__ == "__main__":
    main()
