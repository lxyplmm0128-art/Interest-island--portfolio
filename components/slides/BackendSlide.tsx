import React from 'react';
import { SlideProps } from '../../types';
import { Server, Settings, ShieldAlert, Rocket, Search } from 'lucide-react';

export const BackendSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-16 bg-gray-50 flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        <h2 className="text-3xl font-bold text-brand-dark mb-12 flex items-center gap-3">
            <div className="w-2 h-8 bg-brand-gray rounded-full"></div>
            中后台、运营与安全
        </h2>

        <div className="grid grid-cols-3 gap-8 h-full pb-8">
            
            {/* Backend Column */}
            <div className="bg-white rounded-3xl p-8 shadow-clay-card flex flex-col">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 mb-6">
                    <Settings size={24} />
                </div>
                <h3 className="text-xl font-black text-gray-800 mb-6 border-b border-gray-100 pb-4">中后台需求</h3>
                <ul className="space-y-4 flex-1">
                    <li className="flex gap-3">
                         <div className="mt-1 w-2 h-2 rounded-full bg-blue-400"></div>
                         <div>
                             <strong className="block text-gray-700 text-sm">标签库管理</strong>
                             <span className="text-xs text-gray-400">运营配置推荐标签库，支持热度排序。</span>
                         </div>
                    </li>
                    <li className="flex gap-3">
                         <div className="mt-1 w-2 h-2 rounded-full bg-blue-400"></div>
                         <div>
                             <strong className="block text-gray-700 text-sm">模版配置中心</strong>
                             <span className="text-xs text-gray-400">支持背景图、CSS样式动态下发，支持节日限定模版上下架。</span>
                         </div>
                    </li>
                    <li className="flex gap-3">
                         <div className="mt-1 w-2 h-2 rounded-full bg-blue-400"></div>
                         <div>
                             <strong className="block text-gray-700 text-sm">敏感词库</strong>
                             <span className="text-xs text-gray-400">维护违禁词列表（政治/色情/暴力）。</span>
                         </div>
                    </li>
                </ul>
            </div>

            {/* Ops Column */}
            <div className="bg-white rounded-3xl p-8 shadow-clay-card flex flex-col">
                 <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
                    <Rocket size={24} />
                </div>
                <h3 className="text-xl font-black text-gray-800 mb-6 border-b border-gray-100 pb-4">运营要求</h3>
                <ul className="space-y-4 flex-1">
                    <li className="flex gap-3">
                         <div className="mt-1 w-2 h-2 rounded-full bg-green-400"></div>
                         <div>
                             <strong className="block text-gray-700 text-sm">冷启动内容</strong>
                             <span className="text-xs text-gray-400">预埋20+大类，500+热门标签（涵盖大众及垂直小众）。</span>
                         </div>
                    </li>
                    <li className="flex gap-3">
                         <div className="mt-1 w-2 h-2 rounded-full bg-green-400"></div>
                         <div>
                             <strong className="block text-gray-700 text-sm">精美示例数据</strong>
                             <span className="text-xs text-gray-400">新用户默认卡片需具有感染力，如“我的2026精神避难所”。</span>
                         </div>
                    </li>
                </ul>
            </div>

            {/* Security Column */}
            <div className="bg-white rounded-3xl p-8 shadow-clay-card flex flex-col border border-red-50">
                 <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-6">
                    <ShieldAlert size={24} />
                </div>
                <h3 className="text-xl font-black text-gray-800 mb-6 border-b border-gray-100 pb-4">安全风险</h3>
                <ul className="space-y-4 flex-1">
                    <li className="flex gap-3">
                         <div className="mt-1 w-2 h-2 rounded-full bg-red-400"></div>
                         <div>
                             <strong className="block text-gray-700 text-sm">内容合规 (文本)</strong>
                             <span className="text-xs text-gray-400">自定义输入文本必须经过API敏感词过滤。</span>
                         </div>
                    </li>
                    <li className="flex gap-3">
                         <div className="mt-1 w-2 h-2 rounded-full bg-red-400"></div>
                         <div>
                             <strong className="block text-gray-700 text-sm">图片审核 (图片)</strong>
                             <span className="text-xs text-gray-400">若支持上传图片，需接入鉴黄/鉴暴服务。</span>
                         </div>
                    </li>
                </ul>
            </div>

        </div>
    </div>
  );
};