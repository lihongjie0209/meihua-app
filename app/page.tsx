'use client';

import { useState } from 'react';
import { performDivination, DivinationResult } from '@/lib/divination';
import DivinationForm from '@/components/DivinationForm';
import HexagramDisplay from '@/components/HexagramDisplay';
import AnalysisDisplay from '@/components/AnalysisDisplay';
import DivinationChat from '@/components/DivinationChat';

export default function Home() {
  const [result, setResult] = useState<DivinationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatKey, setChatKey] = useState(Date.now());

  const handleDivination = async (mode: 'time' | 'number' | 'text', data: any) => {
    setLoading(true);
    setChatOpen(false); // 关闭之前的聊天
    setChatKey(Date.now()); // 重置聊天实例
    try {
      const divinationResult = performDivination({
        mode,
        date: data.date,
        numbers: data.numbers,
        text: data.text,
      });
      setResult(divinationResult);
    } catch (error) {
      console.error('起卦失败:', error);
      alert('起卦失败，请检查输入');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            梅花易数排盘系统
          </h1>
          <p className="text-center text-gray-600 mt-2 text-sm">
            基于《易经》的传统卜筮方法
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="space-y-8">
          {/* Form Section */}
          <div className="flex justify-center">
            <div className="w-full max-w-xl">
              <DivinationForm onSubmit={handleDivination} />
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">正在起卦...</p>
            </div>
          )}

          {/* Results Section */}
          {result && !loading && (
            <div className="space-y-8 animate-in fade-in duration-700">
              {/* Hexagrams */}
              <div>
                <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <span className="text-2xl">☯</span>
                  卦象结果
                </h2>
                <HexagramDisplay result={result} />
              </div>
              
              {/* Analysis */}
              <div>
                <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <span className="text-2xl">🔮</span>
                  分析解读
                </h2>
                <AnalysisDisplay result={result} onAIClick={() => setChatOpen(true)} />
              </div>
              
              {/* Interpretation Guide */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-sm p-6 border border-amber-200">
                <h3 className="text-lg font-bold mb-4 text-gray-800 flex items-center gap-2">
                  📖 解卦说明
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div className="bg-white/60 rounded-lg p-3">
                    <span className="font-semibold text-blue-700">本卦：</span>
                    <span className="ml-2">代表事物的当前状态和起始情况</span>
                  </div>
                  <div className="bg-white/60 rounded-lg p-3">
                    <span className="font-semibold text-green-700">互卦：</span>
                    <span className="ml-2">代表事物发展的中间过程和变化趋势</span>
                  </div>
                  <div className="bg-white/60 rounded-lg p-3">
                    <span className="font-semibold text-purple-700">变卦：</span>
                    <span className="ml-2">代表事物的最终结果和发展方向</span>
                  </div>
                  <div className="bg-white/60 rounded-lg p-3">
                    <span className="font-semibold text-indigo-700">体卦：</span>
                    <span className="ml-2">代表求卦者自身，为主体</span>
                  </div>
                  <div className="bg-white/60 rounded-lg p-3">
                    <span className="font-semibold text-pink-700">用卦：</span>
                    <span className="ml-2">代表所问之事或对方，为客体</span>
                  </div>
                  <div className="bg-white/60 rounded-lg p-3">
                    <span className="font-semibold text-orange-700">五行生克：</span>
                    <span className="ml-2">分析体用之间的相互关系，判断吉凶</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!result && !loading && (
            <div className="text-center py-16 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200">
              <div className="text-8xl mb-6 animate-pulse">☯</div>
              <p className="text-gray-500 text-lg">选择起卦方式开始占卜</p>
              <p className="text-gray-400 text-sm mt-2">支持时间起卦和数字起卦两种方式</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-600 mb-2">梅花易数 · 传统文化 · 仅供参考</p>
          <p className="text-xs text-gray-400">Powered by Next.js & NextUI</p>
        </div>
      </footer>

      {/* AI解卦对话框 */}
      {result && (
        <DivinationChat 
          key={chatKey}
          result={result} 
          isOpen={chatOpen} 
          onClose={() => setChatOpen(false)}
        />
      )}
    </div>
  );
}
