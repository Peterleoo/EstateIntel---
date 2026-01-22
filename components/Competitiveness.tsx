
import React, { useState } from 'react';
import { PriceAnalysis, OwnerMentality } from '../types';
import { MOCK_ANALYSIS } from '../services/mockData';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine, Label } from 'recharts';
import { AlertTriangle, MessageSquare, Loader2, Copy, Share2, X, Bot, ChevronRight, Wand2, TrendingUp, Target, User, Gauge } from 'lucide-react';
import { generateNegotiationScript } from '../services/geminiService';

const Competitiveness: React.FC = () => {
  const [selectedProp, setSelectedProp] = useState<PriceAnalysis | null>(null);
  const [script, setScript] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  
  // Simulation State
  const [simulatedPrice, setSimulatedPrice] = useState<number | null>(null);

  const handleOpenAnalysis = (item: PriceAnalysis) => {
      setSelectedProp(item);
      setSimulatedPrice(item.myPrice);
      // Don't auto-open AI modal, let user explore charts first
  };

  const handleGenerateScript = async () => {
    if (!selectedProp) return;
    setScript('');
    setLoading(true);
    setShowAiModal(true); 
    const result = await generateNegotiationScript(selectedProp);
    setScript(result);
    setLoading(false);
  };

  const closeModal = () => {
      setShowAiModal(false);
      setSelectedProp(null);
  };

  // Helper: Prepare Scatter Data
  const getScatterData = (item: PriceAnalysis) => {
      const data = [
          { x: item.myPrice, y: item.myAttentionScore, z: 100, name: '我司(本房)', type: 'mine' },
          ...item.competitors.map(c => ({ x: c.price, y: c.attentionScore, z: 50, name: c.platform, type: 'comp' }))
      ];
      return data;
  };

  // Helper: Rank calculation
  const getRank = (item: PriceAnalysis, currentPrice: number) => {
      const allPrices = [...item.competitors.map(c => c.price), currentPrice].sort((a,b) => a - b);
      return allPrices.indexOf(currentPrice) + 1;
  };

  // Helper: Get Quadrant Label
  const getQuadrant = (price: number, attention: number, avgPrice: number) => {
      if (price < avgPrice && attention > 50) return { label: '必卖区 (Hot)', color: 'text-emerald-600' };
      if (price > avgPrice && attention < 50) return { label: '滞销区 (Cold)', color: 'text-rose-600' };
      if (price < avgPrice && attention < 50) return { label: '捡漏区 (Value)', color: 'text-blue-600' };
      return { label: '观望区 (Wait)', color: 'text-gray-500' };
  };

  return (
    <div className="flex flex-col gap-6 h-auto relative pb-20">
      
      {/* 1. List View (Cards) */}
      <div className="space-y-6">
         {MOCK_ANALYSIS.map(item => (
            <div key={item.id} className="bg-white p-0 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden transition-all hover:shadow-md group">
                {/* Header Strip */}
                <div className={`h-1.5 w-full ${item.priceBias > 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
                
                <div className="p-6">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded font-bold uppercase tracking-wide">
                                    {item.layout} {item.area}㎡
                                </span>
                                <h3 className="text-xl font-bold text-gray-900">{item.communityName}</h3>
                            </div>
                            <div className="text-sm text-gray-500 font-medium">{item.buildingInfo}</div>
                        </div>
                        
                        <div className="flex flex-col items-end gap-2">
                            {/* Owner Mentality Tag */}
                            <span className={`px-2 py-1 rounded text-xs font-bold flex items-center gap-1
                                ${item.ownerMentality === OwnerMentality.URGENT ? 'bg-orange-100 text-orange-700' : 
                                  item.ownerMentality === OwnerMentality.FIRM ? 'bg-gray-100 text-gray-700' : 'bg-blue-50 text-blue-600'}
                            `}>
                                <User size={12} />
                                {item.ownerMentality === OwnerMentality.URGENT ? '急售心态' : 
                                 item.ownerMentality === OwnerMentality.TESTING ? '试探市场' : '价格坚挺'}
                            </span>
                        </div>
                    </div>

                    {/* Price & Heat Metrics */}
                    <div className="flex items-center gap-8 mb-6">
                        <div>
                            <div className="text-xs text-gray-400 mb-1">当前挂牌</div>
                            <div className="text-3xl font-extrabold text-gray-900">{item.myPrice}<span className="text-lg font-bold text-gray-400 ml-1">万</span></div>
                        </div>
                        
                        <div className="h-8 w-px bg-gray-100"></div>

                        <div>
                            <div className="text-xs text-gray-400 mb-1">全网热度</div>
                            <div className="flex items-center gap-2">
                                <div className="text-2xl font-bold text-indigo-600">{item.myAttentionScore}</div>
                                <span className="text-[10px] px-1.5 py-0.5 bg-indigo-50 text-indigo-600 rounded">
                                    分
                                </span>
                            </div>
                        </div>

                        <div className="h-8 w-px bg-gray-100"></div>

                        <div className="flex-1">
                             <div className="text-xs text-gray-400 mb-1">竞争态势</div>
                             <div className={`text-sm font-bold flex items-center gap-1 ${item.priceBias > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                                {item.priceBias > 0 ? <TrendingUp size={16} /> : <Target size={16} />}
                                {item.priceBias > 0 ? `比最低价高 ${item.priceBias.toFixed(1)}%` : `性价比优选`}
                             </div>
                        </div>
                    </div>

                    <button 
                        onClick={() => handleOpenAnalysis(item)}
                        className="w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors border border-gray-100"
                    >
                        <Gauge size={16} /> 进入控盘分析室 (模拟调价)
                    </button>
                </div>
            </div>
         ))}
      </div>

      {/* 2. Analysis Modal (Full Screen Overlay) */}
      {selectedProp && !showAiModal && (
          <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in">
              <div className="bg-white w-full sm:max-w-2xl h-[95vh] sm:h-auto rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-up">
                  
                  {/* Modal Header */}
                  <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                      <div>
                          <h2 className="text-lg font-bold text-gray-900">{selectedProp.communityName} 控盘博弈</h2>
                          <div className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                              {selectedProp.buildingInfo}
                              <span className="w-px h-3 bg-gray-300"></span>
                              竞对房源: {selectedProp.competitors.length} 套
                          </div>
                      </div>
                      <button onClick={() => setSelectedProp(null)} className="p-2 bg-white rounded-full text-gray-400 hover:text-gray-600 shadow-sm border border-gray-100"><X size={20}/></button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-5 space-y-6">
                      
                      {/* Section A: The Magic Matrix (Scatter Plot) */}
                      <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                          <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                              <Target size={16} className="text-indigo-600"/> 四象限竞争矩阵
                          </h3>
                          <div className="h-64 w-full relative">
                              <ResponsiveContainer width="100%" height="100%">
                                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis type="number" dataKey="x" name="价格" unit="万" domain={['auto', 'auto']} tick={{fontSize: 10}} />
                                      <YAxis type="number" dataKey="y" name="热度" unit="分" domain={[0, 100]} tick={{fontSize: 10}} />
                                      <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{borderRadius: '8px', fontSize: '12px'}} />
                                      
                                      {/* Quadrant Lines (Approximate based on data) */}
                                      <ReferenceLine x={selectedProp.marketAvgPrice} stroke="#e5e7eb" strokeDasharray="3 3" />
                                      <ReferenceLine y={50} stroke="#e5e7eb" strokeDasharray="3 3" />

                                      <Scatter name="房源分布" data={getScatterData(selectedProp)} fill="#8884d8">
                                          {getScatterData(selectedProp).map((entry, index) => (
                                              <Cell key={`cell-${index}`} fill={entry.type === 'mine' ? '#6366f1' : '#94a3b8'} />
                                          ))}
                                      </Scatter>
                                  </ScatterChart>
                              </ResponsiveContainer>
                              
                              {/* Quadrant Labels */}
                              <div className="absolute top-2 right-2 text-[10px] font-bold text-rose-400 bg-white/80 px-1 rounded">滞销区 (高价低热)</div>
                              <div className="absolute top-2 left-10 text-[10px] font-bold text-emerald-500 bg-white/80 px-1 rounded">必卖区 (低价高热)</div>
                          </div>
                          <div className="text-center text-xs text-gray-400 mt-2">
                              X轴: 挂牌价格 (越左越便宜) · Y轴: 市场热度 (越高越抢手)
                          </div>
                      </div>

                      {/* Section B: Price Simulator */}
                      <div className="bg-gradient-to-br from-indigo-50 to-white rounded-xl border border-indigo-100 p-5">
                          <h3 className="text-sm font-bold text-indigo-900 mb-4 flex items-center gap-2">
                              <Gauge size={16} /> 智能调价模拟器
                          </h3>
                          
                          <div className="mb-6 px-2">
                              <input 
                                type="range" 
                                min={selectedProp.marketMinPrice - 20} 
                                max={selectedProp.myPrice + 10} 
                                step={1}
                                value={simulatedPrice || selectedProp.myPrice}
                                onChange={(e) => setSimulatedPrice(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                              />
                              <div className="flex justify-between text-xs text-gray-400 mt-2 font-mono">
                                  <span>{selectedProp.marketMinPrice - 20}万</span>
                                  <span>当前: {selectedProp.myPrice}万</span>
                                  <span>{selectedProp.myPrice + 10}万</span>
                              </div>
                          </div>

                          {/* Simulation Result */}
                          <div className="bg-white rounded-lg p-4 shadow-sm border border-indigo-50 flex justify-between items-center">
                              <div>
                                  <div className="text-xs text-gray-400 mb-1">模拟挂牌价</div>
                                  <div className="text-2xl font-bold text-indigo-600">{simulatedPrice} <span className="text-sm text-gray-400">万</span></div>
                                  {simulatedPrice !== selectedProp.myPrice && (
                                      <div className="text-xs font-bold text-emerald-500 mt-1">
                                          降 {selectedProp.myPrice - (simulatedPrice || 0)}万
                                      </div>
                                  )}
                              </div>

                              <div className="text-right">
                                  <div className="text-xs text-gray-400 mb-1">模拟性价比排名</div>
                                  <div className="text-xl font-bold text-gray-800">
                                      第 {getRank(selectedProp, simulatedPrice || selectedProp.myPrice)} 名
                                  </div>
                                  <div className={`text-xs font-bold mt-1 ${getQuadrant(simulatedPrice || 0, selectedProp.myAttentionScore, selectedProp.marketAvgPrice).color}`}>
                                      进入 {getQuadrant(simulatedPrice || 0, selectedProp.myAttentionScore, selectedProp.marketAvgPrice).label}
                                  </div>
                              </div>
                          </div>
                      </div>

                  </div>

                  {/* Footer Action */}
                  <div className="p-4 border-t border-gray-100 bg-white flex gap-3">
                       <button 
                         onClick={() => setSelectedProp(null)}
                         className="flex-1 py-3 text-gray-600 font-bold text-sm bg-gray-100 rounded-xl hover:bg-gray-200"
                       >
                           返回
                       </button>
                       <button 
                         onClick={handleGenerateScript}
                         className="flex-[2] py-3 bg-indigo-600 text-white font-bold text-sm rounded-xl hover:bg-indigo-700 shadow-lg flex items-center justify-center gap-2"
                       >
                           <Wand2 size={16} /> 基于此策略生成话术
                       </button>
                  </div>
              </div>
          </div>
      )}

      {/* 3. AI Script Modal */}
      {showAiModal && selectedProp && (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
           <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-scale-up h-[70vh] sm:h-auto">
               <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-full flex items-center justify-center shadow-lg text-white">
                            <Bot size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-800">智能议价军师</h2>
                            <p className="text-xs text-gray-500">已结合业主“{selectedProp.ownerMentality === OwnerMentality.URGENT ? '急售' : '试探'}”心态生成</p>
                        </div>
                    </div>
                    <button onClick={closeModal} className="p-2 bg-white rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <X size={20} />
                    </button>
               </div>

               <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
                   {loading ? (
                        <div className="flex flex-col items-center justify-center py-10 gap-4">
                            <div className="relative">
                                <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-500 rounded-full animate-spin"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-indigo-500"><Bot size={24}/></div>
                            </div>
                            <div className="text-center">
                                <p className="text-sm font-bold text-gray-800">正在分析全网竞品数据...</p>
                                <p className="text-xs text-gray-500 mt-1">计算去化周期 · 比对同户型价差</p>
                            </div>
                        </div>
                   ) : (
                       <div className="animate-fade-in space-y-4">
                           <div className="bg-white p-5 rounded-2xl shadow-sm border border-indigo-100 relative">
                               <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 rounded-l-2xl"></div>
                               <h4 className="text-sm font-bold text-indigo-900 mb-3 flex items-center gap-2"><MessageSquare size={16}/> 建议话术</h4>
                               <p className="text-gray-700 text-sm leading-7 whitespace-pre-wrap">{script}</p>
                           </div>
                           
                           <div className="flex gap-3">
                                <button 
                                    onClick={() => {navigator.clipboard.writeText(script); alert('已复制');}}
                                    className="flex-1 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 font-bold text-sm"
                                >
                                    <Copy size={16} /> 复制话术
                                </button>
                                <button 
                                    onClick={closeModal}
                                    className="flex-1 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-bold text-sm"
                                >
                                    关闭
                                </button>
                           </div>
                       </div>
                   )}
               </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Competitiveness;
