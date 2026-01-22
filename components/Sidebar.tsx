import React from 'react';
import { ViewState, UserRole } from '../types';
import { LayoutDashboard, Radar, LineChart, Settings, LogOut, PieChart } from 'lucide-react';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  role: UserRole;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, role }) => {
  // Only for PC / Manager view
  const menuItems = [
    { id: ViewState.DASHBOARD, label: '数据大屏', icon: <PieChart size={20} /> },
    { id: ViewState.STRATEGY, label: '策略引擎', icon: <Settings size={20} /> },
    { id: ViewState.INTELLIGENCE, label: '情报监控', icon: <Radar size={20} /> },
    { id: ViewState.GAP_DISCOVERY, label: '房源拓盘', icon: <LayoutDashboard size={20} /> },
    { id: ViewState.COMPETITIVENESS, label: '控盘分析', icon: <LineChart size={20} /> },
  ];

  return (
    <div className="w-64 bg-gray-900 text-gray-300 h-screen flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <span className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">E</span>
          EstateIntel
        </h1>
        <p className="text-xs text-gray-500 mt-2">总部管理后台</p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              currentView === item.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
                : 'hover:bg-gray-800 hover:text-white'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-rose-400 hover:text-rose-300 transition-colors mt-2">
            <LogOut size={18} /> 退出系统
        </button>
      </div>
      
      <div className="p-4 text-xs text-gray-600 text-center">
        v2.1.0 Enterprise
      </div>
    </div>
  );
};

export default Sidebar;