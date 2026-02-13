import React from 'react';
import { SlideProps } from '../../types';
import { Zap, Palette, Gamepad2, Target } from 'lucide-react';

export const GoalsSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-16 bg-gradient-to-br from-white to-gray-50 flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
      
      <div className="flex justify-between items-end mb-8">
        <h2 className="text-3xl font-bold text-brand-dark flex items-center gap-3">
            <div className="w-2 h-8 bg-primary-pink rounded-full"></div>
            需求目标与核心体验
        </h2>
      </div>

      {/* Business Goals - Moved to Top */}
      <div className="bg-white rounded-2xl p-8 shadow-clay-card border border-gray-100 mb-10 flex items-center justify-between relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-dark"></div>
            <div className="flex-1 pr-8">
                <div className="flex items-center gap-3 mb-3">
                    <Target className="text-primary-pink" size={24} />
                    <h3 className="text-xl font-bold text-gray-800">业务目标</h3>
                </div>
                <p className="text-gray-600 text-lg">
                    验证<span className="font-bold text-brand-dark">“梳理兴趣”</span>到<span className="font-bold text-brand-dark">“卡片分享”</span>的闭环。
                </p>
            </div>
            
            <div className="h-16 w-px bg-gray-100 mx-8"></div>

            <div className="flex gap-16">
                <div className="flex flex-col items-start min-w-[120px]">
                     <span className="text-xs text-gray-400 font-bold tracking-wide mb-1">核心指标 1</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-brand-dark">页面 UV</span>
                    </div>
                </div>
                 <div className="flex flex-col items-start min-w-[120px]">
                    <span className="text-xs text-gray-400 font-bold tracking-wide mb-1">核心指标 2</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-primary-green-dark">卡片分享率</span>
                    </div>
                </div>
            </div>
      </div>

      {/* 3 Core Experience Cards */}
      <div className="grid grid-cols-3 gap-8 flex-1 min-h-0">
        {/* FAST */}
        <div className="bg-white p-6 rounded-3xl shadow-clay-card flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300 border border-white">
            <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4 shadow-inner">
                <Zap size={28} />
            </div>
            <h3 className="text-xl font-black text-gray-800 mb-2">快</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
                用户能在 <span className="font-bold text-blue-500">60 秒</span> 内完成从 0 到 1 的兴趣清单整理。
            </p>
        </div>

        {/* BEAUTIFUL */}
        <div className="bg-white p-6 rounded-3xl shadow-clay-card flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden border border-white">
             <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-primary-pink to-purple-400"></div>
            <div className="w-14 h-14 bg-pink-50 text-primary-pink rounded-2xl flex items-center justify-center mb-4 shadow-inner">
                <Palette size={28} />
            </div>
            <h3 className="text-xl font-black text-gray-800 mb-2">美</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
                生成的分享卡片具有高视觉吸引力，直接激发<span className="font-bold text-primary-pink">转发欲</span>。
            </p>
        </div>

        {/* PLAYFUL */}
        <div className="bg-white p-6 rounded-3xl shadow-clay-card flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300 border border-white">
            <div className="w-14 h-14 bg-green-50 text-primary-green-dark rounded-2xl flex items-center justify-center mb-4 shadow-inner">
                <Gamepad2 size={28} />
            </div>
            <h3 className="text-xl font-black text-gray-800 mb-2">玩</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
                记录兴趣可获得成就并体现在视觉上，具有<span className="font-bold text-primary-green-dark">可玩性</span>。
            </p>
        </div>
      </div>

    </div>
  );
};