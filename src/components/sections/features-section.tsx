import {
  Moon,
  Smartphone,
  Code2,
  Palette,
  Search,
  Zap,
} from "lucide-react"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    title: "다크 모드 지원",
    description: "라이트, 다크, 시스템 테마를 지원하는 완벽한 다크 모드",
    icon: Moon,
  },
  {
    title: "완전한 반응형",
    description: "모바일부터 데스크톱까지 모든 화면 크기에 최적화",
    icon: Smartphone,
  },
  {
    title: "TypeScript 우선",
    description: "타입 안전성과 개발자 경험을 위한 TypeScript",
    icon: Code2,
  },
  {
    title: "모던 UI 컴포넌트",
    description: "ShadcnUI 기반의 아름답고 접근성 높은 컴포넌트",
    icon: Palette,
  },
  {
    title: "SEO 최적화",
    description: "검색 엔진 최적화를 위한 메타데이터 및 구조화된 데이터",
    icon: Search,
  },
  {
    title: "빠른 성능",
    description: "Next.js 16과 React 19 Compiler로 최적화된 성능",
    icon: Zap,
  },
]

export function FeaturesSection() {
  return (
    <section className="container py-20">
      <div className="mx-auto max-w-[800px] space-y-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          주요 기능
        </h2>
        <p className="text-lg text-muted-foreground">
          모던 웹 개발에 필요한 모든 것이 준비되어 있습니다
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon

          return (
            <Card key={feature.title} className="relative overflow-hidden">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
