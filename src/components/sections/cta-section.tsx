import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="container py-20">
      <div className="mx-auto max-w-[800px] space-y-8 rounded-lg bg-primary/5 p-8 text-center md:p-12">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            지금 바로 시작하세요
          </h2>
          <p className="mx-auto max-w-[600px] text-lg text-muted-foreground">
            프로덕션 레벨의 웹 애플리케이션을 빠르게 구축하세요.
            모든 기본 설정이 완료되어 있습니다.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <Link href="/contact">
              문의하기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/showcase">컴포넌트 보기</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
