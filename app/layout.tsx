import type { Metadata } from "next";
import { homeTitle, homeDescription } from "./seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kwon-oh-jin-profile.cool-hinny-5610.chatgpt.site"),
  title: homeTitle,
  description: homeDescription,
  keywords: ["권오진", "정책자금 상담", "소상공인 지원", "정부지원자금", "중소기업 경영자문", "기업인증", "정부지원사업"],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/rss.xml" },
  },
  authors: [{ name: "권오진", url: "https://blog.naver.com/ojin0505" }],
  category: "business",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: "권오진 정책자금·경영자문",
    title: homeTitle,
    description: homeDescription,
    images: [{ url: "/og.webp", width: 1200, height: 630, alt: "권오진 정책자금·경영자문" }],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/og.webp"],
  },
  verification: {
    other: {
      "naver-site-verification": "c3bba07c8c20edfb25a4c611376aff10ad98075f",
    },
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
