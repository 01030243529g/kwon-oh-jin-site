import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;
const seoTitle = /<title>정책자금 상담·소상공인 지원 \| 권오진 경영자문<\/title>/i;

test("renders production SEO metadata", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  const html = await response.text();
  assert.match(html, seoTitle);
  assert.doesNotMatch(html, developmentPreviewMeta);
  assert.match(html, /<a(?=[^>]*href="https:\/\/pickle\.com\/m\/MzXd0Wv5KDRJL1ylBHMV5Q")(?=[^>]*target="_blank")(?=[^>]*rel="noopener noreferrer")[^>]*>권오진의 경영 서재 열기/);
  assert.match(html, /8부 58편 카드뉴스 · 플래시카드 · 30문항 경영 퀴즈 · 실전편 미리보기/);
  assert.match(html, /https:\/\/www\.yes24\.com\/product\/goods\/203744755/);
  assert.match(html, /https:\/\/www\.yes24\.com\/product\/goods\/203204115/);
  assert.equal((html.match(/class="naver-blog-card"/g) ?? []).length, 6);
  assert.match(html, /id="naver-blog-title"[^>]*>네이버 블로그 최신 글/);
  assert.equal((html.match(/class="naver-blog-read"/g) ?? []).length, 6);
  assert.match(html, /<a(?=[^>]*href="https:\/\/blog\.naver\.com\/ojin0505")(?=[^>]*target="_blank")(?=[^>]*rel="noopener noreferrer")[^>]*>블로그에서 더 보기/);
});
