import React from 'react';
import { SlideProps } from '../../types';
import { Sprout } from 'lucide-react';

export const FeatureHomeSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-12 bg-white flex items-center justify-between gap-12 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Left: Product Image */}
        <div className="w-1/2 h-full bg-island-sky/20 rounded-3xl shadow-clay-card relative overflow-hidden border border-gray-100 group flex items-center justify-center p-4">
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full z-10 shadow-sm">
                <span className="text-xs font-bold text-teal-600 uppercase tracking-wide">界面展示</span>
            </div>
            <img 
                src="https://0213-lxy.oss-cn-hangzhou.aliyuncs.com/image.png" 
                alt="首页-植物生长" 
                className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
            />
        </div>

        {/* Right: Description */}
        <div className="w-1/2 flex flex-col justify-center space-y-8 pr-4">
            <div>
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                        <Sprout size={24} />
                    </div>
                    <span className="text-sm font-bold text-teal-600 uppercase tracking-wide">核心功能 01</span>
                </div>
                <h2 className="text-4xl font-black text-brand-dark mb-6">首页</h2>
                <p className="text-xl text-gray-500 leading-relaxed font-light">
                    兴趣清单可视化为生态岛屿，随兴趣增加实时生长。
                </p>
            </div>

            <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h4 className="text-lg font-bold text-brand-dark mb-2">岛屿生长</h4>
                    <p className="text-gray-600">
                        一级兴趣生成岛屿，二级兴趣触发<span className="font-bold text-teal-600">植被演化</span>。
                    </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h4 className="text-lg font-bold text-brand-dark mb-2">即时反馈</h4>
                    <p className="text-gray-600">
                        植被繁茂度直观反映兴趣广度，给予用户<span className="font-bold text-teal-600">成就感</span>。
                    </p>
                </div>
            </div>
        </div>

    </div>
  );
};