#!/usr/bin/env python3
"""Refresh the six latest Naver blog posts, keeping the last good snapshot."""

import datetime as dt
import email.utils
import html
import json
import re
import sys
import tempfile
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path


BLOG_ID = "ojin0505"
RSS_URL = f"https://rss.blog.naver.com/{BLOG_ID}.xml"
OUTPUT = Path(__file__).resolve().parents[1] / "data" / "blog-posts.json"
KST = dt.timezone(dt.timedelta(hours=9))
MAX_BYTES = 8 * 1024 * 1024


class PlainText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.ignored = 0

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style", "template", "noscript"}:
            self.ignored += 1
        elif not self.ignored and tag in {"br", "p", "div", "li", "tr", "h1", "h2", "h3"}:
            self.parts.append(" ")

    def handle_endtag(self, tag):
        if tag in {"script", "style", "template", "noscript"}:
            self.ignored = max(0, self.ignored - 1)
        elif not self.ignored and tag in {"p", "div", "li", "tr", "h1", "h2", "h3"}:
            self.parts.append(" ")

    def handle_data(self, data):
        if not self.ignored:
            self.parts.append(data)


def clean(value, limit):
    parser = PlainText()
    parser.feed(html.unescape(value or ""))
    parser.close()
    result = re.sub(r"[\s\u200b\ufeff]+", " ", "".join(parser.parts)).strip()
    return result if len(result) <= limit else result[: limit - 1].rstrip() + "…"


def post_url(value):
    parsed = urllib.parse.urlsplit(value.strip())
    if parsed.scheme != "https" or parsed.netloc not in {"blog.naver.com", "m.blog.naver.com"}:
        raise ValueError("unexpected post URL")
    match = re.fullmatch(rf"/{re.escape(BLOG_ID)}/([0-9]+)/?", parsed.path)
    if not match and parsed.path == "/PostView.naver":
        params = urllib.parse.parse_qs(parsed.query)
        if params.get("blogId") == [BLOG_ID] and len(params.get("logNo", [])) == 1:
            match = re.fullmatch(r"([0-9]+)", params["logNo"][0])
    if not match:
        raise ValueError("post does not belong to the configured blog")
    return f"https://blog.naver.com/{BLOG_ID}/{match.group(1)}"


def parse_feed(raw):
    if len(raw) > MAX_BYTES or re.search(rb"<!\s*(?:DOCTYPE|ENTITY)\b", raw, re.I):
        raise ValueError("unsafe or oversized RSS")
    root = ET.fromstring(raw)
    if root.tag != "rss" or root.find("channel") is None:
        raise ValueError("invalid RSS channel")
    posts = []
    for item in root.findall("./channel/item"):
        title = clean(item.findtext("title"), 250)
        url = post_url(item.findtext("link", ""))
        published = email.utils.parsedate_to_datetime(item.findtext("pubDate", ""))
        if not title or published.tzinfo is None:
            raise ValueError("post is missing title or timezone")
        summary = clean(item.findtext("description"), 240)
        posts.append((published, {
            "title": title,
            "date": published.astimezone(KST).strftime("%Y.%m.%d"),
            "publishedAt": published.astimezone(dt.timezone.utc).isoformat().replace("+00:00", "Z"),
            "summary": summary,
            "url": url,
        }))
    selected = []
    seen = set()
    for _, post in sorted(posts, key=lambda entry: entry[0], reverse=True):
        if post["url"] not in seen:
            selected.append(post)
            seen.add(post["url"])
        if len(selected) == 6:
            break
    if len(selected) != 6:
        raise ValueError(f"expected 6 distinct posts, got {len(selected)}")
    return selected


def save(posts, output=OUTPUT):
    content = json.dumps(posts, ensure_ascii=False, indent=2) + "\n"
    if output.exists() and output.read_text(encoding="utf-8") == content:
        print("No changes; all six posts already current.")
        return
    output.parent.mkdir(parents=True, exist_ok=True)
    temp = None
    try:
        with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=output.parent, delete=False) as file:
            temp = Path(file.name)
            file.write(content)
        temp.chmod(0o644)
        temp.replace(output)
    finally:
        if temp is not None and temp.exists():
            temp.unlink()
    print("Updated six posts:")
    for post in posts:
        print(f"{post['date']} | {post['title']}")


def main():
    request = urllib.request.Request(RSS_URL, headers={"User-Agent": "NaverBlogSync/1.0", "Accept": "application/rss+xml, application/xml, text/xml"})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            raw = response.read(MAX_BYTES + 1)
        save(parse_feed(raw))
    except Exception as exc:
        print(f"RSS sync failed; existing JSON was preserved: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
