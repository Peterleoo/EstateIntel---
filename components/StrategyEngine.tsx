import React, { useState } from 'react';
import { MOCK_CRAWLER_RULES } from '../services/mockData';
import { CrawlerRule } from '../types';
import { Play, Pause, Settings, RefreshCw, Plus } from 'lucide-react';

const StrategyEngine: React.FC = () => {
  const [rules, setRules] = useState<CrawlerRule[]>(MOCK_CRAWLER_RULES);

  const toggleStatus = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, status: r.status === 'Active' ? 'Paused' : 'Active' } : r));
  };

  return (
    <div className="space-y-6">
       <div className="bg-indigo-900 text-white p-6 rounded-xl flex justify-between items-center shadow-lg">
           <div>
               <h2 className="text-xl font-bold flex items-center gap-2"><Settings className="text-indigo-300" /> 爬虫策略引擎</h2>
               <p className="text-indigo-200 text-sm mt-1">管理全网数据采集频率与规则</p>
           </div>
           <button className="bg-white text-indigo-900 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-indigo-50 transition-colors">
               <Plus size={16} /> 新增规则
           </button>
       </div>

       <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">策略名称</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">目标平台</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">抓取频率</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">目标城市</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">状态</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-right">操作</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                  {rules.map(rule => (
                      <tr key={rule.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-medium text-gray-800">{rule.name}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{rule.targetPlatform}</td>
                          <td className="px-6 py-4">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  rule.frequency === 'Real-time' ? 'bg-rose-100 text-rose-800' : 'bg-blue-100 text-blue-800'
                              }`}>
                                  {rule.frequency === 'Real-time' && <RefreshCw size={10} className="animate-spin-slow" />}
                                  {rule.frequency}
                              </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{rule.targetCity}</td>
                          <td className="px-6 py-4">
                               <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  rule.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'
                              }`}>
                                  {rule.status === 'Active' ? '运行中' : '已暂停'}
                              </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                              <button 
                                onClick={() => toggleStatus(rule.id)}
                                className={`p-2 rounded-lg transition-colors ${
                                    rule.status === 'Active' ? 'text-amber-500 hover:bg-amber-50' : 'text-emerald-600 hover:bg-emerald-50'
                                }`}
                              >
                                  {rule.status === 'Active' ? <Pause size={18} /> : <Play size={18} />}
                              </button>
                          </td>
                      </tr>
                  ))}
              </tbody>
          </table>
       </div>
    </div>
  );
};

export default StrategyEngine;