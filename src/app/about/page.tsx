import type { Metadata } from "next"

import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "소개",
  description: "Next.js 스타터킷에 대해 자세히 알아보세요.",
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="container py-12">
          <div className="mx-auto max-w-4xl space-y-8">
            {/* 헤더 */}
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
                소개
              </h1>
              <p className="text-lg text-muted-foreground">
                모던 웹 개발을 위한 프로덕션 레벨 Next.js 스타터킷
              </p>
            </div>

            <Separator />

            {/* 소개 */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">프로젝트 소개</h2>
              <p className="leading-7">
                이 스타터킷은 Next.js 16, React 19, TypeScript, TailwindCSS,
                그리고 ShadcnUI를 기반으로 구축되었습니다. 프로덕션 레벨의
                웹 애플리케이션을 빠르게 시작할 수 있도록 모든 기본 설정과
                필수 컴포넌트가 준비되어 있습니다.
              </p>
              <p className="leading-7">
                검증된 라이브러리만을 사용하여 바퀴를 재발명하지 않으며,
                컴포넌트 주도 개발과 타입 안전성을 최우선으로 고려했습니다.
              </p>
            </div>

            {/* 기술 스택 */}
            <Card>
              <CardHeader>
                <CardTitle>기술 스택</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-2 font-semibold">프레임워크</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Next.js 16 (App Router)</li>
                      <li>• React 19</li>
                      <li>• TypeScript</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">스타일링</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• TailwindCSS v4</li>
                      <li>• ShadcnUI</li>
                      <li>• oklch 색상 시스템</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">폼 관리</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• React Hook Form</li>
                      <li>• Zod</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">기타</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• next-themes</li>
                      <li>• sonner</li>
                      <li>• usehooks-ts</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 특징 */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">주요 특징</h2>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">✓</span>
                  <span>
                    <strong>검증된 라이브러리</strong> - 바퀴를 재발명하지
                    않고 검증된 도구만 사용
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">✓</span>
                  <span>
                    <strong>컴포넌트 주도 개발</strong> - 재사용 가능한
                    컴포넌트 계층 구조
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">✓</span>
                  <span>
                    <strong>타입 안전성</strong> - TypeScript strict mode와
                    런타임 검증
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">✓</span>
                  <span>
                    <strong>접근성</strong> - WCAG AA 준수 및 키보드
                    네비게이션 지원
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">✓</span>
                  <span>
                    <strong>성능 최적화</strong> - Next.js 16 + React 19
                    Compiler
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
