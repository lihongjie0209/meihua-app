'use client';

import { useState } from 'react';
import { Card, Tabs, Button, InputNumber, DatePicker, Input } from 'antd';
import { ClockCircleOutlined, NumberOutlined, ThunderboltOutlined, EditOutlined } from '@ant-design/icons';
import dayjs, { Dayjs } from 'dayjs';

interface DivinationFormProps {
  onSubmit: (mode: 'time' | 'number' | 'text', data: any) => void;
}

export default function DivinationForm({ onSubmit }: DivinationFormProps) {
  const [mode, setMode] = useState<'time' | 'number' | 'text'>('time');
  const [dateValue, setDateValue] = useState<Dayjs>(dayjs());
  const [number1, setNumber1] = useState<number | null>(null);
  const [number2, setNumber2] = useState<number | null>(null);
  const [number3, setNumber3] = useState<number | null>(null);  const [text, setText] = useState<string>('');
  const handleSubmit = () => {
    if (mode === 'time') {
      const date = dateValue.toDate();
      onSubmit('time', { date });
    } else if (mode === 'number') {
      const numbers = [
        number1 || 1,
        number2 || 1,
      ];
      if (number3) {
        numbers.push(number3);
      }
      onSubmit('number', { numbers });
    } else if (mode === 'text') {
      onSubmit('text', { text: text.trim() });
    }
  };

  const handleQuickTime = () => {
    setDateValue(dayjs());
    onSubmit('time', { date: new Date() });
  };

  return (
    <Card className="shadow-xl hover:shadow-2xl transition-shadow">
      <Tabs 
        activeKey={mode} 
        onChange={(key) => setMode(key as 'time' | 'number' | 'text')}
        size="large"
        centered
        items={[
          {
            key: 'time',
            label: (
              <span>
                <ClockCircleOutlined style={{ fontSize: '20px' }} />
                <span style={{ marginLeft: '8px' }}>时间起卦</span>
              </span>
            ),
            children: (
              <div style={{ padding: '24px 0' }}>
                <div style={{ 
                  background: 'linear-gradient(to right, #e6f7ff, #bae7ff)', 
                  padding: '16px', 
                  borderRadius: '8px',
                  marginBottom: '24px',
                  border: '1px solid #91d5ff'
                }}>
                  <p style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>📅 选择日期和时间</p>
                  <p style={{ fontSize: '12px', color: '#666', margin: 0 }}>自动转换为农历并计算卦象</p>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>
                    日期时间
                  </label>
                  <DatePicker
                    value={dateValue}
                    onChange={(date) => date && setDateValue(date)}
                    showTime
                    format="YYYY-MM-DD HH:mm"
                    size="large"
                    style={{ width: '100%' }}
                    placeholder="选择日期时间"
                  />
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <Button 
                    type="primary" 
                    size="large"
                    block
                    onClick={handleSubmit}
                    style={{ height: '48px', fontSize: '16px', fontWeight: 600 }}
                  >
                    🎯 立即起卦
                  </Button>
                  <Button 
                    size="large"
                    block
                    onClick={handleQuickTime}
                    style={{ height: '48px', fontSize: '16px', fontWeight: 600 }}
                    icon={<ThunderboltOutlined />}
                  >
                    现在时间
                  </Button>
                </div>
              </div>
            )
          },
          {
            key: 'number',
            label: (
              <span>
                <NumberOutlined style={{ fontSize: '20px' }} />
                <span style={{ marginLeft: '8px' }}>数字起卦</span>
              </span>
            ),
            children: (
              <div style={{ padding: '24px 0' }}>
                <div style={{ 
                  background: 'linear-gradient(to right, #f9f0ff, #efdbff)', 
                  padding: '16px', 
                  borderRadius: '8px',
                  marginBottom: '24px',
                  border: '1px solid #d3adf7'
                }}>
                  <p style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>🔢 输入数字</p>
                  <p style={{ fontSize: '12px', color: '#666', margin: 0 }}>支持输入2-3个数字进行起卦</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>
                      第一个数字 ☲
                    </label>
                    <InputNumber
                      value={number1}
                      onChange={setNumber1}
                      min={1}
                      placeholder="用于上卦"
                      size="large"
                      style={{ width: '100%' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>
                      第二个数字 ☵
                    </label>
                    <InputNumber
                      value={number2}
                      onChange={setNumber2}
                      min={1}
                      placeholder="用于下卦"
                      size="large"
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>
                    第三个数字（可选）⚡
                  </label>
                  <InputNumber
                    value={number3}
                    onChange={setNumber3}
                    min={1}
                    placeholder="用于动爻，留空则自动计算"
                    size="large"
                    style={{ width: '100%' }}
                  />
                </div>

                <Button 
                  type="primary" 
                  size="large"
                  block
                  onClick={handleSubmit}
                  disabled={!number1 || !number2}
                  style={{ height: '48px', fontSize: '16px', fontWeight: 600 }}
                >
                  🎯 立即起卦
                </Button>
              </div>
            )
          },
          {
            key: 'text',
            label: (
              <span>
                <EditOutlined style={{ fontSize: '20px' }} />
                <span style={{ marginLeft: '8px' }}>文字起卦</span>
              </span>
            ),
            children: (
              <div style={{ padding: '24px 0' }}>
                <div style={{ 
                  background: 'linear-gradient(to right, #fff7e6, #ffe7ba)', 
                  padding: '16px', 
                  borderRadius: '8px',
                  marginBottom: '24px',
                  border: '1px solid #ffd591'
                }}>
                  <p style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>✍️ 文字起卦（测字）</p>
                  <p style={{ fontSize: '12px', color: '#666', margin: 0 }}>根据汉字笔画数计算卦象</p>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>
                    输入文字
                  </label>
                  <Input.TextArea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="输入汉字进行起卦（1-10个字）"
                    size="large"
                    rows={3}
                    maxLength={10}
                    showCount
                  />
                </div>

                <div style={{ 
                  background: '#f6ffed', 
                  padding: '12px', 
                  borderRadius: '8px',
                  marginBottom: '16px',
                  border: '1px solid #b7eb8f'
                }}>
                  <p style={{ fontSize: '12px', fontWeight: 600, marginBottom: '8px', color: '#52c41a' }}>📖 起卦规则</p>
                  <ul style={{ fontSize: '11px', color: '#666', margin: 0, paddingLeft: '20px' }}>
                    <li>单字：按部首结构分上下卦</li>
                    <li>多字：平分两半计算笔画数</li>
                    <li>动爻：总笔画数除以6取余</li>
                  </ul>
                </div>

                <Button 
                  type="primary" 
                  size="large"
                  block
                  onClick={handleSubmit}
                  disabled={!text.trim()}
                  style={{ height: '48px', fontSize: '16px', fontWeight: 600 }}
                >
                  🎯 立即起卦
                </Button>
              </div>
            )
          }
        ]}
      />

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr 1fr', 
        gap: '12px', 
        paddingTop: '16px', 
        borderTop: '1px solid #f0f0f0',
        marginTop: '16px'
      }}>
        <div style={{ display: 'flex', gap: '8px', padding: '8px', background: '#e6f7ff', borderRadius: '8px' }}>
          <span style={{ fontSize: '20px' }}>💡</span>
          <div>
            <p style={{ fontWeight: 600, fontSize: '12px', margin: 0 }}>时间起卦</p>
            <p style={{ fontSize: '11px', color: '#666', margin: 0 }}>根据农历自动计算</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', padding: '8px', background: '#f9f0ff', borderRadius: '8px' }}>
          <span style={{ fontSize: '20px' }}>💡</span>
          <div>
            <p style={{ fontWeight: 600, fontSize: '12px', margin: 0 }}>数字起卦</p>
            <p style={{ fontSize: '11px', color: '#666', margin: 0 }}>输入2-3个数字</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', padding: '8px', background: '#fff7e6', borderRadius: '8px' }}>
          <span style={{ fontSize: '20px' }}>💡</span>
          <div>
            <p style={{ fontWeight: 600, fontSize: '12px', margin: 0 }}>文字起卦</p>
            <p style={{ fontSize: '11px', color: '#666', margin: 0 }}>根据笔画数计算</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
