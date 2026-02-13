import React from 'react';
import { SlideProps } from '../../types';
import { Clock } from 'lucide-react';

export const FeatureRecordSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-12 bg-white flex items-center justify-between gap-12 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Left: Product Images (Split View) */}
        <div className="w-1/2 h-full bg-orange-50/30 rounded-3xl shadow-clay-card relative overflow-hidden border border-gray-100 group flex flex-col p-4 gap-4">
             <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full z-10 shadow-sm">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">界面展示</span>
            </div>
            <div className="flex-1 overflow-hidden flex items-center justify-center">
                 <img 
                    src="https://0213-lxy-2.oss-cn-hangzhou.aliyuncs.com/image%20%282%29.png" 
                    alt="记录-里程碑1" 
                    className="h-full w-1/2 object-contain transform group-hover:scale-105 transition-transform duration-700"
                />
                 <img 
                    src="https://0213-lxy-2.oss-cn-hangzhou.aliyuncs.com/image%20%283%29.png" 
                    alt="记录-里程碑2" 
                    className="h-full w-1/2 object-contain transform group-hover:scale-105 transition-transform duration-700"
                />
            </div>
        </div>

        {/* Right: Description */}
        <div className="w-1/2 flex flex-col justify-center space-y-8 pr-4">
            <div>
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                        <Clock size={24} />
                    </div>
                    <span className="text-sm font-bold text-orange-600 uppercase tracking-wide">核心功能 03</span>
                </div>
                <h2 className="text-4xl font-black text-brand-dark mb-6">兴趣记录</h2>
                <p className="text-xl text-gray-500 leading-relaxed font-light">
                    量化热爱时光，见证每一个兴趣里程碑。
                </p>
            </div>

            <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h4 className="text-lg font-bold text-brand-dark mb-2">多维数据</h4>
                    <p className="text-gray-600">
                        记录<span className="font-bold text-orange-600">入坑时间</span>与投入时长，量化热爱深度。
                    </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h4 className="text-lg font-bold text-brand-dark mb-2">勋章体系</h4>
                    <p className="text-gray-600">
                        达成目标自动解锁<span className="font-bold text-orange-600">高颜值勋章</span>，沉淀情感资产。
                    </p>
                </div>
            </div>
        </div>

    </div>
  );
};