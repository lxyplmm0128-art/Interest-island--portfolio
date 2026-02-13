import React from 'react';
import { SlideProps } from '../../types';
import { TrendingUp, Users, AlertCircle, Frown } from 'lucide-react';

export const BackgroundSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-16 bg-white flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        <h2 className="text-3xl font-bold text-brand-dark mb-12 flex items-center gap-3">
            <div className="w-2 h-8 bg-primary-green rounded-full"></div>
            需求背景 & 痛点分析
        </h2>

        <div className="grid grid-cols-2 gap-12 h-full">
            {/* Left: Platform Context */}
            <div className="bg-island-mint/50 rounded-3xl p-8 border border-teal-tree/10 relative">
                <h3 className="text-xl font-bold text-teal-tree mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    平台背景 (千岛 App)
                </h3>
                <ul className="space-y-6">
                    <li className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-gray-400">
                             <span className="font-bold">01</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-700">垂直优势</h4>
                            <p className="text-sm text-gray-500 mt-1">深耕潮玩、收藏、兴趣领域。需要身份认同工具。</p>
                        </div>
                    </li>
                     <li className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-red-400">
                             <AlertCircle size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-700">拉新诉求</h4>
                            <p className="text-sm text-gray-500 mt-1">App 拉新成本高，泛流量不精准。需要利用“跟风”心理，通过“兴趣海图”激发用户向App引流。</p>
                        </div>
                    </li>
                </ul>
            </div>

            {/* Right: User Pain Points */}
            <div className="bg-orange-50 rounded-3xl p-8 border border-orange-200/50">
                 <h3 className="text-xl font-bold text-orange-500 mb-6 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    用户诉求
                </h3>
                 <ul className="space-y-6">
                    <li className="flex gap-4">
                         <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-orange-400">
                             <span className="font-bold text-lg">?</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-700">兴趣碎片化</h4>
                            <p className="text-sm text-gray-500 mt-1">年轻人的兴趣多元且分散，缺乏统一整理的归属感。</p>
                        </div>
                    </li>
                    <li className="flex gap-4">
                         <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-gray-400">
                             <Frown size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-700">工具缺失</h4>
                            <p className="text-sm text-gray-500 mt-1">
                                <span className="line-through opacity-50">备忘录</span> = 太简陋，无法“晒”。<br/>
                                <span className="line-through opacity-50">Notion</span> = 门槛太高，操作繁琐。
                            </p>
                        </div>
                    </li>
                </ul>
                <div className="mt-8 p-4 bg-white rounded-xl shadow-clay-card border border-orange-100">
                    <p className="text-center font-bold text-brand-dark">
                        核心机会点：<span className="text-primary-green-dark">比备忘录更美，比笔记更轻</span>
                    </p>
                </div>
            </div>
        </div>
    </div>
  );
};