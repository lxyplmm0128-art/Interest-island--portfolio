import React from 'react';
import { SlideProps } from '../../types';
import { Hammer } from 'lucide-react';

export const FeatureOrganizeSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-12 bg-white flex items-center justify-between gap-12 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Left: Product Image */}
        <div className="w-1/2 h-full bg-purple-50/30 rounded-3xl shadow-clay-card relative overflow-hidden border border-gray-100 group flex items-center justify-center p-4">
             <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full z-10 shadow-sm">
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">界面展示</span>
            </div>
            <img 
                src="https://0213-lxy-1.oss-cn-hangzhou.aliyuncs.com/image%20%281%29.png" 
                alt="整理-建设岛屿" 
                className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
            />
        </div>

        {/* Right: Description */}
        <div className="w-1/2 flex flex-col justify-center space-y-8 pr-4">
            <div>
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                        <Hammer size={24} />
                    </div>
                    <span className="text-sm font-bold text-purple-600 uppercase tracking-wide">核心功能 02</span>
                </div>
                <h2 className="text-4xl font-black text-brand-dark mb-6">整理兴趣</h2>
                <p className="text-xl text-gray-500 leading-relaxed font-light">
                    沉浸式气泡交互，在建设岛屿的过程中完成整理。
                </p>
            </div>

            <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h4 className="text-lg font-bold text-brand-dark mb-2">零门槛操作</h4>
                    <p className="text-gray-600">
                        气泡点击<span className="font-bold text-purple-600">即点即选</span>，告别繁琐的文字输入。
                    </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h4 className="text-lg font-bold text-brand-dark mb-2">同步建设</h4>
                    <p className="text-gray-600">
                        清单完善与<span className="font-bold text-purple-600">岛屿进化</span>同步进行，整理更有趣。
                    </p>
                </div>
            </div>
        </div>

    </div>
  );
};