import { siteUrl } from "./insights/content";

export const homeTitle = "소상공인·중소기업 정책자금 상담 · 43년 현장 경영 권오진 | 경영자문·저서";
export const homeDescription = "㈜대한여행사·㈜대한관광여행사 대표이사를 역임한 43년 현장 경영인 권오진의 공식 사이트입니다. 소상공인·중소기업 정책자금, 정부지원자금, 경영자문과 저서 『권오진의 경영스토리』를 안내합니다.";
export const homeModifiedAt = "2026-12-25";

export const officialLinks = {
  blog: "https://blog.naver.com/ojin0505",
  youtube: "https://www.youtube.com/@권오진트로트",
  littly: "https://litt.ly/ojin0158",
  paperYes24: "https://www.yes24.com/product/goods/203744755",
  ebookYes24: "https://www.yes24.com/product/goods/203204115",
  kyobo: "https://product.kyobobook.co.kr/detail/S000222180658",
  bookk: "https://bookk.co.kr/bookStore/6b0c452b3e0ced6504dee059",
  library: "https://pickle.com/m/MzXd0Wv5KDRJL1ylBHMV5Q",
  consultation: `${siteUrl}/#consultation`,
  contact: `${siteUrl}/#contact`,
  book: `${siteUrl}/#book`,
  blogSection: `${siteUrl}/#naver-blog`,
  career: `${siteUrl}/#career`,
  insights: `${siteUrl}/insights`,
};

// The same visible answers are used for FAQPage markup; never add hidden FAQs.
export const faqs = [
  ["정책자금은 누구나 받을 수 있나요?", "정책자금은 업력·매출·재무상태·자금 용도 등 지원기관의 기준과 심사를 거쳐 결정됩니다. 상담은 기업의 현재 상황을 살펴보고 적합한 준비 방향을 함께 검토하는 과정이며, 승인이나 대출 실행을 보장하지 않습니다."],
  ["창업 초기 기업이나 소상공인도 상담할 수 있나요?", "네, 창업 초기 기업과 소상공인, 중소기업 대표가 상담할 수 있습니다. 업종·사업계획·대표자의 준비 상황을 확인하고, 적용 가능한 지원사업의 최신 공고와 조건을 함께 검토합니다."],
  ["기업인증·특허·정부지원사업도 함께 상담하나요?", "네. 기업의 성장 단계와 목적에 따라 기업인증, 특허·지식재산 지원, 보조금·사업화·판로·디지털 전환 관련 정부지원사업의 활용 방향도 함께 검토합니다."],
  ["상담을 신청하면 어떻게 진행되나요?", "신청 내용을 확인한 뒤 전화 또는 카카오톡으로 연락드립니다. 기업의 현재 상황과 자금 목적을 먼저 확인하고, 필요한 자료와 다음 준비 순서를 안내합니다."],
  ["상담받는 데 비용이 드나요?", "사이트를 통한 1차 상담 신청은 무료입니다. 구체적인 자문 범위와 비용이 필요한 경우 상담 내용을 확인한 뒤 진행 전에 안내드립니다."],
  ["권오진은 어떤 경력을 가진 경영인인가요?", "권오진은 43년 동안 기업과 사업 현장에서 일한 경영인으로, ㈜대한여행사와 ㈜대한관광여행사 대표이사를 역임했습니다. 상지영서대학교 경영학과를 졸업하고 경희대학교 최고경영자대학원 과정을 수료했습니다."],
  ["『권오진의 경영스토리』와 최신 블로그 글은 어디에서 볼 수 있나요?", "권오진·김주연이 함께 쓴 『권오진의 경영스토리』는 부크크 출판 도서이며, 공식 사이트 저서 섹션에 종이책과 전자책의 YES24 구매 링크가 있습니다. 종이책은 교보문고에서도 확인할 수 있고, 네이버 블로그 최신 글 6편은 공식 사이트의 네이버 블로그 섹션에서 볼 수 있습니다."],
] as const;

const personId = `${siteUrl}/#person`;
const bookId = `${siteUrl}/#book-work`;
const paperId = `${siteUrl}/#book-paper`;
const ebookId = `${siteUrl}/#book-ebook`;
const personRef = { "@id": personId };
const authors = [personRef, { "@type": "Person", name: "김주연" }];
const publisher = { "@type": "Organization", name: "부크크" };

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`,
      name: "권오진 정책자금·경영자문", description: homeDescription,
      inLanguage: "ko-KR", publisher: personRef,
    },
    {
      "@type": "Person", "@id": personId, name: "권오진", alternateName: "KWON OH JIN",
      jobTitle: "경영인·경영자문", description: "43년 현장 경영인으로 ㈜대한여행사와 ㈜대한관광여행사 대표이사를 역임했으며, 소상공인·중소기업 정책자금과 경영 방향을 상담합니다.",
      url: `${siteUrl}/`, image: `${siteUrl}/kwon-oh-jin-white-shirt-frame.webp`,
      email: "mailto:ojin0505@naver.com", telephone: "+82-10-6239-0158",
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "상지영서대학교" },
        { "@type": "CollegeOrUniversity", name: "경희대학교", description: "최고경영자대학원 과정 수료" },
      ],
      knowsAbout: ["정책자금", "소상공인 지원", "정부지원자금", "중소기업 경영자문", "기업인증", "특허·지식재산", "정부지원사업", "현금흐름"],
      // Bookstore product pages identify books, not the author's identity.
      sameAs: [officialLinks.blog, officialLinks.youtube, officialLinks.littly],
      subjectOf: [
        { "@type": "Article", name: "대한여행, 95년 노하우로 해외패키지 진출", url: "https://www.mk.co.kr/news/all/4275164" },
        { "@type": "WebPage", name: "『권오진의 경영스토리』 교보문고 도서 상세", url: officialLinks.kyobo, mainEntity: { "@id": paperId } },
        { "@type": "WebPage", name: "『권오진의 경영스토리』 부크크 도서 상세", url: officialLinks.bookk, mainEntity: { "@id": bookId } },
      ],
    },
    {
      "@type": "Book", "@id": bookId, name: "권오진의 경영스토리", author: authors, publisher,
      url: officialLinks.book, inLanguage: "ko-KR", workExample: [{ "@id": paperId }, { "@id": ebookId }],
      description: "소상공인과 중소기업 대표를 위한 현장 경영 이야기. 매출, 현금흐름, 고객관리, 정책자금, 디지털 전환을 다룹니다.",
      sameAs: [officialLinks.bookk],
    },
    {
      "@type": "Book", "@id": paperId, name: "권오진의 경영스토리", author: authors, publisher,
      isbn: "9791112386731", bookFormat: "https://schema.org/Paperback", inLanguage: "ko-KR",
      url: officialLinks.kyobo, sameAs: [officialLinks.paperYes24], exampleOfWork: { "@id": bookId },
    },
    {
      "@type": "Book", "@id": ebookId, name: "권오진의 경영스토리", author: authors, publisher,
      isbn: "9791112380630", bookFormat: "https://schema.org/EBook", inLanguage: "ko-KR",
      url: officialLinks.ebookYes24, exampleOfWork: { "@id": bookId },
    },
    {
      "@type": "Service", "@id": `${siteUrl}/#service`, name: "소상공인·중소기업 정책자금 상담 및 경영자문",
      url: officialLinks.consultation, provider: personRef, areaServed: { "@type": "Country", name: "대한민국" },
      audience: { "@type": "BusinessAudience", audienceType: "소상공인·중소기업·창업 초기 기업 대표" },
      serviceType: ["정책자금 상담", "소상공인 지원", "정부지원자금 안내", "경영자문", "기업인증", "특허·지식재산 지원", "정부지원사업"],
      description: "기업 상황과 자금 목적에 맞는 지원사업 및 경영 준비 방향을 검토합니다. 기관의 심사, 자금 승인 또는 대출 실행을 보장하지 않습니다.",
    },
    {
      "@type": "FAQPage", "@id": `${siteUrl}/#faq`, url: `${siteUrl}/#faq`, inLanguage: "ko-KR",
      mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
};

export const homeJsonLd = JSON.stringify(homeStructuredData).replace(/</g, "\\u003c");
