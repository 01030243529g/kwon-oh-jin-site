"use client";

import { useEffect, useState } from "react";
import initialPosts from "../data/blog-posts.json";

type BlogPost = { title: string; date: string; publishedAt: string; summary: string; url: string };
const BLOG_HOME = "https://blog.naver.com/ojin0505";
const JSON_URL = "https://raw.githubusercontent.com/01030243529g/kwon-oh-jin-site/main/data/blog-posts.json";

function isPost(value: unknown): value is BlogPost {
  if (!value || typeof value !== "object") return false;
  const p = value as Partial<BlogPost>;
  return typeof p.title === "string" && p.title.length > 0 && p.title.length <= 250 &&
    typeof p.summary === "string" && p.summary.length <= 240 &&
    typeof p.date === "string" && /^\d{4}\.\d{2}\.\d{2}$/.test(p.date) &&
    typeof p.publishedAt === "string" && Number.isFinite(Date.parse(p.publishedAt)) &&
    typeof p.url === "string" && /^https:\/\/blog\.naver\.com\/ojin0505\/\d+$/.test(p.url);
}

function validPosts(value: unknown): value is BlogPost[] {
  return Array.isArray(value) && value.length === 6 && value.every(isPost) &&
    new Set(value.map(p => p.url)).size === 6;
}

export default function NaverBlogPosts() {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    // Fetch only the public JSON snapshot, not the RSS XML. The bundled last-good
    // snapshot remains visible if the remote snapshot is unavailable or invalid.
    fetch(JSON_URL, { cache: "no-cache", signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("Blog snapshot unavailable");
        return response.json();
      })
      .then((value: unknown) => {
        if (validPosts(value)) {
          setPosts([...value].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)));
        }
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(timeout));
    return () => { controller.abort(); window.clearTimeout(timeout); };
  }, []);

  return (
    <section className="naver-blog section" id="naver-blog" aria-labelledby="naver-blog-title">
      <div className="section-heading">
        <p className="kicker">NAVER BLOG · LATEST POSTS</p>
        <h2 id="naver-blog-title">네이버 블로그 최신 글</h2>
        <p className="section-summary">권오진의 블로그에서 최근 발행한 글 6편을 만나보세요.</p>
      </div>
      <div className="naver-blog-grid">
        {posts.map(post => (
          <article className="naver-blog-card" key={post.url}>
            <time dateTime={post.publishedAt}>{post.date}</time>
            <h3><a href={post.url} target="_blank" rel="noopener noreferrer">{post.title}</a></h3>
            <p>{post.summary}</p>
            <a className="naver-blog-read" href={post.url} target="_blank" rel="noopener noreferrer" aria-label={`${post.title} 글 보기 (새 탭)`}>글 보기 →</a>
          </article>
        ))}
      </div>
      <a className="button naver-blog-more" href={BLOG_HOME} target="_blank" rel="noopener noreferrer">블로그에서 더 보기 →</a>
    </section>
  );
}
