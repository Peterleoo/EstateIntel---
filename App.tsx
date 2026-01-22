
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';
import IntelligenceFeed from './components/IntelligenceFeed';
import GapDiscovery from './components/GapDiscovery';
import Competitiveness from './components/Competitiveness';
import ManagerDashboard from './components/ManagerDashboard';
import StrategyEngine from './components/StrategyEngine';
import AgentWorkbench from './components/AgentWorkbench';
import NotificationCenter from './components/NotificationCenter'; // Added
import { ViewState, UserRole, SubscriptionConfig } from './types';
import { MOCK_COMMUNITIES, MOCK_NOTIFICATIONS } from './services/mockData';
import { Bell, Smartphone, Monitor, SlidersHorizontal, BellRing, X, Search, Clock, CheckCircle } from 'lucide-react';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.AGENT); // Default to Agent
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.WORKBENCH); // Mobile defaults to Workbench
  
  // Subscription State (Lifted from IntelligenceFeed)
  const [showSubModal, setShowSubModal] = useState(false);
  const [subConfig, setSubConfig] = useState<SubscriptionConfig>({
      communities: ['北辰三角洲', '中建梅溪湖中心'],
      regions: ['岳麓区', '开福区'],
      enablePush: true,
      enableWeChat: true,
      pushTimeStart: '07:00',
      pushTimeEnd: '22:00'
  });

  // Subscription UI State
  const [communitySearch, setCommunitySearch] = useState('');
  const [showCommDropdown, setShowCommDropdown] = useState(false);

  const filteredCommunities = MOCK_COMMUNITIES.filter(c => 
    c.includes(communitySearch) && !subConfig.communities.includes(c)
  );
  
  // Calculate unread count for badge
  const unreadCount = MOCK_NOTIFICATIONS.filter(n => !n.isRead).length;

  const addCommunity = (name: string) => {
    setSubConfig(prev => ({...prev, communities: [...prev.communities, name]}));
    setCommunitySearch('');
    setShowCommDropdown(false);
  }

  const removeCommunity = (name: string) => {
      setSubConfig(prev => ({...prev, communities: prev.communities.filter(c => c !== name)}));
  }

  const saveSubscription = () => {
      setShowSubModal(false);
      alert('订阅规则已更新');
  }

  const toggleRole = () => {
    if (role === UserRole.AGENT) {
      setRole(UserRole.MANAGER);
      setCurrentView(ViewState.DASHBOARD); // PC Default
    } else {
      setRole(UserRole.AGENT);
      setCurrentView(ViewState.WORKBENCH); // Mobile Default
    }
  };

  const renderContent = () => {
    switch (currentView) {
      // Shared
      case ViewState.INTELLIGENCE:
        return <IntelligenceFeed role={role} />;
      case ViewState.GAP_DISCOVERY:
        return <GapDiscovery role={role} />;
      case ViewState.COMPETITIVENESS:
        return <Competitiveness />;
      
      // PC Only
      case ViewState.DASHBOARD:
        return <ManagerDashboard />;
      case ViewState.STRATEGY:
        return <StrategyEngine />;
      
      // Mobile Only
      case ViewState.WORKBENCH:
        return <AgentWorkbench onChangeView={setCurrentView} />;
        
      // New: Notifications
      case ViewState.NOTIFICATIONS:
        return <NotificationCenter onChangeView={setCurrentView} />;
        
      default:
        return <div>Not Found</div>;
    }
  };

  const getTitle = () => {
      switch (currentView) {
          case ViewState.INTELLIGENCE: return '情报监控中心';
          case ViewState.GAP_DISCOVERY: return '房源查缺补漏';
          case ViewState.COMPETITIVENESS: return '房源竞争力分析';
          case ViewState.DASHBOARD: return '全网数据大屏';
          case ViewState.STRATEGY: return '策略引擎配置';
          case ViewState.WORKBENCH: return '工作台';
          case ViewState.NOTIFICATIONS: return '消息通知';
          default: return '';
      }
  }

  // Mobile Layout
  if (role === UserRole.AGENT) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center">
         {/* Role Toggle for Demo */}
         <div className="fixed top-4 right-4 z-[60]">
            <button onClick={toggleRole} className="bg-gray-800 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-transform">
                <Monitor size={14} /> 切换至总部PC端
            </button>
         </div>

         {/* Mobile Simulation Container */}
         <div className="w-full max-w-md bg-gray-50 h-screen shadow-2xl relative overflow-y-auto overflow-x-hidden flex flex-col">
            {/* Mobile Header (Hidden on Workbench as it has its own) */}
            {currentView !== ViewState.WORKBENCH && (
                <div className="bg-white p-4 sticky top-0 z-20 flex justify-between items-center shadow-sm">
                    <h2 className="text-lg font-bold text-gray-800">{getTitle()}</h2>
                    <div className="flex items-center gap-4">
                        {/* Subscription Button moved here */}
                        {currentView === ViewState.INTELLIGENCE && (
                             <button 
                                onClick={() => setShowSubModal(true)} 
                                className="text-gray-600 hover:text-indigo-600 transition-colors"
                             >
                                <SlidersHorizontal size={20} />
                             </button>
                        )}
                        <button 
                            onClick={() => setCurrentView(ViewState.NOTIFICATIONS)}
                            className="relative text-gray-600 hover:text-indigo-600 transition-colors"
                        >
                            <Bell size={20} />
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
                            )}
                        </button>
                    </div>
                </div>
            )}
            
            <div className="flex-1 overflow-y-auto p-4">
                {renderContent()}
            </div>

            <MobileNav currentView={currentView} onChangeView={setCurrentView} />

            {/* Global Subscription Modal */}
            {showSubModal && (
                <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden animate-scale-up flex flex-col max-h-[85vh]">
                        <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center shrink-0">
                            <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2"><BellRing size={18} className="text-indigo-600"/> 订阅推送设置</h3>
                            <button onClick={() => setShowSubModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
                        </div>
                        <div className="p-5 space-y-6 overflow-y-auto">
                            
                            {/* Community Selector */}
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">关注小区</label>
                                
                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {subConfig.communities.map(c => (
                                        <span key={c} className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 border border-indigo-100 animate-fade-in">
                                            {c} <button onClick={() => removeCommunity(c)} className="hover:text-indigo-900"><X size={10}/></button>
                                        </span>
                                    ))}
                                </div>

                                {/* Search Input */}
                                <div className="relative">
                                    <Search className="absolute left-3 top-2.5 text-gray-400" size={16}/>
                                    <input 
                                        type="text"
                                        placeholder="搜索并添加小区..."
                                        className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl py-2 pl-9 pr-4 focus:ring-2 focus:ring-indigo-500 outline-none"
                                        value={communitySearch}
                                        onChange={(e) => {setCommunitySearch(e.target.value); setShowCommDropdown(true);}}
                                        onFocus={() => setShowCommDropdown(true)}
                                    />
                                    
                                    {/* Dropdown */}
                                    {showCommDropdown && communitySearch && (
                                        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-10 max-h-40 overflow-y-auto">
                                            {filteredCommunities.length > 0 ? filteredCommunities.map(c => (
                                                <div key={c} onClick={() => addCommunity(c)} className="px-4 py-2 hover:bg-gray-50 text-sm cursor-pointer text-gray-700">
                                                    {c}
                                                </div>
                                            )) : (
                                                <div className="px-4 py-2 text-xs text-gray-400">无匹配小区</div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {/* Time Settings */}
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">允许推送时段</label>
                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1">
                                            <label className="text-[10px] text-gray-400 block mb-1">开始接收</label>
                                            <div className="relative">
                                                <Clock size={14} className="absolute left-2.5 top-2.5 text-gray-400"/>
                                                <input 
                                                    type="time" 
                                                    className="w-full bg-white border border-gray-200 rounded-lg py-2 pl-8 pr-2 text-sm font-bold text-gray-800 focus:ring-2 focus:ring-indigo-500 outline-none"
                                                    value={subConfig.pushTimeStart}
                                                    onChange={(e) => setSubConfig({...subConfig, pushTimeStart: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                        <div className="text-gray-300 pt-5">-</div>
                                         <div className="flex-1">
                                            <label className="text-[10px] text-gray-400 block mb-1">结束接收</label>
                                            <div className="relative">
                                                <Clock size={14} className="absolute left-2.5 top-2.5 text-gray-400"/>
                                                <input 
                                                    type="time" 
                                                    className="w-full bg-white border border-gray-200 rounded-lg py-2 pl-8 pr-2 text-sm font-bold text-gray-800 focus:ring-2 focus:ring-indigo-500 outline-none"
                                                    value={subConfig.pushTimeEnd}
                                                    onChange={(e) => setSubConfig({...subConfig, pushTimeEnd: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Toggles */}
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">通知渠道</label>
                                <div className="flex justify-between items-center py-3 border-b border-gray-50">
                                    <span className="text-sm font-medium text-gray-700">APP 推送</span>
                                    <div className={`w-10 h-6 rounded-full p-1 transition-colors cursor-pointer ${subConfig.enablePush ? 'bg-indigo-600' : 'bg-gray-200'}`} onClick={() => setSubConfig({...subConfig, enablePush: !subConfig.enablePush})}>
                                        <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${subConfig.enablePush ? 'translate-x-4' : ''}`}></div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-gray-50">
                                    <span className="text-sm font-medium text-gray-700">微信提醒</span>
                                    <div className={`w-10 h-6 rounded-full p-1 transition-colors cursor-pointer ${subConfig.enableWeChat ? 'bg-indigo-600' : 'bg-gray-200'}`} onClick={() => setSubConfig({...subConfig, enableWeChat: !subConfig.enableWeChat})}>
                                        <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${subConfig.enableWeChat ? 'translate-x-4' : ''}`}></div>
                                    </div>
                                </div>
                            </div>

                            <button onClick={saveSubscription} className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 active:scale-95">
                                <CheckCircle size={18} /> 保存订阅配置
                            </button>
                        </div>
                    </div>
                </div>
            )}
         </div>
      </div>
    );
  }

  // PC Layout
  return (
    <div className="min-h-screen bg-[#f3f4f6]">
       {/* Role Toggle for Demo */}
       <div className="fixed top-4 right-8 z-[60]">
            <button onClick={toggleRole} className="bg-white text-gray-800 border border-gray-200 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-transform">
                <Smartphone size={14} /> 切换至经纪人端
            </button>
        </div>

      <Sidebar currentView={currentView} onChangeView={setCurrentView} role={role} />
      
      <main className="ml-64 p-8">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">{getTitle()}</h2>
                <p className="text-sm text-gray-500 mt-1">欢迎回来，总部运营管理员</p>
            </div>
            
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setCurrentView(ViewState.NOTIFICATIONS)}
                    className="relative p-2 bg-white rounded-full text-gray-600 hover:text-indigo-600 shadow-sm transition-colors border border-gray-100"
                >
                    <Bell size={20} />
                    {unreadCount > 0 && (
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
                    )}
                </button>
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                    Admin
                </div>
            </div>
        </div>

        {/* Dynamic Content */}
        <div className="animate-fade-in-up">
            {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
