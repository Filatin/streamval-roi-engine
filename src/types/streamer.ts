export type Platform = 'twitch' | 'youtube' | 'kick' | 'tiktok';

export type StreamCategory = 
  | 'fps_shooter' 
  | 'moba_strategy' 
  | 'variety_gaming' 
  | 'just_chatting' 
  | 'tech_hardware' 
  | 'mobile_gaming' 
  | 'esports_pro' 
  | 'lifestyle_irl'
  | 'finance_crypto';

export type GeoTier = 'tier_1' | 'tier_2' | 'tier_3';

export interface DeliverableItem {
  id: string;
  name: string;
  category: 'stream' | 'chat' | 'social' | 'rights';
  included: boolean;
  baseEstimatedValue: number;
  description: string;
}

export interface StreamerProfile {
  id: string;
  name: string;
  handle: string;
  avatarUrl?: string;
  platform: Platform;
  category: StreamCategory;
  geoTier: GeoTier;
  notes?: string;
}

export interface PerformanceStats {
  avgConcurrentViewers: number; // ACV / CCV
  peakViewers: number;
  streamHoursPerActivation: number; // e.g. 2.5 hours
  numberOfStreams: number; // e.g. 2 streams
  averageSessionDurationMinutes: number; // Avg time a viewer stays (standard 25-45m)
  chatActivityRatePercent: number; // Active chatters & link clickers (standard 5-10%)
  vodViewershipMultiplierPercent: number; // Residual VOD views (standard 15-30%)
}

export interface CampaignCommercials {
  proposedFee: number; // Creator's requested budget ($)
  targetMaxCpm: number; // Advertiser target ceiling CPM ($)
  currency: string;
  deliverables: DeliverableItem[];
  exclusivityDays: number;
}

export interface CalculatedEfficiencyMetrics {
  viewerHours: number; // Total hours watched
  projectedUniqueReach: number; // Deduplicated estimated unique viewers
  liveGrossImpressions: number; // Exposures during live stream
  vodGrossImpressions: number; // Residual VOD impressions
  totalGrossImpressions: number; // Live + VOD
  estimatedEngagedViewers: number; // Chatters, link clickers, active participants
  
  expectedCpm: number; // Cost Per Mille Gross Impressions
  costPerUniqueViewer: number; // CPUV / eCPV
  costPerEngagedViewer: number; // CPEV
  costPerViewerHour: number; // Cost per 1 hour watched
  
  benchmarkCategoryCpm: number; // Baseline market CPM for this category & geo
  fairMarketValueMin: number; // Estimated minimum fair fee
  fairMarketValueTarget: number; // Realistic market equilibrium fee
  fairMarketValueMax: number; // Premium fair fee with all deliverables
  
  deltaVsBenchmarkPercent: number; // % over or under fair market value
  recommendedCounterOffer: number; // Fee to match target max CPM
  feeDifferenceToTarget: number; // Over/under budget in dollars
  
  verdict: TrafficLightVerdict;
  verdictReason: string;
  efficiencyScore: number; // 0-100 index
  keyStrengths: string[];
  keyRisks: string[];
}

export type TrafficLightVerdict = 'GREEN' | 'YELLOW' | 'RED';

export interface StreamerEvaluation {
  id: string;
  profile: StreamerProfile;
  stats: PerformanceStats;
  commercials: CampaignCommercials;
  metrics: CalculatedEfficiencyMetrics;
  createdAt: string;
  tags?: string[];
}

export interface CategoryBenchmark {
  category: StreamCategory;
  label: string;
  baseCpmTier1: { min: number; target: number; max: number };
  typicalEngagementRate: number; // 0.06 = 6%
  typicalTurnoverMultiplier: number; // hourly audience turnover
  description: string;
}
