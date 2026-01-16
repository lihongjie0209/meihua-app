'use client';

import { Card, Button } from 'antd';
import { DivinationResult } from '@/lib/divination';

interface AnalysisDisplayProps {
  result: DivinationResult;
  onAIClick?: () => void;
}

export default function AnalysisDisplay({ result, onAIClick }: AnalysisDisplayProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
      {/* 体用关系 */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2">
            <span className="text-xl">⚖️</span>
            体用关系
          </h3>
        </div>
        <div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-blue-100">
              <div className="flex items-center gap-3">
                <span className="text-2xl">👤</span>
                <span className="font-semibold text-blue-700">体卦（我）</span>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold mb-1">{result.subjectBagua.symbol} {result.subjectBagua.name}</p>
                <div className="flex items-center justify-end gap-2">
                  <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">
                    {result.subjectBagua.element}
                  </span>
                  {result.subjectStrength && (
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                      {result.subjectStrength}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-green-100">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎯</span>
                <span className="font-semibold text-green-700">用卦（事）</span>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold mb-1">{result.objectBagua.symbol} {result.objectBagua.name}</p>
                <div className="flex items-center justify-end gap-2">
                  <span className="px-3 py-1 bg-green-600 text-white rounded-full text-sm font-medium">
                    {result.objectBagua.element}
                  </span>
                  {result.objectStrength && (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                      {result.objectStrength}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 bg-white rounded-xl shadow-sm border border-red-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⚡</span>
                  <span className="text-sm text-gray-600">动爻位置</span>
                </div>
                <span className="text-2xl font-bold text-red-600">第 {result.movingLine} 爻</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* 五行生克分析 */}
      <Card className="bg-gradient-to-br from-amber-50 to-orange-50 shadow-lg">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <span className="text-xl">🔥</span>
            五行生克分析
          </h3>
          <Button
            size="small"
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold"
            onClick={onAIClick}
          >
            🤖 AI解卦
          </Button>
        </div>
        <div>
          <div className="space-y-4">
            <div className="p-5 bg-white rounded-xl shadow-sm border border-orange-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-600">关系</span>
                <span className="text-2xl font-bold text-purple-600">
                  {result.wuxingRelation.relation}
                </span>
              </div>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                <span className="text-sm font-semibold text-gray-600">判断</span>
                <span className={`text-xl font-bold px-4 py-2 rounded-lg ${
                  result.wuxingRelation.result.includes('吉') ? 'bg-green-100 text-green-700' :
                  result.wuxingRelation.result.includes('凶') ? 'bg-red-100 text-red-700' :
                  result.wuxingRelation.result.includes('得财') ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {result.wuxingRelation.result}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {result.wuxingRelation.description}
                </p>
              </div>
            </div>

            {result.lunarDate && (
              <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">📅</span>
                  <span className="text-xs font-semibold text-gray-500">起卦信息</span>
                </div>
                <p className="text-sm font-medium mb-1">
                  农历 {result.lunarDate.year}年{result.lunarDate.month}月{result.lunarDate.day}日
                </p>
                <div className="flex gap-4 text-xs text-gray-600">
                  <span>年支：{result.lunarDate.yearBranch}</span>
                  <span>时支：{result.lunarDate.hourBranch}</span>
                </div>
              </div>
            )}

            {result.inputNumbers && (
              <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🔢</span>
                  <span className="text-xs font-semibold text-gray-500">起卦数字</span>
                </div>
                <p className="text-2xl font-mono font-bold text-indigo-600">
                  {result.inputNumbers.join(' - ')}
                </p>
              </div>
            )}

            {result.inputText && result.textStrokes && (
              <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">✍️</span>
                  <span className="text-xs font-semibold text-gray-500">测字起卦</span>
                </div>
                <p className="text-2xl font-bold text-amber-600 mb-2">
                  {result.inputText}
                </p>
                <div className="flex gap-4 text-xs text-gray-600">
                  <span>上卦笔画：{result.textStrokes.upper}</span>
                  <span>下卦笔画：{result.textStrokes.lower}</span>
                  <span>总笔画：{result.textStrokes.total}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
