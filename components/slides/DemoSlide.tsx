import React from 'react';
import { SlideProps } from '../../types';
import { ExternalLink, Github } from 'lucide-react';

export const DemoSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-island-sky to-white relative overflow-hidden transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Decorative Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-primary-green/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 bg-primary-pink/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="z-10 text-center space-y-8 max-w-4xl px-8 flex flex-col items-center">
        
        <h2 className="text-5xl font-black text-brand-dark mb-4">
          感谢观看
        </h2>
        
        <p className="text-xl text-gray-500 font-light max-w-2xl">
           Interest Island 现已上线，欢迎立即体验打造您的专属岛屿。
        </p>

        <div className="flex gap-6">
            <a 
                href="https://interest-island-28om.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-4 bg-brand-dark text-white px-8 py-4 rounded-full text-lg font-bold shadow-clay-btn hover:bg-gray-800 transition-all hover:scale-105 active:scale-95"
            >
                <span>立即体验 Demo</span>
                <div className="bg-white/20 p-2 rounded-full group-hover:bg-primary-green group-hover:text-brand-dark transition-colors">
                    <ExternalLink size={20} />
                </div>
                
                {/* Ripple effect container */}
                <span className="absolute -inset-2 rounded-full border-2 border-primary-green opacity-0 group-hover:opacity-100 group-hover:animate-ping pointer-events-none"></span>
            </a>

            <a 
                href="https://github.com/lxyplmm0128-art/Interest-island.git" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-4 bg-white text-brand-dark px-8 py-4 rounded-full text-lg font-bold shadow-clay-card border border-white hover:bg-gray-50 transition-all hover:scale-105 active:scale-95"
            >
                <span>GitHub 源码</span>
                <div className="bg-gray-100 p-2 rounded-full group-hover:bg-gray-200 transition-colors">
                    <Github size={20} />
                </div>
            </a>
        </div>

        <div className="mt-8 flex flex-col gap-2 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-white shadow-sm">
             <p className="text-sm text-gray-400 font-mono select-all cursor-pointer hover:text-brand-dark transition-colors">
                Demo: https://interest-island-28om.vercel.app/
             </p>
             <p className="text-sm text-gray-400 font-mono select-all cursor-pointer hover:text-brand-dark transition-colors">
                Code: https://github.com/lxyplmm0128-art/Interest-island.git
             </p>
        </div>
        
      </div>
    </div>
  );
};