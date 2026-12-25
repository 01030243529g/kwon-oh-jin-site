import { insights, siteUrl } from "../insights/content";
import { homeModifiedAt, officialLinks as link } from "../seo";

export function GET() {
  const latest = [...insights].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 6);
  const text = `# 권오진 공식 사이트 — 정책자금 상담·경영자문

> 권오진은 43년 현장 경영 경험을 바탕으로 소상공인·중소기업의 정책자금, 정부지원자금, 경영자문을 안내하는 경영인입니다.

공식 사이트: ${siteUrl}/
언어: 한국어 (ko-KR)
프로필 정보 수정일: ${homeModifiedAt}

## 권오진 프로필
- ㈜대한여행사·㈜대한관광여행사 대표이사 역임
- 상지영서대학교 경영학과 졸업, 경희대학교 최고경영자대학원 과정 수료
- [공식 프로필 및 경력](${link.career})
- [대한여행사 대표 인터뷰 (매일경제, 2007년)](https://www.mk.co.kr/news/all/4275164)

## 전문 분야
- 소상공인·중소기업 정책자금 상담, 정부지원자금, 정부지원사업 및 경영자문
- 기업인증, 특허·지식재산 지원 방향, 사업계획·현금흐름·매출과 비용 관리
- 지원기관별 신청 조건과 승인 여부는 실제 공고와 심사에 따르며 상담은 승인을 보장하지 않습니다.
- [전문 영역](${siteUrl}/#expertise)

## 저서
- 『권오진의 경영스토리』 — 권오진·김주연 공저, 출판사 부크크
- 종이책 ISBN: 979-11-12-38673-1 (9791112386731)
- 전자책 ISBN: 9791112380630
- [공식 저서 소개](${link.book})
- [교보문고 종이책 상세](${link.kyobo})
- [부크크 도서 상세](${link.bookk})
- [YES24 종이책](${link.paperYes24}) · [YES24 전자책](${link.ebookYes24})
- [권오진의 경영 서재 — 카드뉴스·플래시카드·경영 퀴즈](${link.library})

## 공식 채널 및 상담
- [네이버 블로그](${link.blog}) · [최신 블로그 글 6편](${link.blogSection})
- [유튜브 권오진트로트](${link.youtube})
- [리틀리](${link.littly})
- 전화: 010-6239-0158 / 이메일: ojin0505@naver.com
- [정책자금·경영자문 상담 신청](${link.consultation}) · [연락처](${link.contact})
- [자주 묻는 질문](${siteUrl}/#faq)

## 경영 인사이트
- [공식 칼럼 목록](${link.insights})
${latest.map(item => `- [${item.title}](${siteUrl}/insights/${item.slug}) — ${item.publishedAt}`).join("\n")}

## 탐색 파일
- [사이트맵](${siteUrl}/sitemap.xml)
- [RSS](${siteUrl}/rss.xml)
- [크롤러 정책](${siteUrl}/robots.txt)
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
