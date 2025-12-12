import type { Metadata } from "next"

import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { ShowcaseGrid } from "@/components/sections/showcase-grid"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { AlertCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "쇼케이스",
  description: "사용 가능한 모든 UI 컴포넌트를 확인하세요.",
}

export default function ShowcasePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="container py-12">
          <div className="mx-auto max-w-5xl space-y-8">
            {/* 헤더 */}
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
                컴포넌트 쇼케이스
              </h1>
              <p className="text-lg text-muted-foreground">
                ShadcnUI 기반의 모든 UI 컴포넌트를 확인하고 테스트해보세요.
              </p>
            </div>

            <Separator />

            {/* 탭으로 카테고리 분류 */}
            <Tabs defaultValue="buttons" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="buttons">버튼</TabsTrigger>
                <TabsTrigger value="forms">폼</TabsTrigger>
                <TabsTrigger value="feedback">피드백</TabsTrigger>
                <TabsTrigger value="display">디스플레이</TabsTrigger>
              </TabsList>

              {/* 버튼 탭 */}
              <TabsContent value="buttons" className="space-y-4">
                <ShowcaseGrid
                  title="버튼"
                  description="다양한 스타일의 버튼 컴포넌트"
                >
                  <div className="flex flex-wrap gap-2">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm">Small</Button>
                    <Button size="default">Default</Button>
                    <Button size="lg">Large</Button>
                  </div>
                </ShowcaseGrid>
              </TabsContent>

              {/* 폼 탭 */}
              <TabsContent value="forms" className="space-y-4">
                <ShowcaseGrid
                  title="입력 필드"
                  description="폼 입력 컴포넌트"
                >
                  <div className="space-y-2">
                    <Label htmlFor="email">이메일</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">비밀번호</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                </ShowcaseGrid>
              </TabsContent>

              {/* 피드백 탭 */}
              <TabsContent value="feedback" className="space-y-4">
                <ShowcaseGrid
                  title="Alert"
                  description="사용자에게 중요한 정보를 전달하는 Alert 컴포넌트"
                >
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>알림</AlertTitle>
                    <AlertDescription>
                      이것은 기본 Alert 컴포넌트입니다.
                    </AlertDescription>
                  </Alert>
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>오류</AlertTitle>
                    <AlertDescription>
                      이것은 위험한 Alert 컴포넌트입니다.
                    </AlertDescription>
                  </Alert>
                </ShowcaseGrid>
              </TabsContent>

              {/* 디스플레이 탭 */}
              <TabsContent value="display" className="space-y-4">
                <ShowcaseGrid
                  title="Badge"
                  description="라벨 및 상태 표시 Badge"
                >
                  <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge variant="outline">Outline</Badge>
                  </div>
                </ShowcaseGrid>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
