import type { Metadata } from "next"
import { Bell, Lock, Palette } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "설정",
  description: "계정 및 알림 설정을 관리하세요.",
}

const toggles = [
  { title: "이메일 알림", description: "주요 업데이트 및 알림을 이메일로 받습니다.", icon: Bell },
  { title: "2단계 인증", description: "계정 보안을 위해 2단계 인증을 활성화합니다.", icon: Lock },
  { title: "다크 모드 동기화", description: "시스템 테마와 동기화하여 자동으로 테마를 변경합니다.", icon: Palette },
]

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">설정</h1>
        <p className="text-muted-foreground">
          계정, 알림, 표시 옵션을 관리하세요.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>프로필</CardTitle>
          <CardDescription>기본 정보를 업데이트합니다.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">이름</Label>
              <Input id="name" placeholder="홍길동" defaultValue="홍길동" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input id="email" type="email" placeholder="user@example.com" defaultValue="user@example.com" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">회사/조직</Label>
            <Input id="company" placeholder="Your Company" />
          </div>
          <Button type="button">변경사항 저장</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>환경 설정</CardTitle>
          <CardDescription>알림 및 보안 옵션을 제어합니다.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {toggles.map(({ title, description, icon: Icon }) => (
            <div key={title} className="flex items-start justify-between gap-4 rounded-lg border p-4">
              <div className="flex items-start gap-3">
                <Icon className="mt-1 h-4 w-4 text-muted-foreground" />
                <div className="space-y-1">
                  <div className="font-medium">{title}</div>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </div>
              <Checkbox id={title} aria-label={title} className="mt-1" />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>위험 구역</CardTitle>
          <CardDescription>계정 비활성화와 같은 위험한 작업을 수행합니다.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Separator />
          <Button variant="destructive" type="button">
            계정 비활성화
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
