#!/usr/bin/env python3
"""
扫描 photos/ 和 photos_nsfw/，生成 manifest.json。
只用标准库，不需要安装任何依赖。
"""
import json
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "manifest.json"
ALLOWED = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".bmp", ".svg"}


def scan(folder_name):
    """扫描一个文件夹，返回图片列表（新的排前面）"""
    d = ROOT / folder_name
    d.mkdir(exist_ok=True)
    items = []
    for p in d.iterdir():
        if p.is_file() and p.suffix.lower() in ALLOWED:
            items.append({
                "name": p.name,
                "url": f"{folder_name}/" + quote(p.name),
                "size": p.stat().st_size,
                "_mtime": p.stat().st_mtime,
            })
    items.sort(key=lambda x: x["_mtime"], reverse=True)
    for img in items:
        img.pop("_mtime", None)
    return items


def main():
    images = scan("photos")
    sensitive = scan("photos_nsfw")
    manifest = {
        "count": len(images),
        "images": images,
        "sensitive_count": len(sensitive),
        "sensitive": sensitive,
    }
    MANIFEST.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"普通图片 {len(images)} 张，敏感图片 {len(sensitive)} 张")


if __name__ == "__main__":
    main()
