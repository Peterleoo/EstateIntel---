
import React from 'react';
import { Bell, ChevronRight, TrendingUp, Target, ClipboardList } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../services/mockData';
import { ViewState } from '../types';

interface AgentWorkbenchProps {
    onChangeView: (view: any) => void;
}

const AgentWorkbench: React.FC<AgentWorkbenchProps> = ({ onChangeView }) => {
  const unreadCount = MOCK_NOTIFICATIONS.filter(n => !n.isRead).length;

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-white sticky top-0 z-10 shadow-sm border-b border-gray-100">
        <div>
           <h1 className="text-xl font-bold text-gray-800">工作台</h1>
           <p className="text-xs text-gray-500">今日目标：跟进 5 套异动房源</p>
        </div>
        <div 
            className="relative cursor-pointer" 
            onClick={() => onChangeView(ViewState.NOTIFICATIONS)}
        >
            <Bell className="text-gray-600" size={24} />
            {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full text-white text-[10px] flex items-center justify-center border-2 border-white">
                    {unreadCount}
                </span>
            )}
        </div>
      </div>

      {/* Daily Brief Card */}
      <div className="px-4">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-5 text-white shadow-lg shadow-indigo-900/20">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h2 className="text-sm font-medium text-indigo-100 mb-1">今日数据简报</h2>
                    <div className="text-2xl font-bold">10月27日 周五</div>
                </div>
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <TrendingUp size={20} />
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                    <div className="text-xs text-indigo-200 mb-1">情报发现</div>
                    <div className="text-xl font-bold">12 <span className="text-xs font-normal opacity-70">条</span></div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                    <div className="text-xs text-indigo-200 mb-1">已转录入</div>
                    <div className="text-xl font-bold">3 <span className="text-xs font-normal opacity-70">套</span></div>
                </div>
            </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4">
          <h3 className="font-bold text-gray-800 mb-3 text-sm">常用功能</h3>
          <div className="grid grid-cols-2 gap-3">
              <button onClick={() => onChangeView(ViewState.INTELLIGENCE)} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
                      <Target size={20} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">P0 级预警</span>
              </button>
              <button onClick={() => onChangeView(ViewState.GAP_DISCOVERY)} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                      <ClipboardList size={20} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">拓盘任务</span>
              </button>
          </div>
      </div>

      {/* Recent Activity List */}
      <div className="px-4">
          <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-gray-800 text-sm">最近动态</h3>
              <span className="text-xs text-gray-400 flex items-center">查看全部 <ChevronRight size={12} /></span>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              {[1,2,3].map(i => (
                  <div key={i} className="p-4 border-b border-gray-50 flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5"></div>
                      <div>
                          <div className="text-sm text-gray-800">您关注的 <span className="font-bold">北辰三角洲</span> 有一套新上房源</div>
                          <div className="text-xs text-gray-400 mt-1">10分钟前</div>
                      </div>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default AgentWorkbench;
