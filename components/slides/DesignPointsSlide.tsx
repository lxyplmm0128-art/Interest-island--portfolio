import React from 'react';
import { SlideProps } from '../../types';
import { Sprout, Hammer, Clock, Share2 } from 'lucide-react';

export const DesignPointsSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-10 bg-[#f8fafc] flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        <div className="flex justify-between items-center mb-10 px-4">
            <h2 className="text-3xl font-black text-brand-dark flex items-center gap-3">
                <div className="w-2 h-8 bg-teal-tree rounded-full"></div>
                核心功能概览
                <span className="text-sm font-bold text-gray-400 ml-4 border-l pl-4 border-gray-200 uppercase tracking-widest">Core Features</span>
            </h2>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-10 flex-1 px-4 pb-10">
            
            {/* 1. Homepage */}
            <div className="bg-white rounded-[2rem] p-6 shadow-clay-card flex items-center gap-6 group hover:bg-teal-50/30 transition-all duration-300 border border-white/80">
                <div className="w-28 h-40 bg-island-sky/30 rounded-2xl relative overflow-hidden flex-shrink-0 border border-gray-100 shadow-inner p-1.5">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                        <img 
                            src="https://0213-lxy.oss-cn-hangzhou.aliyuncs.com/image.png" 
                            alt="首页" 
                            className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="p-1.5 bg-teal-100 text-teal-600 rounded-lg">
                            <Sprout size={18} />
                        </div>
                        <h3 className="text-xl font-black text-gray-800 tracking-tight">首页</h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">
                        将清单转化为<span className="text-teal-600">视觉岛屿</span>，随兴趣增加实时生长植被。
                    </p>
                </div>
            </div>

            {/* 2. Organizing */}
            <div className="bg-white rounded-[2rem] p-6 shadow-clay-card flex items-center gap-6 group hover:bg-purple-50/30 transition-all duration-300 border border-white/80">
                <div className="w-28 h-40 bg-purple-50 rounded-2xl relative overflow-hidden flex-shrink-0 border border-gray-100 shadow-inner p-1.5">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                        <img 
                            src="https://0213-lxy-1.oss-cn-hangzhou.aliyuncs.com/image%20%281%29.png" 
                            alt="整理兴趣" 
                            className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="p-1.5 bg-purple-100 text-purple-600 rounded-lg">
                            <Hammer size={18} />
                        </div>
                        <h3 className="text-xl font-black text-gray-800 tracking-tight">整理兴趣</h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">
                        沉浸式气泡点选，在<span className="text-purple-600">建设岛屿</span>的过程中轻松整理清单。
                    </p>
                </div>
            </div>

            {/* 3. Record */}
            <div className="bg-white rounded-[2rem] p-6 shadow-clay-card flex items-center gap-6 group hover:bg-orange-50/30 transition-all duration-300 border border-white/80">
                <div className="w-28 h-40 bg-orange-50 rounded-2xl relative overflow-hidden flex-shrink-0 border border-gray-100 shadow-inner p-1.5 flex gap-1">
                    <div className="w-1/2 h-full rounded-lg overflow-hidden bg-white">
                        <img 
                            src="https://0213-lxy-2.oss-cn-hangzhou.aliyuncs.com/image%20%282%29.png" 
                            alt="记录1" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="w-1/2 h-full rounded-lg overflow-hidden bg-white">
                        <img 
                            src="https://0213-lxy-2.oss-cn-hangzhou.aliyuncs.com/image%20%283%29.png" 
                            alt="记录2" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="p-1.5 bg-orange-100 text-orange-600 rounded-lg">
                            <Clock size={18} />
                        </div>
                        <h3 className="text-xl font-black text-gray-800 tracking-tight">兴趣记录</h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">
                        量化热爱时光，自动解锁<span className="text-orange-600">里程碑勋章</span>，沉淀情感资产。
                    </p>
                </div>
            </div>

            {/* 4. Share */}
            <div className="bg-white rounded-[2rem] p-6 shadow-clay-card flex items-center gap-6 group hover:bg-pink-50/30 transition-all duration-300 border border-white/80">
                <div className="w-28 h-40 bg-pink-50 rounded-2xl relative overflow-hidden flex-shrink-0 border border-gray-100 shadow-inner p-1.5">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                        <img 
                            src="https://0213-lxy-2.oss-cn-hangzhou.aliyuncs.com/image%20%284%29.png" 
                            alt="分享卡片" 
                            className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="p-1.5 bg-pink-100 text-pink-500 rounded-lg">
                            <Share2 size={18} />
                        </div>
                        <h3 className="text-xl font-black text-gray-800 tracking-tight">分享卡片</h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">
                        一键生成高颜值<span className="text-pink-500">兴趣名片</span>，以视觉驱动社交自然裂变。
                    </p>
                </div>
            </div>

        </div>
    </div>
  );
};