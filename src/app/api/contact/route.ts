import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { contactFormSchema } from "@/lib/validations"
import { ZodError } from "zod"

// 간단한 in-memory rate limiter
// 프로덕션 환경에서는 Redis 등을 사용하는 것이 권장됩니다
interface RateLimitEntry {
  count: number
  resetTime: number
}

const rateLimiter = new Map<string, RateLimitEntry>()

// 주기적으로 오래된 엔트리 정리
setInterval(() => {
  const now = Date.now()
  for (const [key, value] of rateLimiter.entries()) {
    if (now > value.resetTime) {
      rateLimiter.delete(key)
    }
  }
}, 60000) // 1분마다 정리

export async function POST(request: Request) {
  try {
    // Rate limiting 체크
    const headersList = await headers()
    const ip = headersList.get("x-forwarded-for") ||
               headersList.get("x-real-ip") ||
               "unknown"

    const now = Date.now()
    const limit = rateLimiter.get(ip)

    // 1분에 5회 제한
    if (limit && limit.count >= 5 && now < limit.resetTime) {
      return NextResponse.json(
        { error: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요." },
        { status: 429 }
      )
    }

    // 요청 카운트 업데이트
    if (limit && now < limit.resetTime) {
      limit.count += 1
    } else {
      rateLimiter.set(ip, {
        count: 1,
        resetTime: now + 60000, // 1분 후 리셋
      })
    }

    // Request body 파싱
    const body = await request.json()

    // 서버 사이드 유효성 검사
    const validatedData = contactFormSchema.parse(body)

    // TODO: 실제 이메일 전송 로직 구현
    // 예시: Resend, SendGrid, Nodemailer 등을 사용하여 이메일 전송
    // await sendEmail({
    //   to: "admin@example.com",
    //   subject: `문의: ${validatedData.name}님으로부터`,
    //   text: validatedData.message,
    //   replyTo: validatedData.email,
    // })

    // 임시: 유효성 검사된 데이터를 서버 로그에 출력 (프로덕션에서는 제거)
    console.log("Contact form submission:", {
      name: validatedData.name,
      email: validatedData.email,
      messageLength: validatedData.message.length,
    })

    // 성공 응답
    return NextResponse.json(
      {
        success: true,
        message: "메시지가 성공적으로 전송되었습니다."
      },
      { status: 200 }
    )

  } catch (error) {
    // Zod 유효성 검사 에러
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          error: "입력값이 올바르지 않습니다.",
          details: error.issues.map((err) => ({
            field: err.path.join("."),
            message: err.message,
          }))
        },
        { status: 400 }
      )
    }

    // 일반 에러
    console.error("Contact form error:", error)
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    )
  }
}
