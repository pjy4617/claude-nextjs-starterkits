import type { Metadata } from "next"

import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { ContactForm } from "@/components/forms/contact-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "문의",
  description: "문의사항이 있으시면 언제든지 연락주세요.",
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="container py-12">
          <div className="mx-auto max-w-2xl space-y-8">
            {/* 헤더 */}
            <div className="space-y-4 text-center">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
                문의하기
              </h1>
              <p className="text-lg text-muted-foreground">
                궁금한 점이 있으시면 아래 폼을 통해 문의해주세요.
                빠른 시일 내에 답변드리겠습니다.
              </p>
            </div>

            {/* 폼 카드 */}
            <Card>
              <CardHeader>
                <CardTitle>문의 폼</CardTitle>
                <CardDescription>
                  모든 필드를 정확히 입력해주세요.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>

            {/* 추가 정보 */}
            <div className="rounded-lg border bg-muted/50 p-6">
              <h3 className="mb-4 font-semibold">기타 문의 방법</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  <strong>이메일:</strong> contact@example.com
                </p>
                <p>
                  <strong>GitHub:</strong> github.com/yourusername
                </p>
                <p>
                  <strong>응답 시간:</strong> 평균 24시간 이내
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
