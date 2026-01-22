
export enum ChangeType {
  NEW_LISTING = 1,
  PRICE_DROP = 2,
  PRICE_HIKE = 3,
  SOLD = 4,
  OFF_MARKET = 5
}

export enum InternalStatus {
  MISSING = 0,
  ENTERED = 1,
  INVALID = 2
}

// New: Lead Status for Gap Discovery
export enum GapStatus {
  PENDING = 'PENDING',       // 待认领 (公海)
  PROCESSING = 'PROCESSING', // 跟进中 (私海)
  CONVERTED = 'CONVERTED',   // 已转化 (成功)
  IGNORED = 'IGNORED'        // 已忽略/无效
}

export type PriorityLevel = 'P0' | 'P1' | 'P2';

export interface CompetitorDynamic {
    date: string;
    event: string;
    price?: number;
    description?: string;
}

export interface SimpleInternalListing {
    id: string;
    internalId: string;
    title: string;
    price: number;
}

export interface Listing {
  id: string;
  listingId: string;
  internalId?: string;
  communityName: string;
  buildingInfo: string;
  layout: string;
  area: number;
  currentPrice: number;
  oldPrice?: number;
  myPrice?: number;
  unitPrice: number;
  changeType: ChangeType;
  changeTime: string;
  changeTimestamp: string;
  priceAdjAmount?: number;
  priceAdjRatio?: number;
  sourcePlatform: string;
  hasInternalKey: boolean;
  competitorKeyPlatform?: string;
  keyTime?: string;
  hasInternalSurvey: boolean;
  competitorSurveyPlatform?: string;
  hasInternalEntrust: boolean;
  competitorEntrustPlatform?: string;
  hasInternalVerification: boolean;
  competitorVerificationPlatform?: string;
  showings7d: number;
  showings30d: number;
  listedDate: string;
  offMarketTime?: string;
  url: string;
  isRead: boolean;
  priority: PriorityLevel;
  competitorHeat: number;
  isGodPrice: boolean;
  tags: string[];
  competitorTags?: string[];
  agentNote?: string;
  dynamics?: CompetitorDynamic[];
}

// AI Candidate for Room Prediction
export interface GapCandidate {
    unitName: string;      // e.g., "8栋-402" or "8栋-02室(3-6层)"
    probability: number;   // 0-100
    tags: string[];        // ["面积完全匹配", "户型一致", "非顶底"]
    reason: string;        // "楼盘字典中，仅02室为89平，其余均为120平"
}

export interface GapProperty {
  id: string;
  gapId: string;
  communityName: string;
  buildingInfo: string; // The vague info from competitor e.g. "8栋 低楼层"
  layout: string;      // "3室2厅"
  area: number;
  
  competitorPrice: number;
  avgUnitPrice: number;
  
  sourceLink: string;
  sourcePlatform: string; // '贝壳' | '链家'
  
  confidenceScore: number; // 0-1.0 (Overall confidence)
  
  // New: AI Reasoning Engine Data
  matchStrategy: 'EXACT_AREA' | 'STACK_INFERENCE' | 'IMAGE_MATCH' | 'HISTORY_TRACE'; 
  candidates: GapCandidate[]; // List of potential units
  
  status: GapStatus; 
  assignee?: string;
  detectedTime: string; 
  
  potentialCommission: number;
  gapTags: string[]; 
  
  lat?: number;
  lng?: number;
}

export interface CompetitorListing {
  id: string;
  platform: string;
  price: number;
  link: string;
  attentionScore: number; // 0-100 Heat Index
  daysOnMarket: number;
}

export enum OwnerMentality {
    URGENT = 'URGENT',      // 急售/置换
    TESTING = 'TESTING',    // 试探市场
    FIRM = 'FIRM',          // 价格坚挺
    Hesitant = 'HESITANT'   // 犹豫不决
}

export interface PriceAnalysis {
  id: string;
  communityName: string;
  buildingInfo: string;
  layout: string;      // Added layout for context
  area: number;
  
  myPrice: number;
  marketMinPrice: number;
  marketAvgPrice: number;
  priceBias: number;
  
  ownerMentality: OwnerMentality; // Added for AI script
  myAttentionScore: number;       // My traffic score
  avgDaysOnMarket: number;        // Liquidity metric

  competitors: CompetitorListing[];
  recommendation?: string;
}

export interface CrawlerRule {
  id: string;
  name: string;
  targetPlatform: string;
  frequency: 'Real-time' | 'Hourly' | 'Daily';
  status: 'Active' | 'Paused';
  targetCity: string;
}

export interface CrawlerLog {
  id: string;
  timestamp: string;
  message: string;
  status: 'SUCCESS' | 'WARN' | 'ERROR';
}

export interface StorePerformance {
  id: string;
  storeName: string;
  conversionRate: number;
  totalEntries: number;
}

export interface SubscriptionConfig {
    communities: string[];
    regions: string[];
    enablePush: boolean;
    enableWeChat: boolean;
    pushTimeStart: string;
    pushTimeEnd: string;
}

// Updated based on user request
export enum NotificationType {
  INTELLIGENCE = 'INTELLIGENCE', // 情报 (新上/降价/成交/比对) -> 去跟进
  GAP = 'GAP',                   // 漏盘 (我司无) -> 去认领/录入
  COMPETITIVENESS = 'COMPETITIVENESS', // 控盘 (我司有但竞争力下降) -> 去控盘
  SYSTEM = 'SYSTEM'              // 系统 (周报)
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  content: string;
  time: string;
  isRead: boolean;
  linkTo?: ViewState; // Optional link to navigate
  actionText?: string;
}

export enum ViewState {
  INTELLIGENCE = 'intelligence',
  GAP_DISCOVERY = 'gap_discovery',
  COMPETITIVENESS = 'competitiveness',
  DASHBOARD = 'dashboard',
  STRATEGY = 'strategy',
  WORKBENCH = 'workbench',
  NOTIFICATIONS = 'notifications' // Added
}

export enum UserRole {
  AGENT = 'AGENT',
  MANAGER = 'MANAGER'
}
