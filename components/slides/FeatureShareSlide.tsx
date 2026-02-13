import React from 'react';
import { SlideProps } from '../../types';
import { Share2 } from 'lucide-react';

export const FeatureShareSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-12 bg-white flex items-center justify-between gap-12 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Left: Product Image */}
        <div className="w-1/2 h-full bg-pink-50/30 rounded-3xl shadow-clay-card relative overflow-hidden border border-gray-100 group flex items-center justify-center p-4">
             <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full z-10 shadow-sm">
                <span className="text-xs font-bold text-pink-600 uppercase tracking-wide">界面展示</span>
            </div>
            <img 
                src="https://0213-lxy-2.oss-cn-hangzhou.aliyuncs.com/image%20%284%29.png" 
                alt="分享-社交名片" 
                className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
            />
        </div>

        {/* Right: Description */}
        <div className="w-1/2 flex flex-col justify-center space-y-8 pr-4">
            <div>
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center text-pink-500">
                        <Share2 size={24} />
                    </div>
                    <span className="text-sm font-bold text-pink-500 uppercase tracking-wide">核心功能 04</span>
                </div>
                <h2 className="text-4xl font-black text-brand-dark mb-6">分享卡片</h2>
                <p className="text-xl text-gray-500 leading-relaxed font-light">
                    一键生成高颜值兴趣名片，寻找精神同好。
                </p>
            </div>

            <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h4 className="text-lg font-bold text-brand-dark mb-2">社交货币</h4>
                    <p className="text-gray-600">
                        适配主流社媒尺寸，以<span className="font-bold text-pink-500">视觉吸引力</span>驱动自然裂变。
                    </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h4 className="text-lg font-bold text-brand-dark mb-2">深度广度并存</h4>
                    <p className="text-gray-600">
                        底部<span className="font-bold text-pink-500">岛屿</span>展广度，顶部<span className="font-bold text-pink-500">勋章</span>展深度。
                    </p>
                </div>
            </div>
        </div>

    </div>
  );
};