"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { LoginForm } from "@/components/forms/login-form"
import { toast } from "sonner"

export default function LoginPage() {
  const handleSignUpClick = () => {
    toast.info("준비 중입니다", {
      description: "회원가입 기능은 곧 제공될 예정입니다.",
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-muted/50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>로그인</CardTitle>
          <CardDescription>
            이메일과 비밀번호를 입력하세요
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
        <CardFooter className="flex-col space-y-4">
          <div className="text-sm text-center text-muted-foreground">
            계정이 없으신가요?{" "}
            <button
              type="button"
              onClick={handleSignUpClick}
              className="text-primary hover:underline font-medium"
            >
              회원가입
            </button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
