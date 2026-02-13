import React from 'react';
import { SlideProps } from '../../types';
import { FunnelChart, Funnel, Tooltip, ResponsiveContainer, LabelList, Cell } from 'recharts';

const data = [
  {
    "value": 100,
    "name": "页面访问 UV",
    "fill": "#8884d8"
  },
  {
    "value": 80,
    "name": "点击“探索” UV",
    "fill": "#83a6ed"
  },
  {
    "value": 50,
    "name": "成功添加兴趣 UV",
    "fill": "#8dd1e1"
  },
  {
    "value": 40,
    "name": "进入预览页 UV",
    "fill": "#82ca9d"
  },
  {
    "value": 25,
    "name": "点击保存/分享 UV",
    "fill": "#a4de6c"
  }
];

export const DataSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-12 bg-white flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        <h2 className="text-3xl font-bold text-brand-dark mb-4 flex items-center gap-3">
            <div className="w-2 h-8 bg-purple-500 rounded-full"></div>
            数据埋点与转化漏斗
        </h2>
        
        <p className="text-gray-500 mb-8">
            核心验证闭环：监测从“兴趣梳理”到“卡片分享”的转化。
        </p>

        <div className="flex gap-12 h-full min-h-0">
            {/* Chart Area */}
            <div className="flex-1 bg-gray-50 rounded-3xl p-6 shadow-inner relative flex flex-col justify-center">
                <div className="w-full h-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <FunnelChart margin={{ top: 20, right: 160, bottom: 20, left: 20 }}>
                            <Tooltip />
                            <Funnel
                                dataKey="value"
                                data={data}
                                isAnimationActive={isActive}
                            >
                                <LabelList position="right" fill="#6b7280" stroke="none" dataKey="name" fontSize={14} fontWeight="bold" />
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Funnel>
                        </FunnelChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Metrics Detail */}
            <div className="w-1/3 flex flex-col justify-center gap-8">
                {/* Primary Metric */}
                <div className="bg-white p-8 rounded-3xl shadow-clay-card border border-purple-100 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute -top-4 -right-2 opacity-10 pointer-events-none select-none">
                        <span className="text-9xl font-black text-purple-900">1</span>
                    </div>
                    
                    <div className="relative z-10">
                        <h4 className="text-sm font-bold text-purple-600 uppercase tracking-wide mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                            一级指标
                        </h4>
                        <div className="text-4xl font-black text-brand-dark mb-4">完成率</div>
                        
                        <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                            <p className="text-sm font-bold text-gray-700">
                                成功添加兴趣 UV / 点击探索 UV
                            </p>
                        </div>
                    </div>
                </div>

                {/* Secondary Metric */}
                <div className="bg-white p-8 rounded-3xl shadow-clay-card border border-gray-100 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute -top-4 -right-2 opacity-10 pointer-events-none select-none">
                        <span className="text-9xl font-black text-gray-900">2</span>
                    </div>
                    
                    <div className="relative z-10">
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                            二级指标
                        </h4>
                        <div className="text-4xl font-black text-brand-dark mb-4">分享率</div>
                        
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                            <p className="text-sm font-bold text-gray-700">
                                点击分享 UV / 进入预览页 UV
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};