import * as z from "zod"

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, {
      message: "이름은 최소 2자 이상이어야 합니다.",
    })
    .max(50, {
      message: "이름은 최대 50자까지 가능합니다.",
    }),
  email: z
    .string()
    .email({
      message: "올바른 이메일 주소를 입력해주세요.",
    }),
  message: z
    .string()
    .min(10, {
      message: "메시지는 최소 10자 이상이어야 합니다.",
    })
    .max(500, {
      message: "메시지는 최대 500자까지 가능합니다.",
    }),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>
