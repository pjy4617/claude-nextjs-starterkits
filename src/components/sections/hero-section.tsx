import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="container flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-8 py-20 text-center">
      <div className="mx-auto max-w-[800px] space-y-6">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          빠르게 시작하는
          <br />
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            모던 웹 개발
          </span>
        </h1>
        <p className="mx-auto max-w-[600px] text-lg text-muted-foreground sm:text-xl">
          Next.js 16, React 19, TypeScript, TailwindCSS, ShadcnUI로 구성된
          프로덕션 레벨 스타터킷
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Button size="lg" asChild>
          <Link href="/showcase">
            시작하기
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link href="/about">자세히 알아보기</Link>
        </Button>
      </div>

      {/* 배경 그라데이션 */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 transform">
          <div className="h-[600px] w-[600px] rounded-full bg-primary/20 blur-3xl" />
        </div>
      </div>
    </section>
  )
}
