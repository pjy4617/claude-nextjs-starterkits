import { config } from 'dotenv';
import { join } from 'path';

// .env.local 로드
config({ path: join(process.cwd(), '.env.local') });

interface SlackMessage {
  text: string;
  blocks?: Array<{
    type: string;
    text?: {
      type: string;
      text: string;
    };
    fields?: Array<{
      type: string;
      text: string;
    }>;
    elements?: Array<{
      type: string;
      text: string;
    }>;
  }>;
}

export async function sendToSlack(message: SlackMessage): Promise<void> {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  const isEnabled = process.env.ENABLE_CLAUDE_SLACK_NOTIFICATIONS !== 'false';

  // 환경변수 검증
  if (!webhookUrl) {
    console.error('[Slack] SLACK_WEBHOOK_URL 환경변수가 설정되지 않았습니다.');
    console.error('[Slack] .env.local 파일을 확인하세요.');
    process.exit(1);
  }

  if (!isEnabled) {
    console.log('[Slack] 알림이 비활성화되어 있습니다.');
    return;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Slack API 오류: ${response.status} ${response.statusText}`);
    }

    console.log('[Slack] 메시지 전송 성공');
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        console.error('[Slack] 타임아웃: 10초 내 응답 없음');
      } else {
        console.error(`[Slack] 전송 실패: ${error.message}`);
      }
    }
    process.exit(1);
  }
}
