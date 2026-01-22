
import { ChangeType, Listing, GapProperty, GapStatus, PriceAnalysis, CrawlerRule, CrawlerLog, StorePerformance, SimpleInternalListing, OwnerMentality, Notification, NotificationType, ViewState } from '../types';

export const MOCK_INTERNAL_LISTINGS: SimpleInternalListing[] = [
    { id: 'int_1', internalId: 'HS250613388614', title: '北辰三角洲 8栋-1202 (3室2厅)', price: 215 },
    { id: 'int_2', internalId: 'HS250613399111', title: '北辰三角洲 6栋-301 (2室1厅)', price: 155 },
    { id: 'int_3', internalId: 'HS250613377222', title: '北辰三角洲 12栋-1002 (3室2厅)', price: 220 },
    { id: 'int_4', internalId: 'HS2501002233', title: '中建梅溪湖中心 3栋-501 (2室1厅)', price: 180 },
];

export const MOCK_COMMUNITIES = [
    '北辰三角洲', '湘江世纪城', '中建梅溪湖中心', '钰龙天下', '八方小区',
    '梅溪湖金茂府', '保利西海岸', '恒大御景湾', '运达中央广场', '阳光100国际新城',
    '长房白沙湾', '卓越浅水湾', '建发中央公园', '华润置地广场', '万科里金域国际',
    '中海国际社区', '龙湖湘风原著'
];

export const MOCK_NOTIFICATIONS: Notification[] = [
    // 1. Intelligence (情报 - 去跟进)
    {
        id: 'n1',
        type: NotificationType.INTELLIGENCE,
        title: '📉 竞对降价情报',
        content: '北辰三角洲 8栋-1202 (3室2厅) 竞对挂牌价下调 10万 (现价205万)，触发降价异动，请及时跟进核实。',
        time: '10分钟前',
        isRead: false,
        linkTo: ViewState.INTELLIGENCE,
        actionText: '去跟进'
    },
    {
        id: 'n2',
        type: NotificationType.INTELLIGENCE,
        title: '🔥 热门新上房源',
        content: '湘江世纪城 新上一套“全网最低”3室房源，挂牌价145万，低于同户型均价15%，建议重点关注。',
        time: '35分钟前',
        isRead: false,
        linkTo: ViewState.INTELLIGENCE,
        actionText: '去跟进'
    },
    
    // 2. Gap (漏盘 - 去认领/录入)
    {
        id: 'n3',
        type: NotificationType.GAP,
        title: '🕵️ 发现疑似漏盘',
        content: '系统在【梅溪湖金茂府】捕获一套“3室2厅”房源 (310万)，经One-ID比对为“我司缺失”状态，潜在佣金6.2万。',
        time: '1小时前',
        isRead: false,
        linkTo: ViewState.GAP_DISCOVERY,
        actionText: '去认领'
    },
    {
        id: 'n4',
        type: NotificationType.GAP,
        title: '🕵️ 优质公海线索',
        content: '恒大御景湾 11栋低楼层房源，竞对挂牌价115万，系统判定为有效漏盘，请尽快录入系统。',
        time: '3小时前',
        isRead: true,
        linkTo: ViewState.GAP_DISCOVERY,
        actionText: '去录入'
    },

    // 3. Competitiveness (控盘 - 去维护/控盘)
    {
        id: 'n5',
        type: NotificationType.COMPETITIVENESS,
        title: '⚠️ 房源竞争力告急',
        content: '您维护的角色房源【北辰三角洲】12栋-1002，因今日竞品低价冲击，性价比排名跌至第8名，建议联系业主议价。',
        time: '2小时前',
        isRead: false,
        linkTo: ViewState.COMPETITIVENESS,
        actionText: '去控盘'
    },

    // 4. System (系统 - 周报)
    {
        id: 'n6',
        type: NotificationType.SYSTEM,
        title: '📊 本周转化周报',
        content: '您的《本周房源拓盘与控盘转化周报》已生成。本周您共跟进情报 28 条，成功挖掘漏盘 3 套，维护房源热度提升 12%。',
        time: '昨天 09:00',
        isRead: true,
        linkTo: ViewState.DASHBOARD,
        actionText: '查看周报'
    }
];

export const MOCK_INTELLIGENCE: Listing[] = [
  {
    id: '1',
    listingId: 'BK-1001',
    internalId: 'HS250613388614',
    communityName: '北辰三角洲',
    buildingInfo: '8栋*02',
    layout: '3室2厅',
    area: 128,
    currentPrice: 205, 
    oldPrice: 215,
    myPrice: 215,
    unitPrice: 16015,
    changeType: ChangeType.PRICE_DROP,
    changeTime: '10分钟前',
    changeTimestamp: '2023-10-27',
    priceAdjAmount: -10,
    priceAdjRatio: -4.6,
    sourcePlatform: '某壳',
    hasInternalKey: false,
    competitorKeyPlatform: '某壳',
    keyTime: '2023-10-25',
    hasInternalSurvey: false,
    competitorSurveyPlatform: '某壳',
    hasInternalEntrust: true,
    competitorEntrustPlatform: '某壳',
    hasInternalVerification: false,
    competitorVerificationPlatform: '已核验',
    showings7d: 12,
    showings30d: 45,
    listedDate: '2023-09-15',
    url: '#',
    isRead: false,
    priority: 'P0',
    competitorHeat: 95,
    isGodPrice: true,
    tags: ['满五唯一'],
    competitorTags: ['业主急售', '随时看房', '一线江景'], 
    agentNote: '业主已定房，急需资金，价格可谈空间极大，建议重点突破。',
    dynamics: [
        { date: '10-27 10:30', event: '价格调整', price: 205, description: '直降10万，击穿底价' },
        { date: '10-25 14:00', event: '带看反馈', description: '某壳经纪人带看，反馈客户意向度高' },
        { date: '10-15 09:00', event: '新上挂牌', price: 215 }
    ]
  },
  {
    id: '5',
    listingId: 'LJ-3001',
    internalId: undefined, 
    communityName: '湘江世纪城',
    buildingInfo: '9栋*01',
    layout: '3室2厅',
    area: 118,
    currentPrice: 145,
    myPrice: undefined,
    unitPrice: 12288,
    changeType: ChangeType.NEW_LISTING,
    changeTime: '5分钟前',
    changeTimestamp: '2023-10-27',
    sourcePlatform: '某壳',
    hasInternalKey: false,
    competitorKeyPlatform: '某壳',
    hasInternalSurvey: false,
    competitorSurveyPlatform: '某壳',
    hasInternalEntrust: false,
    competitorEntrustPlatform: '某壳',
    hasInternalVerification: false,
    competitorVerificationPlatform: '某壳',
    showings7d: 3,
    showings30d: 3,
    listedDate: '2023-10-27',
    url: '#',
    isRead: false,
    priority: 'P0',
    competitorHeat: 98,
    isGodPrice: true,
    tags: [],
    competitorTags: ['全网最低', '急售', '学区未占用'],
    agentNote: '房东置换急售，单价仅1.2万，远低于市场价，预计24小时内成交。',
    dynamics: [
        { date: '10-27 11:00', event: '新上挂牌', price: 145, description: '全网最低价，高层看江' }
    ]
  },
  {
    id: '2',
    listingId: 'BK-1002',
    internalId: 'HS2501002233',
    communityName: '中建梅溪湖中心',
    buildingInfo: '3栋*01',
    layout: '2室1厅',
    area: 75,
    currentPrice: 180,
    myPrice: 180, 
    unitPrice: 24000,
    changeType: ChangeType.NEW_LISTING,
    changeTime: '30分钟前',
    changeTimestamp: '2023-10-27',
    sourcePlatform: '某壳',
    hasInternalKey: true, 
    hasInternalSurvey: true, 
    hasInternalEntrust: true,
    competitorEntrustPlatform: '某壳',
    hasInternalVerification: true,
    competitorVerificationPlatform: '某壳',
    showings7d: 5,
    showings30d: 18,
    listedDate: '2023-10-20',
    url: '#',
    isRead: false,
    priority: 'P1',
    competitorHeat: 60,
    isGodPrice: false,
    tags: ['精装修', '梅溪湖核心'],
    agentNote: '目前为空置状态，钥匙在店。',
    dynamics: [
        { date: '10-27 10:10', event: '新上挂牌', price: 180 }
    ]
  },
  {
    id: '3',
    listingId: 'WB-2001',
    internalId: 'HS2412889911',
    communityName: '钰龙天下',
    buildingInfo: '15栋*05',
    layout: '4室2厅',
    area: 140,
    currentPrice: 420,
    myPrice: 410, 
    oldPrice: 410,
    unitPrice: 30000,
    changeType: ChangeType.PRICE_HIKE,
    changeTime: '1小时前',
    changeTimestamp: '2023-10-27',
    priceAdjAmount: 10,
    priceAdjRatio: 2.4,
    sourcePlatform: '某壳',
    hasInternalKey: false,
    hasInternalSurvey: true,
    hasInternalEntrust: true,
    competitorEntrustPlatform: '某壳',
    hasInternalVerification: true,
    competitorVerificationPlatform: undefined, 
    showings7d: 1,
    showings30d: 5,
    listedDate: '2023-08-10',
    url: '#',
    isRead: true,
    priority: 'P2',
    competitorHeat: 30,
    isGodPrice: false,
    tags: ['双学位', '大户型'],
    dynamics: [
         { date: '10-27 09:00', event: '价格调整', price: 420, description: '业主心态发生变化，反价10万' },
         { date: '10-20 10:00', event: '新上挂牌', price: 410 }
    ]
  },
  {
    id: '4',
    listingId: 'BK-1005',
    internalId: 'HS2503998877',
    communityName: '保利西海岸',
    buildingInfo: '6栋*06',
    layout: '3室1厅',
    area: 89,
    currentPrice: 195,
    unitPrice: 21910,
    changeType: ChangeType.SOLD,
    changeTime: '2小时前',
    changeTimestamp: '2023-10-27',
    offMarketTime: '2023-10-27',
    sourcePlatform: '某壳',
    hasInternalKey: false,
    hasInternalSurvey: false,
    hasInternalEntrust: false,
    competitorEntrustPlatform: undefined,
    hasInternalVerification: false,
    competitorVerificationPlatform: undefined,
    showings7d: 20,
    showings30d: 88,
    listedDate: '2023-09-01',
    url: '#',
    isRead: true,
    priority: 'P1',
    competitorHeat: 80,
    isGodPrice: false,
    tags: [],
    dynamics: [
        { date: '10-27 08:30', event: '已成交', price: 192, description: '成交周期仅15天' }
    ]
  },
];

export const MOCK_GAP_PROPERTIES: GapProperty[] = [
  {
    id: 'g1',
    gapId: 'GAP-2023-001',
    communityName: '梅溪湖金茂府',
    buildingInfo: '2栋 高楼层', 
    layout: '3室2厅',
    area: 125,
    competitorPrice: 310,
    avgUnitPrice: 24800,
    sourceLink: '#',
    sourcePlatform: '某壳',
    confidenceScore: 0.98,
    matchStrategy: 'STACK_INFERENCE',
    candidates: [
        { 
            unitName: '2栋-1804', 
            probability: 98, 
            tags: ['面积完全匹配', '户型指纹一致'], 
            reason: '楼盘字典显示，2栋高区仅04室为125平，01/02室均为89平。且竞对图片窗外视野与18楼一致。' 
        }
    ],
    status: GapStatus.PENDING,
    detectedTime: '15分钟前',
    potentialCommission: 62000, 
    gapTags: ['高佣金', '核心盘', '独家漏盘'],
    lat: 28.1987,
    lng: 112.9150
  },
  {
    id: 'g2',
    gapId: 'GAP-2023-002',
    communityName: '恒大御景湾',
    buildingInfo: '11栋 低楼层',
    layout: '2室1厅',
    area: 89,
    competitorPrice: 115,
    avgUnitPrice: 12921,
    sourceLink: '#',
    sourcePlatform: '链家',
    confidenceScore: 0.75,
    matchStrategy: 'EXACT_AREA',
    candidates: [
        { 
            unitName: '11栋-302', 
            probability: 60, 
            tags: ['面积匹配'], 
            reason: '302室面积89.02平，符合竞对描述。' 
        },
        { 
            unitName: '11栋-402', 
            probability: 35, 
            tags: ['面积近似'], 
            reason: '402室面积89.05平，亦在误差范围内。' 
        }
    ],
    status: GapStatus.PENDING,
    detectedTime: '2小时前',
    potentialCommission: 23000,
    gapTags: ['急售', '低于市价'],
    lat: 28.2568,
    lng: 112.9865
  },
  {
    id: 'g3',
    gapId: 'GAP-2023-003',
    communityName: '长房白沙湾',
    buildingInfo: '5栋 中楼层',
    layout: '1室1厅',
    area: 58,
    competitorPrice: 65,
    avgUnitPrice: 11206,
    sourceLink: '#',
    sourcePlatform: '58同城',
    confidenceScore: 0.92,
    matchStrategy: 'IMAGE_MATCH',
    candidates: [
        {
            unitName: '5栋-501',
            probability: 92,
            tags: ['精装匹配', '视野分析'],
            reason: '竞对内饰图与我司501历史实勘图（2年前）高度相似，判断为同一房源再次挂牌。'
        }
    ],
    status: GapStatus.PROCESSING,
    assignee: '张三',
    detectedTime: '昨天',
    potentialCommission: 13000,
    gapTags: [],
    lat: 28.1678,
    lng: 113.0156
  },
  {
    id: 'g4',
    gapId: 'GAP-2023-004',
    communityName: '运达中央广场',
    buildingInfo: 'A栋 高区',
    layout: '5室3厅',
    area: 360,
    competitorPrice: 1580,
    avgUnitPrice: 43888,
    sourceLink: '#',
    sourcePlatform: '某壳',
    confidenceScore: 0.99,
    matchStrategy: 'HISTORY_TRACE',
    candidates: [
        {
            unitName: 'A栋-2801',
            probability: 99,
            tags: ['顶级豪宅', '历史挂牌'],
            reason: '该房源曾于2021年在某壳挂牌，房号确认为2801，One-ID特征指纹完全吻合。'
        }
    ],
    status: GapStatus.CONVERTED,
    assignee: '李四',
    detectedTime: '3天前',
    potentialCommission: 316000,
    gapTags: ['长沙豪宅', '必看'],
    lat: 28.1650,
    lng: 113.0380
  },
];

export const MOCK_ANALYSIS: PriceAnalysis[] = [
  {
    id: 'a1',
    communityName: '北辰三角洲',
    buildingInfo: '12栋1002',
    layout: '3室2厅',
    area: 128,
    myPrice: 220,
    marketMinPrice: 205,
    marketAvgPrice: 215,
    priceBias: 7.3, 
    
    ownerMentality: OwnerMentality.TESTING, // Trying the market
    myAttentionScore: 35, // Low attention because price is high
    avgDaysOnMarket: 45,

    competitors: [
      { id: 'c1', platform: '某壳', price: 205, link: '#', attentionScore: 88, daysOnMarket: 10 }, // Hot!
      { id: 'c2', platform: '链家', price: 210, link: '#', attentionScore: 65, daysOnMarket: 22 },
      { id: 'c3', platform: '58', price: 218, link: '#', attentionScore: 40, daysOnMarket: 30 },
    ],
  },
  {
    id: 'a2',
    communityName: '中建梅溪湖中心',
    buildingInfo: '5栋301',
    layout: '2室1厅',
    area: 88,
    myPrice: 178,
    marketMinPrice: 180,
    marketAvgPrice: 185,
    priceBias: -1.1,

    ownerMentality: OwnerMentality.URGENT, // Urgent sell
    myAttentionScore: 92, // High attention
    avgDaysOnMarket: 12,

    competitors: [
      { id: 'c4', platform: '某壳', price: 180, link: '#', attentionScore: 85, daysOnMarket: 5 },
      { id: 'c5', platform: '58', price: 182, link: '#', attentionScore: 70, daysOnMarket: 15 },
    ],
  }
];

export const MOCK_CRAWLER_RULES: CrawlerRule[] = [
  { id: 'r1', name: '长沙核心商圈监控', targetPlatform: '某壳/某壳', frequency: 'Real-time', status: 'Active', targetCity: '长沙' },
  { id: 'r2', name: '全城新房源扫描', targetPlatform: 'All', frequency: 'Hourly', status: 'Active', targetCity: '长沙' },
  { id: 'r3', name: '法拍房/急售房抓取', targetPlatform: '阿里拍卖/58', frequency: 'Real-time', status: 'Paused', targetCity: '长沙' },
];

export const MOCK_CRAWLER_LOGS: CrawlerLog[] = [
    { id: '1', timestamp: '10:23:45', message: '抓取某壳找房 [长沙] 数据成功，新增 12 条', status: 'SUCCESS' },
    { id: '2', timestamp: '10:23:42', message: '分析 [北辰三角洲] 价格异动...', status: 'SUCCESS' },
    { id: '3', timestamp: '10:23:30', message: '某壳接口响应延迟 (500ms)', status: 'WARN' },
    { id: '4', timestamp: '10:23:15', message: '检测到重复房源 ID: BK-1002，自动合并', status: 'SUCCESS' },
    { id: '5', timestamp: '10:23:05', message: '抓取某壳 [岳麓区] 完成', status: 'SUCCESS' },
];

export const MOCK_STORE_PERFORMANCE: StorePerformance[] = [
    { id: 's1', storeName: '五一广场旗舰店', conversionRate: 88, totalEntries: 145 },
    { id: 's2', storeName: '梅溪湖金茂店', conversionRate: 76, totalEntries: 230 },
    { id: 's3', storeName: '滨江新城店', conversionRate: 65, totalEntries: 98 },
    { id: 's4', storeName: '麓谷高新店', conversionRate: 45, totalEntries: 56 },
    { id: 's5', storeName: '洋湖湿地店', conversionRate: 32, totalEntries: 45 },
];
