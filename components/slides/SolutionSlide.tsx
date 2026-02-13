import React from 'react';
import { SlideProps } from '../../types';
import { Flag, Star, BookOpen } from 'lucide-react';

export const SolutionSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-12 bg-white flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        <h2 className="text-3xl font-bold text-brand-dark mb-2 flex items-center gap-3">
            <div className="w-2 h-8 bg-teal-tree rounded-full"></div>
            方案概览 & 功能优先级
        </h2>
        
        <p className="text-gray-500 mb-6 text-lg">
             <span className="font-bold text-brand-dark">一句话概述：</span>结构化整理兴趣清单，养成视觉岛屿并分享卡片。
        </p>
        
        {/* Core Flow Visualization - Compact Version */}
        <div className="mb-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-4">核心流程</h3>
            <div className="relative grid grid-cols-4 gap-4">
                {/* Connecting Line */}
                <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-100 via-teal-100 to-pink-100 -z-10 rounded-full"></div>

                {/* Step 1 */}
                <div className="bg-white p-4 rounded-2xl shadow-clay-card border border-blue-50 relative">
                    <div className="flex items-center gap-3 mb-2">
                         <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-black text-sm">1</div>
                         <h3 className="font-bold text-gray-800 text-sm">引导与整理</h3>
                    </div>
                    <p className="text-xs text-gray-500">结构化选择一级/二级兴趣。</p>
                </div>

                {/* Step 2 */}
                <div className="bg-white p-4 rounded-2xl shadow-clay-card border border-teal-50 relative">
                     <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center font-black text-sm">2</div>
                        <h3 className="font-bold text-gray-800 text-sm">丰富兴趣岛屿</h3>
                    </div>
                    <p className="text-xs text-gray-500">增加兴趣养成视觉岛屿。</p>
                </div>

                {/* Step 3 */}
                <div className="bg-white p-4 rounded-2xl shadow-clay-card border border-purple-50 relative">
                     <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center font-black text-sm">3</div>
                        <h3 className="font-bold text-gray-800 text-sm">生成卡片</h3>
                    </div>
                    <p className="text-xs text-gray-500">展示兴趣广度和深度，形成社交裂变。</p>
                </div>

                {/* Step 4 */}
                <div className="bg-white p-4 rounded-2xl shadow-clay-card border border-pink-50 relative">
                     <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-pink-100 text-pink-600 rounded-lg flex items-center justify-center font-black text-sm">4</div>
                        <h3 className="font-bold text-gray-800 text-sm">随手记</h3>
                    </div>
                    <p className="text-xs text-gray-500">兴趣投入程度的轻量化记录。</p>
                </div>
            </div>
        </div>
        
        {/* Priority Grid */}
        <div className="flex-1 flex flex-col">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-4">功能规划</h3>
             <div className="grid grid-cols-3 gap-6 h-full">
                
                {/* P0 */}
                <div className="bg-red-50/50 rounded-2xl p-6 border border-red-100 flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-black shadow-sm shadow-red-200">P0 核心需求</div>
                        <Flag size={18} className="text-red-400"/>
                    </div>
                    <div className="mb-3">
                        <span className="text-xs font-bold text-red-800 uppercase opacity-60 block mb-1">核心目标</span>
                        <div className="text-lg font-bold text-gray-800">极速整理与分享</div>
                    </div>
                    <div className="mt-auto bg-white p-4 rounded-xl shadow-sm">
                        <span className="text-xs font-bold text-gray-400 uppercase block mb-2">关键功能点</span>
                        <ul className="text-sm text-gray-600 space-y-2">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5"></span>
                                兴趣灵感库（一键勾选）
                            </li>
                             <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5"></span>
                                双层结构管理（一级/二级）
                            </li>
                             <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5"></span>
                                卡片分享
                            </li>
                        </ul>
                    </div>
                </div>

                {/* P1 */}
                <div className="bg-orange-50/50 rounded-2xl p-6 border border-orange-100 flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-black shadow-sm shadow-orange-200">P1 差异化</div>
                        <Star size={18} className="text-orange-400"/>
                    </div>
                     <div className="mb-3">
                        <span className="text-xs font-bold text-orange-800 uppercase opacity-60 block mb-1">核心目标</span>
                        <div className="text-lg font-bold text-gray-800">收藏和养成</div>
                    </div>
                    <div className="mt-auto bg-white p-4 rounded-xl shadow-sm">
                        <span className="text-xs font-bold text-gray-400 uppercase block mb-2">关键功能点</span>
                        <ul className="text-sm text-gray-600 space-y-2">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5"></span>
                                动态群岛视觉生成
                            </li>
                             <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5"></span>
                                岛屿成长体系
                            </li>
                             <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5"></span>
                                兴趣等级体系
                            </li>
                        </ul>
                    </div>
                </div>

                {/* P2 */}
                <div className="bg-green-50/50 rounded-2xl p-6 border border-green-100 flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-teal-500 text-white px-3 py-1 rounded-full text-xs font-black shadow-sm shadow-teal-200">P2 内容沉淀</div>
                        <BookOpen size={18} className="text-teal-400"/>
                    </div>
                     <div className="mb-3">
                        <span className="text-xs font-bold text-teal-800 uppercase opacity-60 block mb-1">核心目标</span>
                        <div className="text-lg font-bold text-gray-800">兴趣深度记录</div>
                    </div>
                    <div className="mt-auto bg-white p-4 rounded-xl shadow-sm">
                        <span className="text-xs font-bold text-gray-400 uppercase block mb-2">关键功能点</span>
                        <ul className="text-sm text-gray-600 space-y-2">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5"></span>
                                入坑时间记录
                            </li>
                             <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5"></span>
                                成就勋章
                            </li>
                             <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5"></span>
                                图文手帐
                            </li>
                        </ul>
                    </div>
                </div>

             </div>
        </div>

    </div>
  );
};