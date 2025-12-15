#!/usr/bin/env node
import { sendToSlack } from './slack-client.js';

interface NotificationInput {
  session_id: string;
  transcript_path: string;
  cwd: string;
  permission_mode: string;
  hook_event_name: 'Notification';
  message: string;
  notification_type: string;
}

async function main() {
  try {
    const inputData: string[] = [];

    for await (const chunk of process.stdin) {
      inputData.push(chunk.toString());
    }

    const input: NotificationInput = JSON.parse(inputData.join(''));

    // 알림 타입별 이모지 및 한글 레이블
    const emojiMap: Record<string, string> = {
      permission_prompt: '🔐',
      idle_prompt: '⏳',
      auth_success: '✅',
      elicitation_dialog: '💬',
    };

    const typeLabels: Record<string, string> = {
      permission_prompt: '권한 요청',
      idle_prompt: '대기 중',
      auth_success: '인증 성공',
      elicitation_dialog: '입력 필요',
    };

    const emoji = emojiMap[input.notification_type] || '🔔';
    const typeLabel = typeLabels[input.notification_type] || '알림';

    await sendToSlack({
      text: `Claude Code 알림: ${input.message}`,
      blocks: [
        {
          type: 'header',
          text: {
            type: 'plain_text',
            text: `${emoji} Claude Code 알림`,
          },
        },
        {
          type: 'section',
          fields: [
            {
              type: 'mrkdwn',
              text: `*타입:*\n\`${typeLabel}\``,
            },
            {
              type: 'mrkdwn',
              text: `*세션:*\n\`${input.session_id.slice(0, 8)}\``,
            },
          ],
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `*메시지:*\n${input.message}`,
          },
        },
        {
          type: 'context',
          elements: [
            {
              type: 'mrkdwn',
              text: `작업 디렉토리: \`${input.cwd}\``,
            },
          ],
        },
      ],
    });

  } catch (error) {
    console.error('[Notification Hook] 오류 발생:', error);
    process.exit(1);
  }
}

main();
