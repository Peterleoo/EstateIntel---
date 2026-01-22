
import React, { useState } from 'react';
import { MOCK_NOTIFICATIONS } from '../services/mockData';
import { Notification, NotificationType, ViewState } from '../types';
import { Bell, Check, ChevronRight, Clock, AlertTriangle, Briefcase, Zap, Info, Filter, Radar, ScanSearch, TrendingUp, BarChart } from 'lucide-react';

interface NotificationCenterProps {
    onChangeView: (view: ViewState) => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ onChangeView }) => {
    const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
    const [filter, setFilter] = useState<'ALL' | NotificationType>('ALL');

    const markAsRead = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    };

    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    };

    const handleNotificationClick = (notification: Notification) => {
        // Mark as read
        setNotifications(prev => prev.map(n => n.id === notification.id ? { ...n, isRead: true } : n));
        
        // Navigate if link exists
        if (notification.linkTo) {
            onChangeView(notification.linkTo);
        }
    };

    const filteredList = notifications.filter(n => filter === 'ALL' || n.type === filter);
    const unreadCount = notifications.filter(n => !n.isRead).length;

    const getIcon = (type: NotificationType) => {
        switch (type) {
            case NotificationType.INTELLIGENCE: return <Radar className="text-rose-500" size={20} />;
            case NotificationType.GAP: return <ScanSearch className="text-orange-500" size={20} />;
            case NotificationType.COMPETITIVENESS: return <TrendingUp className="text-indigo-500" size={20} />;
            case NotificationType.SYSTEM: return <BarChart className="text-blue-500" size={20} />;
            default: return <Bell size={20} />;
        }
    };

    const getBgColor = (type: NotificationType) => {
        switch (type) {
            case NotificationType.INTELLIGENCE: return 'bg-rose-50 border-rose-100';
            case NotificationType.GAP: return 'bg-orange-50 border-orange-100';
            case NotificationType.COMPETITIVENESS: return 'bg-indigo-50 border-indigo-100';
            case NotificationType.SYSTEM: return 'bg-blue-50 border-blue-100';
            default: return 'bg-gray-50';
        }
    };

    const getTag = (type: NotificationType) => {
         switch (type) {
            case NotificationType.INTELLIGENCE: return { text: '情报', color: 'text-rose-500 bg-rose-50' };
            case NotificationType.GAP: return { text: '漏盘', color: 'text-orange-500 bg-orange-50' };
            case NotificationType.COMPETITIVENESS: return { text: '控盘', color: 'text-indigo-500 bg-indigo-50' };
            case NotificationType.SYSTEM: return { text: '系统', color: 'text-blue-500 bg-blue-50' };
            default: return { text: '通知', color: 'text-gray-500 bg-gray-50' };
        }
    }

    return (
        <div className="space-y-4 pb-20">
            {/* Header */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <Bell className="text-indigo-600" /> 消息中心
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        您有 <span className="font-bold text-rose-500">{unreadCount}</span> 条未读消息
                    </p>
                </div>
                {unreadCount > 0 && (
                    <button 
                        onClick={markAllRead}
                        className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors"
                    >
                        全部已读
                    </button>
                )}
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {[
                    { id: 'ALL', label: '全部' },
                    { id: NotificationType.INTELLIGENCE, label: '情报 ' },
                    { id: NotificationType.GAP, label: '漏盘' },
                    { id: NotificationType.COMPETITIVENESS, label: '控盘' },
                    { id: NotificationType.SYSTEM, label: '系统' },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setFilter(tab.id as any)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                            filter === tab.id 
                            ? 'bg-gray-800 text-white shadow-sm' 
                            : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Notification List */}
            <div className="space-y-3">
                {filteredList.map(item => {
                    const tag = getTag(item.type);
                    return (
                        <div 
                            key={item.id}
                            onClick={() => handleNotificationClick(item)}
                            className={`relative rounded-2xl p-4 border transition-all cursor-pointer active:scale-[0.99] group ${
                                item.isRead ? 'bg-white border-gray-100 opacity-70' : 'bg-white border-indigo-100 shadow-md shadow-indigo-50'
                            }`}
                        >
                            {/* Unread Dot */}
                            {!item.isRead && (
                                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-rose-500"></div>
                            )}

                            <div className="flex gap-4">
                                {/* Icon Box */}
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${getBgColor(item.type)}`}>
                                    {getIcon(item.type)}
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1 pr-4">
                                        <div className="flex items-center gap-2">
                                             <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${tag.color}`}>
                                                 {tag.text}
                                             </span>
                                             <h3 className={`text-sm font-bold ${item.isRead ? 'text-gray-600' : 'text-gray-900'}`}>
                                                 {item.title}
                                             </h3>
                                        </div>
                                        <span className="text-[10px] text-gray-400 flex items-center gap-1">
                                            <Clock size={10} /> {item.time}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">
                                        {item.content}
                                    </p>
                                    
                                    {item.actionText && (
                                        <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 group-hover:underline">
                                            {item.actionText} <ChevronRight size={12} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}

                {filteredList.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                            <Bell size={24} className="opacity-50" />
                        </div>
                        <p className="text-sm">暂无此类消息</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotificationCenter;
