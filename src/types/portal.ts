export type PerspectiveMode = 'elite_pro' | 'free_teaser' | 'bo_beast_vip';

export type PortalTab = 'market' | 'calls' | 'vault' | 'upgrade';

export type CallTier = 'BO_BEAST' | 'SWING_SNIPER' | 'VALUE_HUNTER';

export type CallStatus = 'OPEN' | 'TARGET_ACHIEVED' | 'CLOSED' | 'CANCELLED';

export interface MarketIndex {
  id: string;
  name: string;
  exchange: string;
  price: number;
  change: number;
  changePct: number;
  subtitle: string;
}

export interface TickerItem {
  symbol: string;
  price: number;
  changePct: number;
}

export interface TradeTimelineEvent {
  timestamp: string;
  title: string;
  detail: string;
}

export interface EquityCall {
  id: string;
  symbol: string;
  companyName: string;
  exchange: 'NSE' | 'BSE';
  sector: string;
  tier: CallTier;
  tierLabel: string;
  action: 'BUY' | 'ACCUMULATE';
  status: CallStatus;
  entryMin: number;
  entryMax: number;
  cmp: number;
  target: number;
  stopLoss: number;
  riskReward: string;
  timeframe: string;
  updatedAt: string;
  thesis: string;
  catalysts: string[];
  timeline: TradeTimelineEvent[];
}

export interface PriceAlert {
  id: string;
  callId: string;
  symbol: string;
  alertType: 'TARGET' | 'STOP_LOSS';
  triggerPrice: number;
  createdAt: string;
  triggered: boolean;
}

export type DossierCategory =
  | 'Sector Deep-Dives'
  | 'Quarterly Models'
  | 'Special Situations';

export interface ResearchDossier {
  id: string;
  docCode: string;
  title: string;
  category: DossierCategory;
  accessType: 'Universal Premium' | 'Client-Assigned VIP';
  pages: number;
  publishedAt: string;
  analystDesk: string;
  summary: string;
  coverImage: string;
  page1Highlights: string[];
  page2Metrics: {
    company: string;
    cmp: string;
    fairValue: string;
    roe: string;
    peMultiple: string;
  }[];
  page2Note: string;
}

export interface DocumentAccessLog {
  id: string;
  timestamp: string;
  viewer: string;
  docCode: string;
  title: string;
  watermarkHash: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  billingCycle: string;
  priceInr: number;
  featured?: boolean;
  badge: string;
  unlocksTiers: CallTier[];
  features: string[];
}

export interface AcademyCohort {
  id: string;
  name: string;
  schedule: string;
  priceInr: number;
  seatsLeft: number;
  badge: string;
  highlights: string[];
}

export interface KycConsentRecord {
  clientName: string;
  panMasked: string;
  ckycStatus: string;
  riskProfile: string;
  suitabilityScore: string;
  agreementTimestamp: string;
  consentHash: string;
}
