import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface SlideFrameProps {
  children: React.ReactNode;
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({ 
  children, 
  currentSlide, 
  totalSlides, 
  onNext, 
  onPrev 
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
      {/* PPT Container - Aspect Ratio 16:9 */}
      <div className="relative w-full max-w-6xl aspect-video bg-white rounded-3xl shadow-clay-card overflow-hidden flex flex-col">
        
        {/* Content Area */}
        <div className="flex-1 relative overflow-hidden">
            {children}
        </div>

        {/* Footer / Progress Bar */}
        <div className="h-12 bg-gray-50 flex items-center justify-between px-6 border-t border-gray-100">
            <span className="text-xs font-bold text-gray-400 tracking-wider">兴趣清单生成器 // 产品需求文档</span>
            
            <div className="flex items-center gap-4">
                 <span className="text-xs text-gray-400">
                    {currentSlide + 1} / {totalSlides}
                </span>
                <div className="flex gap-2">
                    <button 
                        onClick={onPrev}
                        disabled={currentSlide === 0}
                        className="p-1 rounded-full hover:bg-gray-200 disabled:opacity-30 transition-colors"
                    >
                        <ArrowLeft size={16} className="text-gray-600" />
                    </button>
                    <button 
                        onClick={onNext}
                        disabled={currentSlide === totalSlides - 1}
                        className="p-1 rounded-full hover:bg-gray-200 disabled:opacity-30 transition-colors"
                    >
                        <ArrowRight size={16} className="text-gray-600" />
                    </button>
                </div>
            </div>
        </div>
        
        {/* Progress Line */}
        <div className="absolute bottom-0 left-0 h-1 bg-primary-green transition-all duration-500 ease-in-out" 
             style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }} 
        />
      </div>

      <div className="mt-6 text-gray-400 text-sm flex gap-4">
        <span>按 ← / → 键切换页面</span>
      </div>
    </div>
  );
};