
import React, { useState } from 'react';
import { GapProperty, GapStatus, UserRole } from '../types';
import { MOCK_GAP_PROPERTIES } from '../services/mockData';
import { Search, PlusCircle, AlertCircle, Check, Map as MapIcon, List, MapPin, DollarSign, BrainCircuit, UserPlus, Clock, ChevronRight, XCircle, Layout, Filter, ScanSearch, History, Fingerprint } from 'lucide-react';

interface GapDiscoveryProps {
    role: UserRole;
}

const GapDiscovery: React.FC<GapDiscoveryProps> = ({ role }) => {
  const [items, setItems] = useState<GapProperty[]>(MOCK_GAP_PROPERTIES);
  const [activeTab, setActiveTab] = useState<GapStatus | 'ALL'>(GapStatus.PENDING);

  // Actions
  const handleClaim = (id: string, candidateUnit?: string) => {
    const confirmMsg = candidateUnit 
        ? `确认认领推测房号 [${candidateUnit}] ？\n认领后将绑定至您的私有任务列表。`
        : "确认认领该房源线索？\n认领后将进入您的任务列表，请在24小时内完成核实。";

    if (window.confirm(confirmMsg)) {
        setItems(prev => prev.map(p => 
            p.id === id ? { ...p, status: GapStatus.PROCESSING, assignee: '我' } : p
        ));
    }
  };

  const handleConvert = (id: string) => {
      // Logic for converting to internal listing
      if (window.confirm("核实成功？\n将跳转至 CRM 录入页面，并自动填充已知信息。")) {
          setItems(prev => prev.map(p => 
              p.id === id ? { ...p, status: GapStatus.CONVERTED } : p
          ));
      }
  }

  const handleIgnore = (id: string) => {
      if(window.confirm("确认标记为无效/暂不处理？")) {
          setItems(prev => prev.map(p => 
              p.id === id ? { ...p, status: GapStatus.IGNORED } : p
          ));
      }
  };

  // Filtering
  const filteredItems = items.filter(item => {
      if (activeTab === 'ALL') return item.status !== GapStatus.IGNORED;
      return item.status === activeTab;
  });

  // Calculate Potential Commission
  const totalPotential = filteredItems.reduce((acc, curr) => acc + (curr.potentialCommission || 0), 0);

  const getConfidenceColor = (score: number) => {
      if (score >= 0.9) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      if (score >= 0.7) return 'text-orange-600 bg-orange-50 border-orange-100';
      return 'text-gray-600 bg-gray-50 border-gray-100';
  };

  const getStrategyIcon = (strategy: string) => {
      switch (strategy) {
          case 'STACK_INFERENCE': return <Layout size={14} />;
          case 'IMAGE_MATCH': return <Fingerprint size={14} />;
          case 'HISTORY_TRACE': return <History size={14} />;
          default: return <ScanSearch size={14} />;
      }
  };

  const getStrategyLabel = (strategy: string) => {
      switch (strategy) {
          case 'STACK_INFERENCE': return '楼盘字典堆叠法';
          case 'IMAGE_MATCH': return '户型指纹比对';
          case 'HISTORY_TRACE': return '历史轨迹溯源';
          default: return '面积模糊匹配';
      }
  };

  return (
    <div className={`space-y-4 ${role === UserRole.AGENT ? 'pb-20' : ''}`}>
      
      {/* 1. Header & Stats Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-start mb-4">
              <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                      <ScanSearch className="text-indigo-300" size={20} /> 智能拓盘侦探
                  </h2>
                  <p className="text-indigo-200 text-sm mt-1">AI 结合楼盘字典自动推演缺失房号</p>
              </div>
              <div className="bg-white/10 px-3 py-1 rounded-lg backdrop-blur-sm text-xs font-medium text-indigo-100">
                  L3 级自动匹配运行中
              </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-2">
              <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                  <div className="text-xs text-indigo-300 mb-1">当前列表潜在佣金</div>
                  <div className="text-2xl font-bold flex items-baseline gap-1">
                      <span className="text-sm">¥</span>{(totalPotential / 10000).toFixed(1)}<span className="text-sm font-normal">万</span>
                  </div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                  <div className="text-xs text-indigo-300 mb-1">今日推理成功</div>
                  <div className="text-2xl font-bold">4 <span className="text-sm font-normal">条</span></div>
              </div>
          </div>
      </div>

      {/* 2. Tabs & Navigation */}
      <div className="flex items-center justify-between overflow-x-auto pb-1 gap-2 scrollbar-hide">
          <div className="flex bg-gray-200 p-1 rounded-xl">
            {[
                { id: GapStatus.PENDING, label: '待认领 (公海)' },
                { id: GapStatus.PROCESSING, label: '跟进中' },
                { id: GapStatus.CONVERTED, label: '已转化' },
            ].map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                        activeTab === tab.id 
                        ? 'bg-white text-indigo-600 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    {tab.label}
                    {tab.id === GapStatus.PENDING && items.filter(i => i.status === GapStatus.PENDING).length > 0 && (
                        <span className="ml-1.5 bg-rose-500 text-white text-[9px] px-1.5 rounded-full">
                            {items.filter(i => i.status === GapStatus.PENDING).length}
                        </span>
                    )}
                </button>
            ))}
          </div>
          
          <button className="bg-white p-2 rounded-xl text-gray-500 shadow-sm border border-gray-100">
              <Filter size={18} />
          </button>
      </div>

      {/* 3. Lead Cards List */}
      <div className="space-y-4">
          {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-0 border border-gray-100 shadow-sm overflow-hidden relative group">
                  
                  {/* Status Strip */}
                  <div className={`h-1 w-full ${
                      item.status === GapStatus.PENDING ? 'bg-orange-400' :
                      item.status === GapStatus.PROCESSING ? 'bg-indigo-500' : 'bg-emerald-500'
                  }`}></div>

                  <div className="p-5">
                      {/* Top Row: Community & AI Badge */}
                      <div className="flex justify-between items-start mb-3">
                          <div>
                              <div className="flex items-center gap-2">
                                  <h3 className="text-lg font-bold text-gray-800">{item.communityName}</h3>
                                  <span className="text-sm font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">{item.buildingInfo}</span>
                              </div>
                              <div className="text-xs text-gray-400 mt-1 flex items-center gap-2">
                                  <span>{item.layout}</span>
                                  <span className="w-px h-2.5 bg-gray-200"></span>
                                  <span>{item.area}㎡</span>
                                  <span className="w-px h-2.5 bg-gray-200"></span>
                                  <span>{item.sourcePlatform}</span>
                              </div>
                          </div>
                          
                          <div className="flex flex-col items-end gap-1">
                                <div className={`text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 border ${getConfidenceColor(item.confidenceScore)}`}>
                                    <BrainCircuit size={12} />
                                    置信度 {Math.round(item.confidenceScore * 100)}%
                                </div>
                                <div className="text-[9px] text-gray-400 flex items-center gap-1">
                                    {getStrategyIcon(item.matchStrategy)} {getStrategyLabel(item.matchStrategy)}
                                </div>
                          </div>
                      </div>

                      {/* Middle Row: Price & Value */}
                      <div className="flex justify-between items-end mb-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                           <div>
                               <div className="text-xs text-gray-400 mb-0.5">竞对挂牌价</div>
                               <div className="text-xl font-bold text-gray-900">{item.competitorPrice} <span className="text-xs font-normal text-gray-500">万</span></div>
                           </div>
                           <div className="text-right">
                               <div className="text-xs text-gray-400 mb-0.5">预计佣金</div>
                               <div className="text-xl font-bold text-indigo-600 flex items-center justify-end">
                                   <DollarSign size={14} />{(item.potentialCommission / 10000).toFixed(1)} <span className="text-xs font-normal text-gray-500">万</span>
                               </div>
                           </div>
                      </div>

                      {/* AI Reasoning Section (Candidate List) */}
                      <div className="bg-slate-50 rounded-xl p-4 mb-4 border border-slate-100">
                          <div className="flex items-center gap-2 mb-3">
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></span>
                              <div className="text-xs font-bold text-slate-700 uppercase tracking-wide">AI 房号推理引擎</div>
                          </div>
                          
                          <div className="space-y-3">
                              {item.candidates.map((cand, idx) => (
                                  <div key={idx} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden">
                                      {/* Probability Bar Background */}
                                      <div 
                                        className="absolute bottom-0 left-0 h-1 bg-indigo-500 opacity-20" 
                                        style={{width: `${cand.probability}%`}}
                                      ></div>

                                      <div className="flex justify-between items-start mb-2 relative z-10">
                                          <div className="font-bold text-slate-800 flex items-center gap-2">
                                              {cand.unitName}
                                              {idx === 0 && <span className="bg-rose-500 text-white text-[9px] px-1.5 py-0.5 rounded">最疑似</span>}
                                          </div>
                                          <div className="text-xs font-bold text-indigo-600">{cand.probability}% 概率</div>
                                      </div>
                                      
                                      <p className="text-xs text-slate-500 leading-relaxed mb-2">
                                          {cand.reason}
                                      </p>

                                      <div className="flex gap-1.5 flex-wrap">
                                          {cand.tags.map(t => (
                                              <span key={t} className="text-[9px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded border border-slate-200">
                                                  {t}
                                              </span>
                                          ))}
                                      </div>

                                      {/* Quick Claim Button for this specific candidate */}
                                      {item.status === GapStatus.PENDING && (
                                          <button 
                                            onClick={() => handleClaim(item.id, cand.unitName)}
                                            className="mt-3 w-full py-2 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors"
                                          >
                                              认领此房号 ({cand.unitName})
                                          </button>
                                      )}
                                  </div>
                              ))}
                          </div>
                      </div>

                      {/* Actions Footer */}
                      <div className="flex gap-3 pt-3 border-t border-gray-50">
                          {item.status === GapStatus.PENDING && (
                              <>
                                <button 
                                    onClick={() => handleIgnore(item.id)}
                                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-500 text-xs font-bold hover:bg-gray-50 flex items-center justify-center gap-2"
                                >
                                    <XCircle size={14} /> 暂不处理
                                </button>
                                <button 
                                    onClick={() => handleClaim(item.id)}
                                    className="flex-[2] py-2.5 rounded-lg bg-gray-900 text-white text-xs font-bold hover:bg-gray-800 shadow-md flex items-center justify-center gap-2 active:scale-95 transition-transform"
                                >
                                    <UserPlus size={14} /> 认领线索 (人工核实)
                                </button>
                              </>
                          )}

                          {item.status === GapStatus.PROCESSING && (
                              <button 
                                onClick={() => handleConvert(item.id)}
                                className="w-full py-2.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-md shadow-emerald-200 flex items-center justify-center gap-2"
                              >
                                  <Check size={14} /> 录入成功 (转化)
                              </button>
                          )}

                          {item.status === GapStatus.CONVERTED && (
                              <button disabled className="w-full py-2.5 rounded-lg bg-gray-100 text-gray-400 text-xs font-bold flex items-center justify-center gap-2 cursor-not-allowed">
                                  <Check size={14} /> 已完成转化
                              </button>
                          )}
                      </div>
                  </div>
              </div>
          ))}

          {filteredItems.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                      <Layout size={24} className="opacity-50" />
                  </div>
                  <p className="text-sm">暂无该状态下的线索</p>
              </div>
          )}
      </div>
    </div>
  );
};

export default GapDiscovery;
