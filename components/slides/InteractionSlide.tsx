import React from 'react';
import { SlideProps } from '../../types';
import { MousePointer2, Smartphone, Layout, Image } from 'lucide-react';

export const InteractionSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-16 bg-gradient-to-b from-white to-island-mint/30 flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        <h2 className="text-3xl font-bold text-brand-dark mb-8 flex items-center gap-3">
            <div className="w-2 h-8 bg-blue-400 rounded-full"></div>
            详细交互说明
        </h2>

        <div className="grid grid-cols-3 gap-8 h-full">
            {/* Visual Style Column */}
            <div className="col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-3xl shadow-clay-card border border-white/50 relative overflow-hidden">
                    <h3 className="text-lg font-black text-gray-800 mb-4 flex items-center gap-2">
                        <Smartphone size={20} className="text-teal-tree"/>
                        核心设计语言
                    </h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <span className="text-sm font-bold text-gray-600 block mb-1">软泥拟物风</span>
                            <p className="text-xs text-gray-500">
                                使用 <code>.clay-card</code> 和 <code>.clay-btn</code> 营造轻量、悬浮、可触摸的质感，降低用户心理负担。
                            </p>
                        </div>
                         <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <span className="text-sm font-bold text-gray-600 block mb-1">有机形态</span>
                            <p className="text-xs text-gray-500">
                                <code>.island-shape</code> 和 <code>border-radius: 45%...</code> 打造不规则的岛屿轮廓，拒绝生硬的网格。
                            </p>
                        </div>
                    </div>
                     {/* Visual Decor */}
                     <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-teal-tree/10 rounded-full blur-xl"></div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-clay-card border border-white/50">
                     <h3 className="text-lg font-black text-gray-800 mb-4">动效细节</h3>
                     <div className="flex flex-wrap gap-2">
                         <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-full border border-blue-100">悬浮动效</span>
                         <span className="px-3 py-1 bg-purple-50 text-purple-600 text-xs rounded-full border border-purple-100">萤火微光</span>
                         <span className="px-3 py-1 bg-green-50 text-green-600 text-xs rounded-full border border-green-100">呼吸文字</span>
                     </div>
                </div>
            </div>

            {/* Interaction Flows */}
            <div className="col-span-2 grid grid-rows-2 gap-6">
                
                {/* Row 1: Input & Organization */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex gap-6">
                    <div className="w-1/3 bg-gray-50 rounded-2xl flex items-center justify-center relative overflow-hidden">
                        {/* CSS Representation of the 'Island' */}
                         <div className="w-24 h-24 bg-primary-green/20 rounded-[40%] animate-pulse absolute"></div>
                         <MousePointer2 className="relative z-10 text-gray-400" />
                    </div>
                    <div className="flex-1">
                        <h4 className="text-xl font-bold text-gray-800 mb-2">沉浸式整理</h4>
                        <p className="text-sm text-gray-500 mb-4">
                            用户进入首页即看到悬浮的岛屿。点击“添加兴趣”时，采用 <code>.sticky-note</code> (便利贴) 或 <code>.clay-tile</code> (陶土块) 的形式，让整理过程具有类似“手账”的拼贴感。
                        </p>
                        <ul className="text-xs text-gray-500 space-y-1 list-disc list-inside">
                            <li>首页/引导：动态气泡引导点击。</li>
                            <li>结构化整理：通过标签库快速点选，所选兴趣实时“种”在岛上。</li>
                        </ul>
                    </div>
                </div>

                {/* Row 2: Generation & Share */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex gap-6">
                     <div className="w-1/3 bg-gray-50 rounded-2xl flex items-center justify-center relative">
                        <div className="w-20 h-24 bg-white shadow-lg rotate-3 border-4 border-white">
                            <div className="w-full h-2/3 bg-gray-200"></div>
                        </div>
                        <Image className="absolute -bottom-2 -right-2 text-gray-400 bg-white rounded-full p-1" />
                    </div>
                    <div className="flex-1">
                        <h4 className="text-xl font-bold text-gray-800 mb-2">视觉化产出</h4>
                        <p className="text-sm text-gray-500 mb-4">
                            根据用户数据生成 <code>.polaroid-frame</code> (拍立得) 风格卡片。
                        </p>
                        <ul className="text-xs text-gray-500 space-y-1 list-disc list-inside">
                            <li>丰富岛屿：兴趣越多，岛屿植被/建筑越丰富。</li>
                            <li>成就反馈：记录行为触发 <code>medal-clay</code> 勋章动效。</li>
                            <li>保存分享：一键生成高分辨率图片，适配朋友圈/小红书尺寸。</li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    </div>
  );
};