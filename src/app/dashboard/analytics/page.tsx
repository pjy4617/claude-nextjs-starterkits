import type { Metadata } from "next"
import { BarChart3, Globe2, LineChart, Users } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "분석",
  description: "대시보드 트래픽 및 지표를 확인하세요.",
}

const kpiCards = [
  { title: "방문자", value: "128,450", change: "+8.1%", Icon: Users },
  { title: "세션", value: "214,330", change: "+5.4%", Icon: Globe2 },
  { title: "전환율", value: "4.9%", change: "+0.6%p", Icon: LineChart },
  { title: "수익", value: "$52,430", change: "+12.3%", Icon: BarChart3 },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">분석</h1>
        <p className="text-muted-foreground">
          주요 지표와 트래픽 추이를 확인하세요.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map(({ title, value, change, Icon }) => (
          <Card key={title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{value}</div>
              <p className="text-xs text-muted-foreground">전월 대비 {change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>트래픽 추이</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-[260px] flex items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
            차트 영역 (차트 라이브러리 연동 필요)
          </div>
          <Separator />
          <div className="text-sm text-muted-foreground">
            샘플 데이터입니다. 실제 데이터를 연동하려면 API 혹은 분석 도구와 연동하세요.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
