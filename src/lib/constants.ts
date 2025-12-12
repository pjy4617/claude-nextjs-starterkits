// 사이트 설정
export const siteConfig = {
  name: "Next.js Starter Kit",
  description: "모던 웹 개발을 위한 Next.js 스타터킷",
  url: "https://your-domain.com",
  ogImage: "https://your-domain.com/og.jpg",
  links: {
    github: "https://github.com/yourusername/yourrepo",
    twitter: "https://twitter.com/yourusername",
  },
}

// 네비게이션 링크
export const navLinks = [
  {
    title: "홈",
    href: "/",
  },
  {
    title: "소개",
    href: "/about",
  },
  {
    title: "문의",
    href: "/contact",
  },
  {
    title: "쇼케이스",
    href: "/showcase",
  },
  {
    title: "대시보드",
    href: "/dashboard",
  },
]

// 대시보드 사이드바 링크
export const dashboardLinks = [
  {
    title: "대시보드",
    href: "/dashboard",
    icon: "LayoutDashboard",
  },
  {
    title: "분석",
    href: "/dashboard/analytics",
    icon: "BarChart",
  },
  {
    title: "설정",
    href: "/dashboard/settings",
    icon: "Settings",
  },
]

// 미디어 쿼리 breakpoints
export const breakpoints = {
  sm: "(min-width: 640px)",
  md: "(min-width: 768px)",
  lg: "(min-width: 1024px)",
  xl: "(min-width: 1280px)",
  "2xl": "(min-width: 1536px)",
}

// 주요 기능 목록 (Features Section용)
export const features = [
  {
    title: "다크 모드 지원",
    description: "라이트, 다크, 시스템 테마를 지원하는 완벽한 다크 모드",
    icon: "Moon",
  },
  {
    title: "완전한 반응형",
    description: "모바일부터 데스크톱까지 모든 화면 크기에 최적화",
    icon: "Smartphone",
  },
  {
    title: "TypeScript 우선",
    description: "타입 안전성과 개발자 경험을 위한 TypeScript",
    icon: "Code2",
  },
  {
    title: "모던 UI 컴포넌트",
    description: "ShadcnUI 기반의 아름답고 접근성 높은 컴포넌트",
    icon: "Palette",
  },
  {
    title: "SEO 최적화",
    description: "검색 엔진 최적화를 위한 메타데이터 및 구조화된 데이터",
    icon: "Search",
  },
  {
    title: "빠른 성능",
    description: "Next.js 16과 React 19 Compiler로 최적화된 성능",
    icon: "Zap",
  },
]
