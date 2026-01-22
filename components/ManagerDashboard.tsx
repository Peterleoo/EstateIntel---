import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Activity, Database, CheckCircle, TrendingUp, Coins, Clock, Globe, Terminal, Award } from 'lucide-react';
import { MOCK_CRAWLER_LOGS, MOCK_STORE_PERFORMANCE } from '../services/mockData';

const ManagerDashboard: React.FC = () => {
  const dataCoverage = [
    { name: '已覆盖', value: 85 },
    { name: '未覆盖', value: 15 },
  ];
  const COLORS = ['#6366f1', '#e2e8f0'];

  const dataConversion = [
    { name: '周一', value: 12 },
    { name: '周二', value: 18 },
    { name: '周三', value: 15 },
    { name: '周四', value: 25 },
    { name: '周五', value: 20 },
    { name: '周六', value: 30 },
    { name: '周日', value: 28 },
  ];

  return (
    <div className="space-y-6">
      {/* Macro Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
            <span className="text-sm text-gray-500 mb-1 flex items-center gap-1"><Globe size={14}/> 全城覆盖率</span>
            <span className="text-3xl font-bold text-gray-900">85<span className="text-sm text-gray-400 font-normal">%</span></span>
            <span className="text-xs text-emerald-600 mt-2 font-medium">核心商圈 98%</span>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
            <span className="text-sm text-gray-500 mb-1 flex items-center gap-1"><Coins size={14}/> 投入产出比 (ROI)</span>
            <span className="text-3xl font-bold text-gray-900">1:4.2</span>
            <span className="text-xs text-emerald-600 mt-2 font-medium">↑ 0.3 环比</span>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
            <span className="text-sm text-gray-500 mb-1 flex items-center gap-1"><Clock size={14}/> 平均转化时效</span>
            <span className="text-3xl font-bold text-gray-900">4.5<span className="text-sm text-gray-400 font-normal">小时</span></span>
            <span className="text-xs text-indigo-600 mt-2 font-medium">效率提升 20%</span>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
             <span className="text-sm text-gray-500 mb-1 flex items-center gap-1"><CheckCircle size={14}/> 拓盘转化总数</span>
            <span className="text-3xl font-bold text-gray-900">1,204</span>
            <span className="text-xs text-gray-400 mt-2">本月累计</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Charts Area */}
          <div className="lg:col-span-2 space-y-6">
             <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-indigo-600"/> 拓盘转化趋势 (近7天)</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dataConversion}>
                            <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                            <YAxis tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                            <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="录入数" barSize={32} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
             </div>

             {/* Store Hero Board */}
             <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                 <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><Award size={18} className="text-amber-500"/> 门店拓盘英雄榜 (TOP 5)</h3>
                 <div className="overflow-hidden">
                     <table className="w-full text-left">
                         <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                             <tr>
                                 <th className="px-4 py-3 font-medium">排名</th>
                                 <th className="px-4 py-3 font-medium">门店名称</th>
                                 <th className="px-4 py-3 font-medium">转化效率</th>
                                 <th className="px-4 py-3 font-medium text-right">总录入数</th>
                             </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-100">
                             {MOCK_STORE_PERFORMANCE.map((store, index) => (
                                 <tr key={store.id} className="hover:bg-gray-50 transition-colors">
                                     <td className="px-4 py-3">
                                         <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                             index === 0 ? 'bg-amber-100 text-amber-700' :
                                             index === 1 ? 'bg-gray-200 text-gray-700' :
                                             index === 2 ? 'bg-orange-100 text-orange-700' : 'bg-gray-50 text-gray-500'
                                         }`}>
                                             {index + 1}
                                         </div>
                                     </td>
                                     <td className="px-4 py-3 font-medium text-gray-800">{store.storeName}</td>
                                     <td className="px-4 py-3 w-1/3">
                                         <div className="flex items-center gap-3">
                                            <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                                                <div className="h-full bg-indigo-500 rounded-full" style={{width: `${store.conversionRate}%`}}></div>
                                            </div>
                                            <span className="text-xs font-bold text-gray-600 w-8">{store.conversionRate}%</span>
                                         </div>
                                     </td>
                                     <td className="px-4 py-3 text-right font-bold text-gray-900">{store.totalEntries}</td>
                                 </tr>
                             ))}
                         </tbody>
                     </table>
                 </div>
             </div>
          </div>

          {/* Right Sidebar Area */}
          <div className="space-y-6">
              {/* Coverage Pie */}
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider">市场占有率</h3>
                <div className="h-48 relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={dataCoverage}
                                innerRadius={50}
                                outerRadius={70}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {dataCoverage.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                        <span className="text-3xl font-bold text-gray-800">85%</span>
                        <span className="text-xs text-gray-400">覆盖率</span>
                    </div>
                </div>
              </div>

              {/* Real-time Crawler Logs */}
              <div className="bg-gray-900 rounded-xl p-5 shadow-lg border border-gray-800 flex flex-col h-[400px]">
                  <h3 className="text-indigo-400 font-mono text-xs font-bold uppercase mb-4 flex items-center gap-2">
                      <Terminal size={14} /> 采集引擎实时日志
                  </h3>
                  <div className="flex-1 overflow-y-auto space-y-3 font-mono text-xs scrollbar-hide pr-2">
                      {MOCK_CRAWLER_LOGS.map(log => (
                          <div key={log.id} className="border-l-2 border-gray-700 pl-3 py-0.5">
                              <div className="text-gray-500 mb-0.5">{log.timestamp}</div>
                              <div className={`${
                                  log.status === 'SUCCESS' ? 'text-emerald-400' :
                                  log.status === 'WARN' ? 'text-amber-400' : 'text-rose-400'
                              }`}>
                                  {log.message}
                              </div>
                          </div>
                      ))}
                      <div className="animate-pulse flex items-center gap-2 text-gray-600 pt-2">
                          <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                          Listening for events...
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;