import React from 'react';
import { SlideProps } from '../../types';
import { Users, ShoppingBag, Wand2, Link } from 'lucide-react';

export const NextStepsSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`w-full h-full p-12 bg-white flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
        
        <h2 className="text-3xl font-bold text-brand-dark mb-8 flex items-center gap-3">
            <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
            下一步计划
        </h2>

        <div className="grid grid-cols-2 grid-rows-2 gap-6 flex-1 min-h-0">
            {/* Phase 2: Social */}
            <div className="bg-blue-50 rounded-3xl p-6 border border-blue-100 flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                     <Users size={100} />
                </div>
                <div className="flex items-center gap-4 mb-4 z-10">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-500 shadow-sm">
                        <Users size={20} />
                    </div>
                    <div>
                        <span className="text-xs font-bold text-blue-400 uppercase tracking-wide block">Phase 2</span>
                        <h3 className="text-xl font-black text-gray-800">社交互动</h3>
                    </div>
                </div>
                
                <ul className="space-y-2 z-10 relative flex-1">
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"></span>
                        <span>好友串门：访问好友的岛屿，留言或浇水。</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"></span>
                        <span>岛屿群落：基于兴趣标签自动聚类，发现同好岛屿群。</span>
                    </li>
                </ul>
            </div>

            {/* Phase 3: Commercial */}
            <div className="bg-purple-50 rounded-3xl p-6 border border-purple-100 flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                     <ShoppingBag size={100} />
                </div>
                <div className="flex items-center gap-4 mb-4 z-10">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-purple-500 shadow-sm">
                        <ShoppingBag size={20} />
                    </div>
                    <div>
                         <span className="text-xs font-bold text-purple-400 uppercase tracking-wide block">Phase 3</span>
                        <h3 className="text-xl font-black text-gray-800">商业化探索</h3>
                    </div>
                </div>

                <ul className="space-y-2 z-10 relative flex-1">
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0"></span>
                        <span>品牌岛屿：与潮玩IP联名，推出限定装饰物。</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0"></span>
                        <span>实物兑换：勋章成就可兑换千岛App内的优惠券或实物周边。</span>
                    </li>
                </ul>
            </div>

            {/* Tech: AI */}
            <div className="bg-teal-50 rounded-3xl p-6 border border-teal-100 flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                     <Wand2 size={100} />
                </div>
                 <div className="flex items-center gap-4 mb-4 z-10">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-teal-600 shadow-sm">
                        <Wand2 size={20} />
                    </div>
                     <div>
                        <span className="text-xs font-bold text-teal-600 uppercase tracking-wide block">Tech Upgrade</span>
                        <h3 className="text-xl font-black text-gray-800">AIGC 赋能</h3>
                    </div>
                </div>

                <ul className="space-y-2 z-10 relative flex-1">
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0"></span>
                        <span>个性化资产：根据用户描述，AI生成独一无二的岛屿建筑。</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0"></span>
                        <span>智能推荐：基于现有兴趣图谱，AI推荐潜在感兴趣的领域。</span>
                    </li>
                </ul>
            </div>

             {/* Integration: Ecosystem */}
             <div className="bg-orange-50 rounded-3xl p-6 border border-orange-100 flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                     <Link size={100} />
                </div>
                 <div className="flex items-center gap-4 mb-4 z-10">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-orange-600 shadow-sm">
                        <Link size={20} />
                    </div>
                     <div>
                        <span className="text-xs font-bold text-orange-600 uppercase tracking-wide block">Ecosystem</span>
                        <h3 className="text-xl font-black text-gray-800">生态互通</h3>
                    </div>
                </div>

                <ul className="space-y-2 z-10 relative flex-1">
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0"></span>
                        <span>双向联通：与千岛 App 社区深度集成，实现数据互通。</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0"></span>
                        <span>自动记录：用户在千岛加入“兴趣岛”后，清单自动同步并生成对应岛屿。</span>
                    </li>
                </ul>
            </div>

        </div>
    </div>
  );
};