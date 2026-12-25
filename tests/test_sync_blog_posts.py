import importlib.util
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("sync_blog_posts", Path(__file__).resolve().parents[1] / "scripts" / "sync-blog-posts.py")
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)


def feed(count=7):
    items = [f"""<item>
    <title><![CDATA[<b>글 {i} &amp; 소식</b>]]></title>
    <link>https://blog.naver.com/ojin0505/{i}?fromRss=true</link>
    <description><![CDATA[<p>내용 &amp; 설명</p><script>alert(1)</script>]]></description>
    <pubDate>{i:02d} Dec 2026 23:00:00 +0000</pubDate></item>""" for i in range(1, count + 1)]
    return ("<rss version='2.0'><channel>" + "".join(items) + "</channel></rss>").encode()


class SyncTests(unittest.TestCase):
    def test_latest_six_sorted_and_sanitized(self):
        posts = sync.parse_feed(feed())
        self.assertEqual(len(posts), 6)
        self.assertEqual(posts[0]["title"], "글 7 & 소식")
        self.assertEqual(posts[0]["date"], "2026.12.08")
        self.assertEqual(posts[0]["summary"], "내용 & 설명")
        self.assertTrue(posts[-1]["url"].endswith("/2"))

    def test_reject_short_untrusted_or_invalid_feed(self):
        for raw in (feed(5), b"<html>blocked</html>", feed().replace(b"blog.naver.com", b"evil.example"), b"<!DOCTYPE rss><rss/>"):
            with self.subTest(raw=raw[:20]), self.assertRaises(Exception):
                sync.parse_feed(raw)

    def test_no_change_keeps_file(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "posts.json"
            posts = sync.parse_feed(feed())
            sync.save(posts, output)
            original = output.stat().st_mtime_ns
            sync.save(posts, output)
            self.assertEqual(output.stat().st_mtime_ns, original)

    def test_failed_fetch_does_not_save(self):
        with patch.object(sync.urllib.request, "urlopen", side_effect=OSError("unavailable")), patch.object(sync, "save") as save:
            self.assertEqual(sync.main(), 1)
            save.assert_not_called()


if __name__ == "__main__":
    unittest.main()
