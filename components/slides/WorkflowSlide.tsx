import React from 'react';
import { SlideProps } from '../../types';
import { Palette, Code, Sparkles } from 'lucide-react';

export const WorkflowSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-16 bg-white flex flex-col items-center justify-center transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        <h2 className="text-3xl font-bold text-brand-dark mb-16 flex items-center gap-3">
            <div className="w-2 h-8 bg-brand-dark rounded-full"></div>
            我的工作流
        </h2>

        <div className="flex gap-16 w-full max-w-4xl justify-center">
            
            {/* Stitch - UI Design */}
            <div className="flex-1 bg-white rounded-3xl p-10 shadow-clay-card flex flex-col items-center text-center border border-gray-50 transform hover:-translate-y-2 transition-transform duration-300 group">
                <div className="w-24 h-24 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform">
                    <Palette size={48} />
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-2">UI 设计</h3>
                <div className="h-1.5 w-12 bg-pink-200 rounded-full mb-8"></div>
                <div className="text-xl font-bold text-pink-600 bg-pink-50 px-8 py-3 rounded-xl shadow-sm border border-pink-100">
                    Stitch
                </div>
                <p className="text-sm text-gray-400 mt-6 font-medium">
                    界面视觉 / 交互原型
                </p>
            </div>

            {/* Google AI Studio - Frontend */}
            <div className="flex-1 bg-white rounded-3xl p-10 shadow-clay-card flex flex-col items-center text-center border border-gray-50 transform hover:-translate-y-2 transition-transform duration-300 group">
                <div className="w-24 h-24 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform">
                    <Code size={48} />
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-2">前端 App</h3>
                <div className="h-1.5 w-12 bg-blue-200 rounded-full mb-6"></div>
                
                <div className="flex flex-col gap-3 w-full">
                    <div className="text-xl font-bold text-blue-600 bg-blue-50 px-8 py-3 rounded-xl shadow-sm border border-blue-100">
                        Google AI Studio
                    </div>
                    
                    <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-50 to-blue-50 py-2 rounded-lg border border-purple-100">
                        <Sparkles size={14} className="text-purple-600" />
                        <span className="text-xs font-bold text-purple-700">Model: Gemini 3 Flash</span>
                    </div>
                </div>

                <p className="text-sm text-gray-400 mt-6 font-medium">
                    代码生成 / 逻辑实现
                </p>
            </div>

        </div>
    </div>
  );
};