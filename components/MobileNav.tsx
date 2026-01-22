import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, Radar, LineChart, Home } from 'lucide-react';

interface MobileNavProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ currentView, onChangeView }) => {
  const items = [
    { id: ViewState.INTELLIGENCE, label: '情报', icon: <Radar size={20} /> },
    { id: ViewState.GAP_DISCOVERY, label: '拓盘', icon: <LayoutDashboard size={20} /> },
    { id: ViewState.COMPETITIVENESS, label: '控盘', icon: <LineChart size={20} /> },
    { id: ViewState.WORKBENCH, label: '工作台', icon: <Home size={20} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2 flex justify-between items-center z-50 max-w-md mx-auto shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onChangeView(item.id)}
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${
            currentView === item.id ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          {item.icon}
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default MobileNav;