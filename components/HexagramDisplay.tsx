'use client';

import { Card } from 'antd';
import { DivinationResult } from '@/lib/divination';

interface HexagramDisplayProps {
  result: DivinationResult;
}

export default function HexagramDisplay({ result }: HexagramDisplayProps) {
  // 绘制爻的 SVG
  const YaoLine = ({ line, isMoving }: { line: number; isMoving: boolean }) => {
    const color = isMoving ? '#ef4444' : '#1f2937';
    
    const yangLine = (
      <svg viewBox="0 0 100 20" className="w-full h-6">
        <line x1="10" y1="10" x2="90" y2="10" stroke={color} strokeWidth="5" strokeLinecap="round" />
      </svg>
    );

    const yinLine = (
      <svg viewBox="0 0 100 20" className="w-full h-6">
        <line x1="10" y1="10" x2="40" y2="10" stroke={color} strokeWidth="5" strokeLinecap="round" />
        <line x1="60" y1="10" x2="90" y2="10" stroke={color} strokeWidth="5" strokeLinecap="round" />
      </svg>
    );

    return (
      <div className={`w-full flex items-center ${isMoving ? 'animate-pulse' : ''}`}>
        {line === 1 ? yangLine : yinLine}
      </div>
    );
  };

  const renderYao = (line: number, index: number, isMoving: boolean) => {
    return (
      <div key={index} className="flex items-center gap-3 py-2">
        <span className="text-xs font-medium text-gray-500 w-6 text-right">{index + 1}</span>
        <div className="flex-1">
          <YaoLine line={line} isMoving={isMoving} />
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
      {/* 本卦 */}
      <Card className="shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex flex-col items-start gap-2 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📘</span>
            <h3 className="text-base font-bold text-gray-700">本卦</h3>
          </div>
          <p className="text-2xl font-bold text-blue-600">{result.originalHexagram.name}</p>
        </div>
        <Card className="pt-0">
          <div className="mb-4 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-gray-500">上卦：</span>
              <span className="text-lg">{result.originalHexagram.upper.symbol}</span>
              <span className="font-semibold">{result.originalHexagram.upper.name}</span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                {result.originalHexagram.upper.element}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-gray-500">下卦：</span>
              <span className="text-lg">{result.originalHexagram.lower.symbol}</span>
              <span className="font-semibold">{result.originalHexagram.lower.name}</span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                {result.originalHexagram.lower.element}
              </span>
            </div>
          </div>
          <div className="space-y-2 border-t pt-3">
            <p className="text-xs font-semibold text-gray-600 mb-2">爻象（从下到上）：</p>
            {result.originalHexagram.lines.map((line, index) => 
              renderYao(line, index, index + 1 === result.movingLine)
            )}
          </div>
        </Card>
      </Card>

      {/* 互卦 */}
      <Card className="shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex flex-col items-start gap-2 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📗</span>
            <h3 className="text-base font-bold text-gray-700">互卦</h3>
          </div>
          <p className="text-2xl font-bold text-green-600">{result.mutualHexagram.name}</p>
        </div>
        <Card className="pt-0">
          <div className="mb-4 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-gray-500">上卦：</span>
              <span className="text-lg">{result.mutualHexagram.upper.symbol}</span>
              <span className="font-semibold">{result.mutualHexagram.upper.name}</span>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs">
                {result.mutualHexagram.upper.element}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-gray-500">下卦：</span>
              <span className="text-lg">{result.mutualHexagram.lower.symbol}</span>
              <span className="font-semibold">{result.mutualHexagram.lower.name}</span>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs">
                {result.mutualHexagram.lower.element}
              </span>
            </div>
          </div>
          <div className="space-y-2 border-t pt-3">
            <p className="text-xs font-semibold text-gray-600 mb-2">爻象（从下到上）：</p>
            {result.mutualHexagram.lines.map((line, index) => 
              renderYao(line, index, false)
            )}
          </div>
        </Card>
      </Card>

      {/* 变卦 */}
      <Card className="shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex flex-col items-start gap-2 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📕</span>
            <h3 className="text-base font-bold text-gray-700">变卦</h3>
          </div>
          <p className="text-2xl font-bold text-purple-600">{result.changedHexagram.name}</p>
        </div>
        <Card className="pt-0">
          <div className="mb-4 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-gray-500">上卦：</span>
              <span className="text-lg">{result.changedHexagram.upper.symbol}</span>
              <span className="font-semibold">{result.changedHexagram.upper.name}</span>
              <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">
                {result.changedHexagram.upper.element}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-gray-500">下卦：</span>
              <span className="text-lg">{result.changedHexagram.lower.symbol}</span>
              <span className="font-semibold">{result.changedHexagram.lower.name}</span>
              <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">
                {result.changedHexagram.lower.element}
              </span>
            </div>
          </div>
          <div className="space-y-2 border-t pt-3">
            <p className="text-xs font-semibold text-gray-600 mb-2">爻象（从下到上）：</p>
            {result.changedHexagram.lines.map((line, index) => 
              renderYao(line, index, false)
            )}
          </div>
        </Card>
      </Card>
    </div>
  );
}
