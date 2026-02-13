import React from 'react';
import { SlideProps } from '../../types';
import { Sparkles, Map, Layout } from 'lucide-react';

export const CoverSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-island-sky to-white relative overflow-hidden transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-primary-green/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-primary-pink/20 rounded-full blur-3xl animate-pulse delay-700" />

      <div className="z-10 text-center space-y-4 max-w-3xl px-8">
        
        {/* Changed: Interest Island moved up and smaller */}
        <span className="block text-3xl font-bold text-primary-green tracking-wider">兴趣岛</span>
        
        <h1 className="text-6xl font-black text-brand-dark tracking-tight leading-tight mb-6">
          兴趣清单生成器
        </h1>
        
        {/* Changed: Removed periods */}
        <p className="text-2xl text-gray-500 font-light">
           比备忘录更美，比笔记更轻<br/>
           <span className="text-lg mt-2 block opacity-80">打造属于你的视觉兴趣岛屿</span>
        </p>

        <div className="flex justify-center gap-12 mt-16">
            {/* Added: Interest Organization */}
            <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-clay-card flex items-center justify-center text-purple-500 transform hover:-translate-y-1 transition-transform">
                    <Layout size={28} />
                </div>
                <span className="text-sm font-bold text-gray-400">兴趣整理</span>
            </div>

            <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-clay-card flex items-center justify-center text-teal-tree transform hover:-translate-y-1 transition-transform">
                    <Map size={28} />
                </div>
                <span className="text-sm font-bold text-gray-400">视觉化</span>
            </div>
             <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-clay-card flex items-center justify-center text-primary-pink transform hover:-translate-y-1 transition-transform">
                    <Sparkles size={28} />
                </div>
                <span className="text-sm font-bold text-gray-400">社交分享</span>
            </div>
        </div>
      </div>
    </div>
  );
};