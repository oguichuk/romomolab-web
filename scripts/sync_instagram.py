#!/usr/bin/env python3
"""
ROMOMO Lab — Instagram (@romomo.lab) -> Website News Feed Sync Utility

Usage examples:
1) Add/scrap a single Instagram post into dist/assets/data/instagram_feed.json:
   python scripts/sync_instagram.py --add \
     --url "https://www.instagram.com/p/SHORTCODE/" \
     --date "2026.12.31" \
     --title "2026 겨울 적설 주행 테스트" \
     --caption "ROMODOG 야외 테스트 현장 기록입니다." \
     --image "path/to/photo.jpg"

2) Sync directly via official Instagram Graph API (if IG_ACCESS_TOKEN is set):
   set IG_ACCESS_TOKEN=YOUR_TOKEN
   python scripts/sync_instagram.py --graph-api --limit 8

3) Import from a JSON export / scraped list:
   python scripts/sync_instagram.py --import-json exported_posts.json
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import shutil
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FEED_PATH = ROOT / "dist" / "assets" / "data" / "instagram_feed.json"
IMAGE_DIR = ROOT / "dist" / "assets" / "images" / "insta"


def load_feed() -> dict:
    if FEED_PATH.exists():
        return json.loads(FEED_PATH.read_text(encoding="utf-8"))
    return {
        "account": "romomo.lab",
        "profileUrl": "https://www.instagram.com/romomo.lab/",
        "updatedAt": dt.date.today().isoformat(),
        "posts": [],
    }


def save_feed(data: dict) -> None:
    data["updatedAt"] = dt.date.today().isoformat()
    data["posts"].sort(key=lambda item: item.get("date", ""), reverse=True)
    FEED_PATH.parent.mkdir(parents=True, exist_ok=True)
    FEED_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[OK] Saved {len(data['posts'])} posts to {FEED_PATH}")


def stage_image(image_src: str, post_id: str) -> str:
    if not image_src:
        return "assets/images/romo-racing.jpg"
    if image_src.startswith("assets/"):
        return image_src
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    if image_src.startswith("http://") or image_src.startswith("https://"):
        ext = ".jpg"
        dest = IMAGE_DIR / f"{post_id}{ext}"
        urllib.request.urlretrieve(image_src, dest)
        return f"assets/images/insta/{dest.name}"
    src_path = Path(image_src)
    if src_path.exists():
        dest = IMAGE_DIR / f"{post_id}{src_path.suffix.lower() or '.jpg'}"
        shutil.copy2(src_path, dest)
        return f"assets/images/insta/{dest.name}"
    return image_src


def add_post(args: argparse.Namespace) -> None:
    feed = load_feed()
    date_str = args.date or dt.date.today().strftime("%Y.%m.%d")
    post_id = args.id or f"ig-{date_str.replace('.', '')}-{len(feed['posts']) + 1}"
    rel_img = stage_image(args.image or "", post_id)

    entry = {
        "id": post_id,
        "date": date_str,
        "title": {"ko": args.title, "en": args.title_en or args.title},
        "caption": {"ko": args.caption, "en": args.caption_en or args.caption},
        "image": rel_img,
        "permalink": args.url or feed["profileUrl"],
        "category": "instagram",
    }

    feed["posts"] = [p for p in feed["posts"] if p.get("id") != post_id]
    feed["posts"].insert(0, entry)
    save_feed(feed)


def sync_graph_api(limit: int) -> None:
    token = os.environ.get("IG_ACCESS_TOKEN")
    if not token:
        raise SystemExit("Error: Set IG_ACCESS_TOKEN environment variable for Instagram Graph API sync.")

    api_url = (
        "https://graph.instagram.com/me/media"
        f"?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit={limit}&access_token={token}"
    )
    with urllib.request.urlopen(api_url, timeout=15) as resp:
        payload = json.loads(resp.read().decode("utf-8"))

    feed = load_feed()
    existing = {p["id"]: p for p in feed["posts"]}

    for item in payload.get("data", []):
        post_id = f"ig-{item['id']}"
        raw_caption = (item.get("caption") or "").strip()
        first_line = raw_caption.splitlines()[0][:64] if raw_caption else "ROMOMO Lab Instagram Update"
        ts = item.get("timestamp", "")[:10].replace("-", ".")
        media_url = item.get("thumbnail_url") if item.get("media_type") == "VIDEO" else item.get("media_url")
        rel_img = stage_image(media_url or "", post_id)

        existing[post_id] = {
            "id": post_id,
            "date": ts or dt.date.today().strftime("%Y.%m.%d"),
            "title": {"ko": first_line, "en": first_line},
            "caption": {"ko": raw_caption, "en": raw_caption},
            "image": rel_img,
            "permalink": item.get("permalink") or feed["profileUrl"],
            "category": "instagram",
        }

    feed["posts"] = list(existing.values())
    save_feed(feed)


def main() -> None:
    parser = argparse.ArgumentParser(description="Sync @romomo.lab Instagram posts to ROMOMO website news feed.")
    parser.add_argument("--add", action="store_true", help="Add a single Instagram post entry")
    parser.add_argument("--graph-api", action="store_true", help="Pull latest posts using IG_ACCESS_TOKEN")
    parser.add_argument("--limit", type=int, default=8, help="Number of posts to fetch via Graph API")
    parser.add_argument("--id", help="Optional unique post id")
    parser.add_argument("--url", help="Instagram post URL")
    parser.add_argument("--date", help="Date in YYYY.MM.DD format")
    parser.add_argument("--title", default="ROMOMO Lab 소식", help="Korean title")
    parser.add_argument("--title-en", help="Optional English title")
    parser.add_argument("--caption", default="", help="Korean caption")
    parser.add_argument("--caption-en", help="Optional English caption")
    parser.add_argument("--image", help="Local image path or image URL")
    args = parser.parse_args()

    if args.add:
        add_post(args)
    elif args.graph_api:
        sync_graph_api(args.limit)
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
