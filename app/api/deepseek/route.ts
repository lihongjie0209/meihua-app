import { NextRequest } from 'next/server';
import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

// 创建 DeepSeek provider
const deepseek = createOpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || '',
  baseURL: 'https://api.deepseek.com/v1',
});

const deepseekModel = deepseek.chat('deepseek-chat');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, system = '' } = body;

    console.log('===== DeepSeek API 请求参数 =====');
    console.log('消息数量:', messages?.length);
    console.log('消息列表:', JSON.stringify(messages, null, 2));
    console.log('系统提示词长度:', system.length);
    console.log('================================');

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return new Response('未配置 DEEPSEEK_API_KEY', { status: 500 });
    }

    // 统计用户消息数
    const userMessageCount = messages.filter((msg: any) => msg.role === 'user').length;
    if (userMessageCount > 5) {
      return new Response('对话次数已达上限（5次），对话已关闭', { status: 400 });
    }

    const result = streamText({
      model: deepseekModel,
      messages: messages.map((msg: any) => {
        // 从 parts 数组中提取文本内容
        let content = '';
        if (msg.parts && Array.isArray(msg.parts)) {
          content = msg.parts
            .filter((p: any) => p.type === 'text')
            .map((p: any) => p.text)
            .join('');
        } else if (msg.content) {
          content = msg.content;
        } else if (msg.text) {
          content = msg.text;
        }
        
        return {
          role: msg.role,
          content: content,
        };
      }),
      system: system,
      temperature: 0.7,
      maxTokens: 1024,
    });

    // 返回数据流响应
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('API Error:', error);
    return new Response('服务器错误', { status: 500 });
  }
}
