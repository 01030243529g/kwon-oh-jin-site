import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;
const seoTitle = /<title>소상공인·중소기업 정책자금 상담 · 43년 현장 경영 권오진 \| 경영자문·저서<\/title>/i;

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
  assert.doesNotMatch(html, /class="management-library-card"|권오진의 경영 서재 열기/);
  assert.equal((html.match(/href="https:\/\/pickle\.com\/m\/MzXd0Wv5KDRJL1ylBHMV5Q"/g) ?? []).length, 1);
  assert.match(html, /class="book-subtitle"[^>]*>하루 1분, 만화로 읽는 사장님 경영 수업<\/p>/);
  assert.match(html, /<a(?=[^>]*class="published-book-cover")(?=[^>]*href="https:\/\/product\.kyobobook\.co\.kr\/detail\/S000222180658")[^>]*>/);
  assert.match(html, /<a(?=[^>]*href="https:\/\/product\.kyobobook\.co\.kr\/detail\/S000222180658")(?=[^>]*target="_blank")(?=[^>]*rel="noopener noreferrer")[^>]*>교보문고에서 종이책 보기<\/a>/);
  assert.match(html, /<a(?=[^>]*href="https:\/\/search\.kyobobook\.co\.kr\/search\?keyword=9791112380630")(?=[^>]*target="_blank")(?=[^>]*rel="noopener noreferrer")[^>]*>교보문고에서 전자책 검색<\/a>/);
  assert.doesNotMatch(html, /yes24\.com|YES24/);
  assert.equal((html.match(/class="naver-blog-card"/g) ?? []).length, 6);
  assert.match(html, /id="naver-blog-title"[^>]*>네이버 블로그 최신 글/);
  assert.equal((html.match(/class="naver-blog-read"/g) ?? []).length, 6);
  assert.match(html, /<a(?=[^>]*href="https:\/\/blog\.naver\.com\/ojin0505")(?=[^>]*target="_blank")(?=[^>]*rel="noopener noreferrer")[^>]*>블로그에서 더 보기/);
  const header = html.match(/<header class="site-header"[^>]*>([\s\S]*?)<\/header>/)?.[1] ?? "";
  const nav = header.match(/<nav[^>]*id="primary-navigation"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  assert.deepEqual([...nav.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(match => [match[1], match[2]]), [["#about", "소개"], ["#expertise", "전문영역"], ["#philosophy", "경영철학"], ["/insights", "경영 인사이트"], ["#media", "언론활동"], ["#book", "저서"]]);
  assert.match(header, /<a(?=[^>]*class="header-action header-library")(?=[^>]*href="https:\/\/pickle\.com\/m\/MzXd0Wv5KDRJL1ylBHMV5Q")(?=[^>]*target="_blank")(?=[^>]*rel="noopener noreferrer")[^>]*>/);
  assert.match(header, /<a(?=[^>]*class="header-action header-consultation")(?=[^>]*href="#policy-form")[^>]*>정책자금 문의<\/a>/);
  assert.match(header, /aria-expanded="false"/);
  for (const id of ["career", "philosophy", "media", "contact", "consultation", "policy-form"]) assert.ok(html.includes(`id="${id}"`));
  const quickMenu = html.match(/<aside class="quick-menu"[^>]*>([\s\S]*?)<\/aside>/)?.[1] ?? "";
  assert.match(quickMenu, /href="#policy-form"[^>]*>[\s\S]*?<b>무료상담<\/b>/);
  assert.match(quickMenu, /href="#policy-form"[^>]*>[\s\S]*?<b>정책자금<\/b>/);
  assert.equal((quickMenu.match(/href="#policy-form"/g) ?? []).length, 2);
  assert.match(html, /<div id="policy-form"><form[^>]*class="consultation-form"/);
  assert.ok(html.indexOf('id="policy-form"') < html.indexOf('id="faq"'), "consultation form must precede the FAQ section");
  const form = html.match(/<form[^>]*class="consultation-form"[^>]*>([\s\S]*?)<\/form>/)?.[1] ?? "";
  const fields = [...form.matchAll(/<(?:input|select|textarea)\b[^>]*>/g)].map(match => match[0]);
  const requiredNames = fields.filter(field => /\brequired(?:="")?(?:\s|\/?>)/.test(field)).map(field => field.match(/\bname="([^"]+)"/)?.[1]);
  assert.deepEqual(requiredNames, ["대표자명", "연락처", "개인정보 동의"]);
  assert.equal(fields.length, 8);
  assert.equal((form.match(/\(선택\)/g) ?? []).length, 5);
  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const script = head.match(/<script[^>]*id="kwon-profile-structured-data"[^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(script, "homepage JSON-LD must be in head");
  const graph = JSON.parse(script[1])["@graph"];
  const person = graph.find(node => node["@type"] === "Person");
  assert.equal(person.name, "권오진");
  assert.equal(person.alumniOf.length, 2);
  assert.ok(graph.some(node => node["@type"] === "Book" && node.isbn === "9791112386731"));
  assert.ok(graph.some(node => node["@type"] === "Book" && node.isbn === "9791112380630"));
  assert.ok(graph.some(node => node["@type"] === "Service"));
  const faq = graph.find(node => node["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, 7);
  for (const question of faq.mainEntity) {
    assert.ok(html.includes(question.name));
    assert.ok(html.includes(question.acceptedAnswer.text));
  }
  assert.match(head, /rel="canonical"[^>]*href="https:\/\/kwon-oh-jin-profile\.cool-hinny-5610\.chatgpt\.site\//);
  assert.match(head, /property="og:image"[^>]*content="https:\/\/kwon-oh-jin-profile\.cool-hinny-5610\.chatgpt\.site\/og\.webp"/);
  assert.match(html, /979-11-12-38673-1/);
  const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
  const ctx = { waitUntil() {}, passThroughOnException() {} };
  const request = async path => worker.fetch(new Request(`http://localhost${path}`), env, ctx);
  const robotsResponse = await request("/robots.txt");
  assert.equal(robotsResponse.status, 200);
  const robots = await robotsResponse.text();
  for (const agent of ["OAI-SearchBot", "GPTBot", "ChatGPT-User", "PerplexityBot", "Googlebot", "Yeti", "*"]) {
    assert.ok(robots.includes(`User-Agent: ${agent}\nAllow: /`), agent);
  }
  const sitemapResponse = await request("/sitemap.xml");
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  assert.match(sitemap, /<lastmod>2026-12-25/);
  const homepageArticlePaths = new Set([...html.matchAll(/href="(\/insights\/[^"#?]+)"/g)].map(match => match[1]));
  assert.ok(homepageArticlePaths.size >= 6);
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.equal(sitemapUrls.length, homepageArticlePaths.size + 2);
  for (const path of homepageArticlePaths) {
    assert.ok(sitemapUrls.includes(`https://kwon-oh-jin-profile.cool-hinny-5610.chatgpt.site${path}`));
  }
  const llmsResponse = await request("/llms.txt");
  assert.equal(llmsResponse.status, 200);
  const llms = await llmsResponse.text();
  assert.match(llms, /979-11-12-38673-1/);
  assert.match(llms, /9791112380630/);
  assert.match(llms, /https:\/\/product\.kyobobook\.co\.kr\/detail\/S000222180658/);
  assert.match(llms, /https:\/\/search\.kyobobook\.co\.kr\/search\?keyword=9791112380630/);
  assert.doesNotMatch(llms, /yes24\.com|YES24/);
  const insightsResponse = await request("/insights");
  assert.equal(insightsResponse.status, 200);
  const insightsHtml = await insightsResponse.text();
  assert.doesNotMatch(insightsHtml, /id="kwon-profile-structured-data"/);
  assert.match(insightsHtml, /property="og:url"[^>]*content="https:\/\/kwon-oh-jin-profile\.cool-hinny-5610\.chatgpt\.site\/insights"/);
});
