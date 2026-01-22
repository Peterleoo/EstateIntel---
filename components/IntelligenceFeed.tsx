import React, { useState } from 'react';
import { ChangeType, Listing, UserRole } from '../types';
import { MOCK_INTELLIGENCE, MOCK_INTERNAL_LISTINGS } from '../services/mockData';
import { ArrowDown, ArrowUp, Zap, ExternalLink, CheckCircle, Flame, Siren, X, Eye, History, User, ChevronRight, Key, ClipboardCheck, Tag, Fingerprint, Calendar, ArrowRightLeft, ShieldAlert, Clock, TrendingUp, FileSignature, ShieldCheck, Link2, MessageSquare, Lock } from 'lucide-react';

interface IntelligenceFeedProps {
  role: UserRole;
}

type FollowUpStatus = 'MISSING' | 'EXISTING';

const IntelligenceFeed: React.FC<IntelligenceFeedProps> = ({ role }) => {
  const [data, setData] = useState<Listing[]>(MOCK_INTELLIGENCE);
  const [filter, setFilter] = useState<'ALL' | 'GOD_PRICE' | ChangeType>('ALL');
  
  // Competitor Modal State (Details)
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  // Follow Up Modal State
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [followUpItem, setFollowUpItem] = useState<Listing | null>(null);
  const [followUpStatus, setFollowUpStatus] = useState<FollowUpStatus>('MISSING');
  const [bindInternalId, setBindInternalId] = useState<string>('');
  const [followUpNote, setFollowUpNote] = useState<string>('');

  const getChangeLabel = (type: ChangeType) => {
    switch (type) {
      case ChangeType.NEW_LISTING: return { text: '新上', color: 'bg-emerald-100 text-emerald-800', icon: <Zap size={14} /> };
      case ChangeType.PRICE_DROP: return { text: '降价', color: 'bg-rose-100 text-rose-800', icon: <ArrowDown size={14} /> };
      case ChangeType.PRICE_HIKE: return { text: '涨价', color: 'bg-blue-100 text-blue-800', icon: <ArrowUp size={14} /> };
      case ChangeType.SOLD: return { text: '成交', color: 'bg-gray-100 text-gray-800', icon: <CheckCircle size={14} /> };
      default: return { text: '未知', color: 'bg-gray-100 text-gray-800', icon: null };
    }
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'P0': return 'border-l-4 border-l-rose-500 bg-rose-50/50';
      case 'P1': return 'border-l-4 border-l-orange-400';
      case 'P2': return 'border-l-4 border-l-blue-300';
      default: return '';
    }
  };

  const openFollowUp = (e: React.MouseEvent | null, item: Listing) => {
    if (e) e.stopPropagation();
    setFollowUpItem(item);
    
    // Auto-detect status based on internalId existence
    if (item.internalId) {
        setFollowUpStatus('EXISTING');
        // Try to auto-match mock data for demo
        const match = MOCK_INTERNAL_LISTINGS.find(l => l.internalId === item.internalId);
        if (match) setBindInternalId(match.id);
        else setBindInternalId('int_1'); // Fallback mock for demo if not found in mock list
    } else {
        setFollowUpStatus('MISSING');
        setBindInternalId('');
    }
    
    setFollowUpNote('');
    setShowFollowUp(true);
  };

  const submitFollowUp = () => {
      if (!followUpItem) return;

      if (followUpStatus === 'EXISTING' && !bindInternalId) {
          alert("请选择要绑定的我司房源");
          return;
      }

      // 1. Mark as read
      setData(prev => prev.map(item => item.id === followUpItem.id ? { ...item, isRead: true } : item));
      
      // 2. Mock submission logic (in real app, send to API)
      alert(`跟进提交成功！\n状态: ${followUpStatus === 'MISSING' ? '我司缺盘' : '我司有盘'}\n${followUpStatus === 'EXISTING' ? `已绑定ID: ${bindInternalId}` : ''}\n备注: ${followUpNote || '无'}`);

      // 3. Close modals
      setShowFollowUp(false);
      setFollowUpItem(null);
      setSelectedListing(null); // Close details modal too if open
  };

  const filteredData = data.filter(item => {
      if (filter === 'ALL') return true;
      if (filter === 'GOD_PRICE') return item.isGodPrice;
      return item.changeType === filter;
  });

  // Helper to calculate price gap
  const getPriceGap = (listing: Listing) => {
      if (!listing.myPrice) return null;
      const gap = listing.myPrice - listing.currentPrice;
      return gap;
  };

  // Helper for Comparison Item
  const ComparisonItem = ({ 
    label, 
    icon, 
    compStatus, 
    internalStatus 
  }: { 
    label: string, 
    icon: React.ReactNode, 
    compStatus: boolean | string | undefined, 
    internalStatus: boolean 
  }) => {
      // Risk: Competitor has it, we don't
      const isRisk = compStatus && !internalStatus;
      // Advantage: We have it, they don't
      const isAdvantage = internalStatus && !compStatus;

      return (
          <div className={`rounded-xl border p-3 flex flex-col justify-between ${
              isRisk ? 'bg-rose-50 border-rose-200' : 
              isAdvantage ? 'bg-emerald-50 border-emerald-200' : 
              'bg-white border-gray-100'
          }`}>
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 mb-2">
                  <span className={isRisk ? 'text-rose-500' : isAdvantage ? 'text-emerald-500' : 'text-gray-400'}>
                      {icon}
                  </span>
                  {label}
              </div>
              
              <div className="space-y-1">
                   {/* Competitor */}
                   <div className="flex justify-between items-center text-[10px]">
                       <span className="text-gray-400">竞对</span>
                       <span className={`font-bold ${compStatus ? 'text-gray-800' : 'text-gray-300'}`}>
                           {compStatus ? '有' : '无'}
                       </span>
                   </div>
                   {/* Internal */}
                   <div className="flex justify-between items-center text-[10px]">
                       <span className="text-gray-400">我司</span>
                       <span className={`font-bold ${internalStatus ? 'text-emerald-600' : 'text-gray-300'}`}>
                           {internalStatus ? '有' : '无'}
                       </span>
                   </div>
              </div>

              {isRisk && <div className="mt-1.5 text-[9px] font-bold text-rose-500 bg-white/50 px-1 py-0.5 rounded text-center border border-rose-100">缺失</div>}
          </div>
      )
  }

  // Check if system identified (to lock fields)
  const isSystemIdentified = !!followUpItem?.internalId;

  return (
    <div className={`space-y-4 ${role === UserRole.AGENT ? 'pb-20' : ''}`}>
      {/* -------------------- FOLLOW UP MODAL -------------------- */}
      {showFollowUp && followUpItem && (
         <div className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
             <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl animate-scale-up overflow-hidden">
                 <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center">
                     <h3 className="font-bold text-gray-800 text-lg">房源跟进反馈</h3>
                     <button onClick={() => setShowFollowUp(false)} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
                 </div>
                 
                 <div className="p-5 space-y-6">
                     {/* Info Snippet */}
                     <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                         <div className="text-xs text-indigo-500 font-bold mb-1">正在跟进 (竞对)</div>
                         <div className="font-bold text-indigo-900">{followUpItem.communityName} {followUpItem.buildingInfo}</div>
                         <div className="text-sm text-indigo-700">{followUpItem.currentPrice}万</div>
                     </div>

                     {/* Status Toggle */}
                     <div>
                         <div className="flex justify-between items-center mb-2">
                             <label className="text-xs font-bold text-gray-500 uppercase">我司状态识别</label>
                             {isSystemIdentified && (
                                 <span className="text-[10px] bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded flex items-center gap-1">
                                     <Lock size={10} /> 系统已自动匹配
                                 </span>
                             )}
                         </div>
                         <div className="flex p-1 bg-gray-100 rounded-xl relative">
                             <button 
                                onClick={() => !isSystemIdentified && setFollowUpStatus('MISSING')}
                                disabled={isSystemIdentified}
                                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                                    followUpStatus === 'MISSING' 
                                    ? 'bg-white shadow text-rose-600' 
                                    : (isSystemIdentified ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-gray-700')
                                }`}
                             >
                                 我司缺盘
                             </button>
                             <button 
                                onClick={() => setFollowUpStatus('EXISTING')}
                                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                                    followUpStatus === 'EXISTING' 
                                    ? 'bg-white shadow text-emerald-600' 
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                             >
                                 我司有盘
                             </button>
                         </div>
                     </div>

                     {/* Dynamic Fields */}
                     {followUpStatus === 'EXISTING' ? (
                         <div className="animate-fade-in space-y-4">
                             <div>
                                 <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">绑定内部房源 <span className="text-rose-500">*</span></label>
                                 <div className="relative">
                                     <Link2 className="absolute left-3 top-3 text-gray-400" size={16} />
                                     <select 
                                        className={`w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl py-3 pl-9 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none ${isSystemIdentified ? 'cursor-not-allowed bg-gray-100 text-gray-500' : ''}`}
                                        value={bindInternalId}
                                        onChange={(e) => setBindInternalId(e.target.value)}
                                        disabled={isSystemIdentified}
                                     >
                                         <option value="">-- 请选择相似房源 --</option>
                                         {MOCK_INTERNAL_LISTINGS.map(l => (
                                             <option key={l.id} value={l.id}>{l.title} - {l.price}万</option>
                                         ))}
                                     </select>
                                     <div className="absolute right-3 top-3.5 pointer-events-none">
                                         {isSystemIdentified ? <Lock size={14} className="text-gray-400"/> : <ArrowDown size={14} className="text-gray-400" />}
                                     </div>
                                 </div>
                                 <p className="text-[10px] text-gray-400 mt-2 ml-1">
                                     {isSystemIdentified ? '系统已自动关联内部One-ID，无需手动修改' : '绑定后系统将自动进行销控对齐和One-ID关联'}
                                 </p>
                             </div>

                             <div>
                                 <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">跟进备注 (选填)</label>
                                 <div className="relative">
                                     <textarea 
                                        className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none h-20 resize-none"
                                        placeholder="例如：价格已更新，核实无误..."
                                        value={followUpNote}
                                        onChange={(e) => setFollowUpNote(e.target.value)}
                                     />
                                 </div>
                             </div>
                         </div>
                     ) : (
                         <div className="animate-fade-in">
                             <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">跟进备注 (选填)</label>
                             <div className="relative">
                                 <textarea 
                                    className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none h-24 resize-none"
                                    placeholder="例如：已联系业主，号码为空号..."
                                    value={followUpNote}
                                    onChange={(e) => setFollowUpNote(e.target.value)}
                                 />
                             </div>
                         </div>
                     )}

                     {/* Footer Actions */}
                     <div className="pt-2">
                         <button 
                            onClick={submitFollowUp}
                            className={`w-full py-3.5 rounded-xl text-white font-bold shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2
                                ${followUpStatus === 'EXISTING' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-gray-900 hover:bg-gray-800'}
                            `}
                         >
                             <CheckCircle size={18} /> 提交跟进
                         </button>
                     </div>
                 </div>
             </div>
         </div>
      )}

      {/* -------------------- DETAILS MODAL -------------------- */}
      {selectedListing && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in">
           <div className="bg-white w-full sm:max-w-lg h-[90vh] sm:h-auto rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col animate-slide-up overflow-hidden">
              {/* Modal Header */}
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                   <div>
                       <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                           {selectedListing.communityName}
                           <span className="text-sm font-normal text-gray-500 bg-white border border-gray-200 px-1.5 rounded">{selectedListing.buildingInfo}</span>
                       </h3>
                       <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                           <span className="flex items-center gap-1"><Fingerprint size={12}/> 内部编号: <span className="font-mono">{selectedListing.internalId || '无'}</span></span>
                           <a href={selectedListing.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-indigo-600 ml-2">
                               <ExternalLink size={12}/> 来源链接
                           </a>
                       </div>
                   </div>
                   <button onClick={() => setSelectedListing(null)} className="p-2 bg-white rounded-full text-gray-400 hover:text-gray-600 shadow-sm border border-gray-100"><X size={20}/></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-50/30">
                  
                  {/* 1. Price Battlefield (Comparison) */}
                  <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                      <div className="flex justify-between items-center mb-4">
                          <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                              <TrendingUp size={16} className="text-indigo-600"/> 价格博弈分析
                          </h4>
                          {(() => {
                              const gap = getPriceGap(selectedListing);
                              if (gap === null) return <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">未录入</span>;
                              if (gap === 0) return <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-bold">价格持平</span>;
                              return gap > 0 
                                ? <span className="text-xs bg-rose-100 text-rose-600 px-2 py-0.5 rounded font-bold">劣势: 高 {gap}万</span>
                                : <span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded font-bold">优势: 低 {Math.abs(gap)}万</span>
                          })()}
                      </div>
                      
                      <div className="flex items-center justify-between relative">
                          {/* Competitor (Left) */}
                          <div className="flex-1">
                              <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                                  <span className="w-2 h-2 rounded-full bg-rose-500"></span> 竞对 ({selectedListing.sourcePlatform})
                              </div>
                              <div className="text-2xl font-bold text-rose-600">{selectedListing.currentPrice}<span className="text-sm">万</span></div>
                              {selectedListing.changeType === ChangeType.PRICE_DROP && (
                                  <div className="text-[10px] text-rose-400 flex items-center gap-1 mt-0.5">
                                      <ArrowDown size={10}/> 降 {Math.abs(selectedListing.priceAdjAmount || 0)}万
                                  </div>
                              )}
                          </div>

                          {/* VS Badge */}
                          <div className="mx-4 flex flex-col items-center justify-center">
                              <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center font-black text-[10px] border border-gray-200 shadow-inner">VS</div>
                          </div>

                          {/* Internal (Right) */}
                          <div className="flex-1 text-right">
                              <div className="text-xs text-gray-400 mb-1 flex items-center justify-end gap-1">
                                   我司 <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                              </div>
                              <div className={`text-2xl font-bold ${selectedListing.myPrice ? 'text-indigo-900' : 'text-gray-300'}`}>
                                  {selectedListing.myPrice || '--'}<span className="text-sm">万</span>
                              </div>
                              {selectedListing.myPrice && selectedListing.currentPrice < selectedListing.myPrice && (
                                  <div className="text-[10px] text-rose-500 font-medium mt-0.5">需调价 {selectedListing.myPrice - selectedListing.currentPrice}万</div>
                              )}
                          </div>
                      </div>
                  </div>

                  {/* 2. Core Resource Matrix (4D Comparison) */}
                  <div className="space-y-2">
                      <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                           <ShieldAlert size={16} className="text-rose-500"/> 核心资源对标
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                          {/* 1. Key */}
                          <ComparisonItem 
                             icon={<Key size={14} />} 
                             label="钥匙" 
                             compStatus={selectedListing.competitorKeyPlatform}
                             internalStatus={selectedListing.hasInternalKey}
                          />
                          {/* 2. Survey */}
                          <ComparisonItem 
                             icon={<ClipboardCheck size={14} />} 
                             label="实勘" 
                             compStatus={selectedListing.competitorSurveyPlatform}
                             internalStatus={selectedListing.hasInternalSurvey}
                          />
                          {/* 3. Entrustment */}
                          <ComparisonItem 
                             icon={<FileSignature size={14} />} 
                             label="委托" 
                             compStatus={selectedListing.competitorEntrustPlatform}
                             internalStatus={selectedListing.hasInternalEntrust}
                          />
                          {/* 4. Verification */}
                          <ComparisonItem 
                             icon={<ShieldCheck size={14} />} 
                             label="核验" 
                             compStatus={selectedListing.competitorVerificationPlatform}
                             internalStatus={selectedListing.hasInternalVerification}
                          />
                      </div>
                  </div>

                  {/* 3. Competitive Intelligence Stats */}
                  <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
                      <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                           <Eye size={16} className="text-orange-500"/> 竞对活跃度情报
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                           <div className="bg-orange-50 rounded-lg p-2.5 flex flex-col items-center">
                               <div className="text-2xl font-bold text-orange-600">{selectedListing.showings7d}</div>
                               <div className="text-[10px] text-orange-400 font-medium">近7日带看</div>
                           </div>
                           <div className="bg-orange-50 rounded-lg p-2.5 flex flex-col items-center">
                               <div className="text-2xl font-bold text-orange-600">{selectedListing.showings30d}</div>
                               <div className="text-[10px] text-orange-400 font-medium">近30日带看</div>
                           </div>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                          <div className="text-xs bg-gray-50 px-2 py-1 rounded text-gray-500 flex items-center gap-1">
                              <Calendar size={12}/> 挂牌: {selectedListing.listedDate}
                          </div>
                          {selectedListing.offMarketTime && (
                              <div className="text-xs bg-gray-50 px-2 py-1 rounded text-gray-500 flex items-center gap-1">
                                  <Clock size={12}/> 下架: {selectedListing.offMarketTime}
                              </div>
                          )}
                      </div>
                  </div>

                  {/* 4. Tags Strategy */}
                  <div className="space-y-2">
                      <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                          <Tag size={16} className="text-indigo-500"/> 竞对营销标签
                      </h4>
                      <div className="flex flex-wrap gap-2">
                          {selectedListing.isGodPrice && (
                              <span className="px-2 py-1 bg-rose-50 text-rose-600 text-xs rounded-md border border-rose-200 font-bold flex items-center gap-1">
                                  <Flame size={12} fill="currentColor" /> 笋盘
                              </span>
                          )}
                          {selectedListing.competitorTags && selectedListing.competitorTags.map(tag => (
                              <span key={tag} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-md border border-indigo-100 font-medium">
                                  {tag}
                              </span>
                          ))}
                      </div>
                  </div>
              </div>

              <div className="p-4 border-t border-gray-100 bg-white">
                  {!selectedListing.isRead ? (
                      <button 
                        onClick={() => openFollowUp(null, selectedListing)}
                        className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all active:scale-95"
                      >
                         立即跟进处理
                      </button>
                  ) : (
                      <button className="w-full py-3 bg-gray-100 text-gray-400 rounded-xl font-bold cursor-not-allowed">已处理</button>
                  )}
              </div>
           </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-1 px-1 scrollbar-hide pt-1">
        {[
          { label: '全部', value: 'ALL' },
          { label: '新上', value: ChangeType.NEW_LISTING },
          { label: '降价', value: ChangeType.PRICE_DROP },
          { label: '涨价', value: ChangeType.PRICE_HIKE },
          { label: '成交', value: ChangeType.SOLD },
        ].map(opt => (
          <button
            key={String(opt.value)}
            onClick={() => setFilter(opt.value as any)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap flex-shrink-0 ${
              filter === opt.value 
                ? 'bg-gray-800 text-white shadow-sm'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Feed List (Lite Version) */}
      <div className="grid grid-cols-1 gap-3">
        {filteredData.map((item) => {
          const badge = getChangeLabel(item.changeType);
          const gap = getPriceGap(item);
          
          return (
            <div 
              key={item.id} 
              onClick={() => setSelectedListing(item)}
              className={`bg-white rounded-xl p-4 border shadow-sm transition-all relative overflow-hidden active:scale-[0.99] cursor-pointer ${getPriorityStyle(item.priority)} ${item.isRead ? 'opacity-60 grayscale-[0.5]' : ''}`}
            >
              {/* Row 1: Header + Badge */}
              <div className="flex justify-between items-start mb-2">
                  <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-gray-800 leading-tight">
                            {item.communityName}
                        </h3>
                        <span className="text-xs text-gray-400">{item.layout} {item.area}㎡</span>
                      </div>
                      <div className="text-[10px] text-gray-400 mt-0.5">{item.buildingInfo}</div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-1 mt-1">
                      <span className="text-[10px] text-gray-300">{item.changeTime}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 ${badge.color}`}>
                        {badge.icon} {badge.text}
                      </span>
                  </div>
              </div>

              {/* Row 2: Price Core Info */}
              <div className="flex items-end justify-between mb-3 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                  <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 mb-0.5">{item.sourcePlatform}报价</span>
                      <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-gray-900 leading-none">{item.currentPrice}<span className="text-sm">万</span></span>
                          {(item.changeType === ChangeType.PRICE_DROP && item.priceAdjAmount) && (
                              <span className="text-xs font-bold text-emerald-500 flex items-center">
                                  <ArrowDown size={10} />{Math.abs(item.priceAdjAmount)}万
                              </span>
                          )}
                      </div>
                  </div>
                  
                  {/* Simplified Comparison Pill */}
                  <div className="text-right">
                       {item.myPrice ? (
                            <div className={`px-2 py-1 rounded text-[10px] font-bold border ${gap && gap > 0 ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                {gap === 0 ? '价格持平' : (gap && gap > 0 ? `比我司低 ${gap}万` : `比我司高 ${Math.abs(gap || 0)}万`)}
                            </div>
                       ) : (
                           <div className="px-2 py-1 rounded text-[10px] font-bold bg-gray-100 text-gray-500 border border-gray-200">
                               我司未录入
                           </div>
                       )}
                  </div>
              </div>

              {/* Row 3: Tags & Action */}
              <div className="flex justify-between items-center">
                  <div className="flex flex-wrap gap-1.5 max-w-[65%]">
                      {item.isGodPrice && (
                          <span className="text-[10px] text-white bg-rose-500 px-1.5 py-0.5 rounded border border-rose-600 font-bold flex items-center gap-1 shadow-sm">
                              <Flame size={10} fill="currentColor" /> 笋盘
                          </span>
                      )}
                      {item.competitorTags?.slice(0, 2).map(tag => (
                          <span key={`comp-${tag}`} className="text-[10px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100 truncate">
                              {tag}
                          </span>
                      ))}
                      {item.tags?.slice(0, 1).map(tag => (
                          <span key={tag} className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">
                              {tag}
                          </span>
                      ))}
                  </div>

                  {!item.isRead && (
                    <button 
                      onClick={(e) => openFollowUp(e, item)}
                      className="px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-lg shadow-sm active:scale-95 flex items-center gap-1 transition-colors hover:bg-gray-800"
                    >
                      跟进 <ChevronRight size={12} />
                    </button>
                  )}
              </div>
            </div>
          );
        })}
        {filteredData.length === 0 && (
           <div className="text-center py-12 text-gray-400">
             <div className="mb-2 text-4xl">📭</div>
             暂无相关情报
           </div>
        )}
      </div>
    </div>
  );
};

export default IntelligenceFeed;