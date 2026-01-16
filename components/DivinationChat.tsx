'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { Modal, Button, Input, Spin } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { DivinationResult } from '@/lib/divination';
import ReactMarkdown from 'react-markdown';

interface DivinationChatProps {
  result: DivinationResult;
  isOpen: boolean;
  onClose: () => void;
}

const TOPIC_SUGGESTIONS = ['学业', '爱情', '事业', '财运', '健康', '人际关系', '投资', '考试'];

export default function DivinationChat({ result, isOpen, onClose }: DivinationChatProps) {
  const [chatClosed, setChatClosed] = useState(false);
  const [localInput, setLocalInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const systemPrompt = `你是一个专业的周易梅花易数解卦师。用户刚刚进行了一次梅花易数占卜，获得了如下卦象：

占卜时间：${result.lunarDate ? `${result.lunarDate.year}年${result.lunarDate.month}月${result.lunarDate.day}日 ${result.lunarDate.hour ? result.lunarDate.hour + '时' : ''}` : '数字起卦（无时间）'}

卦象信息：
- 卦名：${result.originalHexagram.name}
- 动爻：第${result.movingLine}爻
- 互卦：${result.mutualHexagram.name}
- 变卦：${result.changedHexagram.name}

请根据这个卦象和用户的问题（主要涉及：${TOPIC_SUGGESTIONS.join('、')}等方面）进行深度解读。解释要点：
1. 本卦的含义和预示
2. 动爻的作用和影响
3. 互卦和变卦的指导意义
4. 针对用户的具体建议

保持回答在200字以内，使用易理和5行生克的角度进行分析。`;

  const { messages, sendMessage, isLoading } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/deepseek',
    }),
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!localInput?.trim() || isLoading || chatClosed) return;
    sendMessage({ text: localInput }, { body: { system: systemPrompt } });
    setLocalInput('');
    
    // 检查是否超过5次对话
    const userMsgCount = messages.filter(m => m.role === 'user').length + 1;
    if (userMsgCount >= 5) {
      setTimeout(() => setChatClosed(true), 500);
    }
  };

  const handleQuickTopic = (topic: string) => {
    const text = `我想咨询关于${topic}的问题`;
    if (isLoading || chatClosed) return;
    sendMessage({ text }, { body: { system: systemPrompt } });
    
    // 检查是否超过5次对话
    const userMsgCount = messages.filter(m => m.role === 'user').length + 1;
    if (userMsgCount >= 5) {
      setTimeout(() => setChatClosed(true), 500);
    }
  };

  const resetChat = () => {
    setChatClosed(false);
    window.location.reload();
  };

  const userMessageCount = messages.filter(m => m.role === 'user').length;

  return (
    <>
      {/* 模态背景 */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      {/* 模态对话框 */}
      <Modal
        open={isOpen}
        onCancel={onClose}
        footer={null}
        width={800}
        centered
        className="ai-chat-modal"
        styles={{
          body: { maxHeight: '70vh', overflowY: 'auto' }
        }}
        title={
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">🤖 AI解卦</h3>
              <p className="text-xs mt-1 opacity-80">
                {chatClosed ? '对话已关闭' : `已对话 ${userMessageCount}/5 次`}
              </p>
            </div>
          </div>
        }
      >
        <div className="space-y-3 min-h-[200px]">
          {messages.length === 0 && !chatClosed && (
            <div className="space-y-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700">👋 欢迎使用AI解卦</p>
                  <p className="text-xs text-gray-600 mt-2">
                    请告诉我你想咨询的问题，比如：学业、爱情、事业等
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-600">💡 常见问题：</p>
                  {TOPIC_SUGGESTIONS.map(topic => (
                    <button
                      key={topic}
                      onClick={() => handleQuickTopic(topic)}
                      className="w-full text-left text-xs px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded transition"
                      disabled={isLoading || chatClosed}
                    >
                      • 关于{topic}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, idx) => {
              const content = msg.parts
                ?.filter((p: any) => p.type === 'text')
                .map((p: any) => p.text)
                .join('') || msg.content || '';
              
              return (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs p-3 rounded-lg text-sm ${
                      msg.role === 'user'
                        ? 'bg-blue-500 text-white rounded-br-none'
                        : 'bg-gray-100 text-gray-800 rounded-bl-none'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      content
                    ) : (
                      <div className="prose prose-sm max-w-none">
                        <ReactMarkdown
                          components={{
                            p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                            ul: ({ children }) => <ul className="list-disc ml-4 mb-2">{children}</ul>,
                            ol: ({ children }) => <ol className="list-decimal ml-4 mb-2">{children}</ol>,
                            li: ({ children }) => <li className="mb-1">{children}</li>,
                            strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                            em: ({ children }) => <em className="italic">{children}</em>,
                            code: ({ children }) => <code className="bg-gray-200 px-1 rounded text-xs">{children}</code>,
                          }}
                        >
                          {content}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-lg flex items-center gap-2">
                  <Spin size="small" />
                  <span className="text-xs text-gray-600">AI正在思考中...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

        {/* 输入框 */}
        <div className="border-t pt-4 mt-4 space-y-2">
          {chatClosed ? (
            <div className="space-y-2">
              <p className="text-xs text-gray-600 text-center">
                对话次数已达上限，请重新开始
              </p>
              <Button
                onClick={resetChat}
                type="primary"
                block
              >
                重新开始
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSend} className="flex gap-2">
              <Input
                placeholder="输入你的问题..."
                value={localInput}
                onChange={(e) => setLocalInput(e.target.value)}
                disabled={isLoading}
                className="flex-1"
                suffix={
                  <Button
                    type="primary"
                    htmlType="submit"
                    disabled={isLoading || !localInput?.trim()}
                    icon={<SendOutlined />}
                    onClick={handleSend}
                  />
                }
              />
            </form>
          )}
        </div>
      </Modal>
    </>
  );
}
