"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const primaryLinks = [
  ["#about", "소개"],
  ["#expertise", "전문영역"],
  ["#philosophy", "경영철학"],
  ["/insights", "경영 인사이트"],
  ["#media", "언론활동"],
  ["#book", "저서"],
] as const;

export default function SiteHeader({ libraryUrl }: { libraryUrl: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => document.documentElement.style.setProperty("--site-header-height", `${Math.ceil(header.getBoundingClientRect().height)}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--site-header-height");
    };
  }, []);

  return (
    <header ref={headerRef} className="site-header" onKeyDown={event => {
      if (event.key === "Escape") closeMenu();
    }}>
      <a className="brand header-brand" href="#top" onClick={closeMenu} aria-label="권오진 프로필 첫 화면">
        <strong>권오진</strong><span>KWON OH JIN</span>
      </a>
      <button type="button" className="header-menu-toggle" aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(open => !open)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
        </svg>
      </button>
      <nav id="primary-navigation" className={`header-nav${menuOpen ? " is-open" : ""}`} aria-label="주요 메뉴">
        {primaryLinks.map(([href, label]) => href.startsWith("#")
          ? <a key={href} href={href} onClick={closeMenu}>{label}</a>
          : <Link key={href} href={href} onClick={closeMenu}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <a className="header-action header-library" href={libraryUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
          <span aria-hidden="true" className="header-library-icon">📚</span><span>디지털 서재 · 도서 퀴즈</span>
        </a>
        <a className="header-action header-consultation" href="#policy-form" onClick={closeMenu}>정책자금 문의</a>
      </div>
    </header>
  );
}
