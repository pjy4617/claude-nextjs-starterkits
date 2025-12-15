#!/usr/bin/env node
import { sendToSlack } from './slack-client.js';
import { readFileSync } from 'fs';

interface StopInput {
  session_id: string;
  transcript_path: string;
  permission_mode: string;
  hook_event_name: 'Stop';
  stop_hook_active: boolean;
}

interface TranscriptEntry {
  type: string;
  content?: string;
  message?: string;
  [key: string]: unknown;
}

interface ToolUse {
  id: string;
  name: string;
  input: Record<string, unknown>;
}

interface ToolResult {
  tool_use_id: string;
  content: string;
  type?: string;
  filePath?: string;
}

interface ToolUsageInfo {
  toolName: string;
  input: Record<string, unknown>;
  result: string;
  filePath?: string;
  resultType?: string;
}

// transcript 파일에서 최근 N개의 도구 사용 추출
function parseRecentToolUsages(
  transcriptPath: string,
  limit: number = 5
): ToolUsageInfo[] {
  try {
    const transcript = readFileSync(transcriptPath, 'utf-8');
    const lines = transcript.trim().split('\n');

    const toolUses: Map<string, ToolUse> = new Map();
    const toolResults: Map<string, ToolResult> = new Map();

    // 모든 줄을 파싱하여 tool_use와 tool_result 수집
    for (const line of lines) {
      try {
        const entry = JSON.parse(line);

        if (entry.type === 'assistant' && entry.message?.content) {
          for (const content of entry.message.content) {
            if (content.type === 'tool_use') {
              toolUses.set(content.id, {
                id: content.id,
                name: content.name,
                input: content.input || {}
              });
            }
          }
        }

        if (entry.type === 'user' && entry.message?.content) {
          for (const content of entry.message.content) {
            if (content.type === 'tool_result') {
              toolResults.set(content.tool_use_id, {
                tool_use_id: content.tool_use_id,
                content: content.content || ''
              });

              // toolUseResult에서 추가 정보 추출
              if (entry.toolUseResult) {
                const existing = toolResults.get(content.tool_use_id)!;
                existing.type = entry.toolUseResult.type;
                existing.filePath = entry.toolUseResult.filePath;
              }
            }
          }
        }
      } catch (err) {
        // 개별 줄 파싱 실패는 무시
        continue;
      }
    }

    // tool_use와 tool_result를 매칭하여 ToolUsageInfo 생성
    const usages: ToolUsageInfo[] = [];
    for (const [id, toolUse] of Array.from(toolUses.entries())) {
      const result = toolResults.get(id);
      if (result) {
        usages.push({
          toolName: toolUse.name,
          input: toolUse.input,
          result: result.content,
          filePath: result.filePath,
          resultType: result.type
        });
      }
    }

    // 최근 N개만 반환
    return usages.slice(-limit);
  } catch (error) {
    console.error('[Stop Hook] parseRecentToolUsages 오류:', error);
    return [];
  }
}

// 도구 사용 정보를 Slack 메시지 형식으로 포맷
function formatToolUsage(usage: ToolUsageInfo): string {
  const { toolName, input, result } = usage;

  let formatted = `*${toolName}*`;

  // 도구별 입력 정보 포맷
  if (toolName === 'Write' || toolName === 'Edit') {
    const filePath = input.file_path as string;
    const content = input.content as string;
    const lines = content?.split('\n').length || 0;

    if (filePath) {
      formatted += `(\`${filePath}\`)`;
    }
    formatted += `\n  ⎿  ${result}`;

    // 내용 미리보기 (처음 3줄)
    if (content) {
      const previewLines = content.split('\n').slice(0, 3);
      formatted += '\n```\n' + previewLines.join('\n');
      if (lines > 3) {
        formatted += `\n... (${lines - 3} more lines)`;
      }
      formatted += '\n```';
    }
  } else if (toolName === 'Bash') {
    const command = input.command as string;
    const description = input.description as string;

    formatted += `(\`${description || command || 'command'}\`)`;
    formatted += `\n  ⎿  ${result.slice(0, 100)}`;
    if (result.length > 100) {
      formatted += '...';
    }
  } else if (toolName === 'Read') {
    const filePath = input.file_path as string;
    if (filePath) {
      formatted += `(\`${filePath}\`)`;
    }
    const lineCount = result.split('\n').length;
    formatted += `\n  ⎿  Read ${lineCount} lines`;
  } else {
    // 기타 도구는 간단히 표시
    formatted += `\n  ⎿  ${result.slice(0, 100)}`;
    if (result.length > 100) {
      formatted += '...';
    }
  }

  return formatted;
}

// 수정된 파일 목록 추출
function getModifiedFiles(usages: ToolUsageInfo[]): string[] {
  const files = new Set<string>();

  for (const usage of usages) {
    if ((usage.toolName === 'Write' || usage.toolName === 'Edit') && usage.filePath) {
      files.add(usage.filePath);
    }
  }

  return Array.from(files);
}

async function main() {
  try {
    const inputData: string[] = [];

    for await (const chunk of process.stdin) {
      inputData.push(chunk.toString());
    }

    const input: StopInput = JSON.parse(inputData.join(''));

    // stop_hook_active 체크 (무한루프 방지)
    if (input.stop_hook_active) {
      console.log('[Stop Hook] stop_hook_active=true, 알림 전송 건너뜀');
      process.exit(0);
    }

    // 대화 내역에서 마지막 응답 추출
    let lastMessage = '작업이 완료되었습니다.';

    try {
      const transcript = readFileSync(input.transcript_path, 'utf-8');
      const lines = transcript.trim().split('\n');

      if (lines.length > 0) {
        const lastEntry: TranscriptEntry = JSON.parse(lines[lines.length - 1]);
        lastMessage = lastEntry.content || lastEntry.message || lastMessage;

        // 메시지가 너무 길면 요약
        if (lastMessage.length > 200) {
          lastMessage = lastMessage.slice(0, 200) + '...';
        }
      }
    } catch (err) {
      console.warn('[Stop Hook] 대화 내역 파싱 실패, 기본 메시지 사용');
    }

    // 최근 도구 사용 정보 추출
    let toolUsagesText = '';
    let modifiedFilesText = '';

    try {
      const recentUsages = parseRecentToolUsages(input.transcript_path, 5);

      // 상세 도구 정보 포맷
      if (recentUsages.length > 0) {
        toolUsagesText = recentUsages
          .map(usage => formatToolUsage(usage))
          .join('\n\n');
      }

      // 수정된 파일 목록
      const modifiedFiles = getModifiedFiles(recentUsages);
      if (modifiedFiles.length > 0) {
        modifiedFilesText = modifiedFiles
          .map(f => `• \`${f}\``)
          .join('\n');
      }
    } catch (err) {
      console.warn('[Stop Hook] 도구 사용 정보 파싱 실패:', err);
    }

    // Slack 메시지 blocks 구성
    const blocks: Array<any> = [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: '✅ Claude Code 작업 완료',
        },
      },
      {
        type: 'section',
        fields: [
          {
            type: 'mrkdwn',
            text: `*세션 ID:*\n\`${input.session_id.slice(0, 8)}\``,
          },
          {
            type: 'mrkdwn',
            text: `*권한 모드:*\n\`${input.permission_mode}\``,
          },
        ],
      },
    ];

    // 상세 도구 정보 추가
    if (toolUsagesText) {
      blocks.push({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*🔧 최근 작업:*\n${toolUsagesText}`,
        },
      });
    }

    // 수정된 파일 목록 추가
    if (modifiedFilesText) {
      blocks.push({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*📝 수정된 파일:*\n${modifiedFilesText}`,
        },
      });
    }

    // 마지막 응답 추가 (기존 기능 유지)
    blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*💬 마지막 응답:*\n${lastMessage}`,
      },
    });

    blocks.push({
      type: 'context',
      elements: [
        {
          type: 'mrkdwn',
          text: `대화 기록: \`${input.transcript_path}\``,
        },
      ],
    });

    await sendToSlack({
      text: 'Claude Code 작업 완료',
      blocks,
    });

  } catch (error) {
    console.error('[Stop Hook] 오류 발생:', error);
    process.exit(1);
  }
}

main();
