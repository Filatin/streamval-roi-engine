import { CategoryBenchmark, DeliverableItem, GeoTier, Platform, StreamCategory, StreamerEvaluation } from '../types/streamer';

export const CATEGORY_BENCHMARKS: Record<StreamCategory, CategoryBenchmark> = {
  fps_shooter: {
    category: 'fps_shooter',
    label: 'FPS / Battle Royale (Valorant, CS2, CoD, Apex)',
    baseCpmTier1: { min: 20, target: 26, max: 34 },
    typicalEngagementRate: 0.065,
    typicalTurnoverMultiplier: 1.7,
    description: 'High adrenaline, high retention during competitive matches. Moderate chat speed.',
  },
  moba_strategy: {
    category: 'moba_strategy',
    label: 'MOBA / Strategy (LoL, Dota 2, TFT)',
    baseCpmTier1: { min: 18, target: 24, max: 32 },
    typicalEngagementRate: 0.058,
    typicalTurnoverMultiplier: 1.5,
    description: 'Long session times, highly loyal returning core audience.',
  },
  variety_gaming: {
    category: 'variety_gaming',
    label: 'Variety Gaming & Indie Releases',
    baseCpmTier1: { min: 22, target: 28, max: 38 },
    typicalEngagementRate: 0.082,
    typicalTurnoverMultiplier: 1.9,
    description: 'Strong personality loyalty, higher receptivity to new game trials and sponsored integrations.',
  },
  just_chatting: {
    category: 'just_chatting',
    label: 'Just Chatting / Podcast / IRL / Commentary',
    baseCpmTier1: { min: 16, target: 22, max: 30 },
    typicalEngagementRate: 0.095,
    typicalTurnoverMultiplier: 2.1,
    description: 'Very high chat engagement and rapid turnover, casual multitasking viewership.',
  },
  tech_hardware: {
    category: 'tech_hardware',
    label: 'Tech / Hardware / PC Building / Software',
    baseCpmTier1: { min: 40, target: 55, max: 75 },
    typicalEngagementRate: 0.11,
    typicalTurnoverMultiplier: 1.4,
    description: 'High purchase intent, affluent demographic, high conversion on gear and electronics.',
  },
  mobile_gaming: {
    category: 'mobile_gaming',
    label: 'Mobile Gaming (Genshin, Brawl Stars, Pokémon)',
    baseCpmTier1: { min: 14, target: 19, max: 25 },
    typicalEngagementRate: 0.075,
    typicalTurnoverMultiplier: 2.2,
    description: 'Broader younger audience, quick turnover, high download volume conversion.',
  },
  esports_pro: {
    category: 'esports_pro',
    label: 'Esports Pro / Tier 1 Competitor',
    baseCpmTier1: { min: 24, target: 32, max: 45 },
    typicalEngagementRate: 0.05,
    typicalTurnoverMultiplier: 1.6,
    description: 'Prestige endorsement value, high peak viewers, lower chat interaction with commercial links.',
  },
  lifestyle_irl: {
    category: 'lifestyle_irl',
    label: 'Lifestyle / Fitness / Creative / Cooking',
    baseCpmTier1: { min: 18, target: 25, max: 35 },
    typicalEngagementRate: 0.088,
    typicalTurnoverMultiplier: 1.8,
    description: 'Visually rich, strong product placement visibility for consumer goods.',
  },
  finance_crypto: {
    category: 'finance_crypto',
    label: 'Finance / Trading / Web3 / Business',
    baseCpmTier1: { min: 50, target: 70, max: 95 },
    typicalEngagementRate: 0.12,
    typicalTurnoverMultiplier: 1.5,
    description: 'High customer lifetime value audience with strict compliance requirements.',
  },
};

export const GEO_TIER_MULTIPLIERS: Record<GeoTier, { label: string; multiplier: number; description: string }> = {
  tier_1: {
    label: 'Tier 1 (US, UK, CA, AU, DACH)',
    multiplier: 1.0,
    description: 'Highest purchasing power, premium media CPM rates ($20–$40+).',
  },
  tier_2: {
    label: 'Tier 2 (Western/Southern EU, JP, KR, Nordics)',
    multiplier: 0.75,
    description: 'Strong purchasing power, moderate media CPM rates ($14–$28).',
  },
  tier_3: {
    label: 'Tier 3 / Emerging (LATAM, SEA, Eastern EU, MENA)',
    multiplier: 0.42,
    description: 'High volume, lower media CPM rates ($6–$14), great for download counts.',
  },
};

export const PLATFORM_CONFIG: Record<Platform, { label: string; defaultTurnoverRate: number; cpmModifier: number; icon: string }> = {
  twitch: {
    label: 'Twitch',
    defaultTurnoverRate: 1.8,
    cpmModifier: 1.0,
    icon: 'twitch',
  },
  youtube: {
    label: 'YouTube Live',
    defaultTurnoverRate: 1.6,
    cpmModifier: 1.05, // Slightly higher residual VOD value
    icon: 'youtube',
  },
  kick: {
    label: 'Kick',
    defaultTurnoverRate: 1.9,
    cpmModifier: 0.88, // Typically discounted vs Twitch
    icon: 'zap',
  },
  tiktok: {
    label: 'TikTok Live',
    defaultTurnoverRate: 3.5, // Extreme turnover
    cpmModifier: 0.7,
    icon: 'video',
  },
};

export const DEFAULT_DELIVERABLES: DeliverableItem[] = [
  {
    id: 'stream_segment',
    name: 'Dedicated 2h Stream Integration',
    category: 'stream',
    included: true,
    baseEstimatedValue: 0, // Handled by base rate
    description: 'Primary on-stream gameplay or live product usage during broadcast.',
  },
  {
    id: 'overlay_logo',
    name: 'On-Screen Static Logo / Overlay Banner',
    category: 'stream',
    included: true,
    baseEstimatedValue: 150,
    description: 'Persistent branding graphic in top/bottom corner of stream canvas.',
  },
  {
    id: 'bot_commands',
    name: 'Chat Bot Commands & Timed Pinned Link (!sponsor)',
    category: 'chat',
    included: true,
    baseEstimatedValue: 200,
    description: 'Automated pinned messages and click tracking links fired every 15-20 min.',
  },
  {
    id: 'stream_title',
    name: '#Ad / #Sponsored in Stream Title',
    category: 'stream',
    included: true,
    baseEstimatedValue: 100,
    description: 'Compliance disclosure in broadcast title visible on directory browser.',
  },
  {
    id: 'social_x_post',
    name: 'X (Twitter) Announcement Post with Link',
    category: 'social',
    included: false,
    baseEstimatedValue: 350,
    description: 'Promotional tweet with tagging and trackable URL posted before stream.',
  },
  {
    id: 'discord_announcement',
    name: 'Discord Server Announcement (@everyone / @here)',
    category: 'social',
    included: false,
    baseEstimatedValue: 250,
    description: 'Direct push notification to streamer community Discord announcements.',
  },
  {
    id: 'vod_archive_30d',
    name: '30-Day Permanent VOD Rights',
    category: 'rights',
    included: true,
    baseEstimatedValue: 200,
    description: 'Stream recording remains published in channel past broadcasts.',
  },
  {
    id: 'commercial_usage_rights',
    name: 'Paid Ad Spark / Whitelist Rights (30 Days)',
    category: 'rights',
    included: false,
    baseEstimatedValue: 600,
    description: 'Advertiser allowed to run paid media clips through creator channel handle.',
  },
];

export const PRESET_STREAMERS: {
  label: string;
  badge: string;
  profile: { name: string; handle: string; platform: Platform; category: StreamCategory; geoTier: GeoTier };
  stats: {
    avgConcurrentViewers: number;
    peakViewers: number;
    streamHoursPerActivation: number;
    numberOfStreams: number;
    averageSessionDurationMinutes: number;
    chatActivityRatePercent: number;
    vodViewershipMultiplierPercent: number;
  };
  commercials: {
    proposedFee: number;
    targetMaxCpm: number;
    deliverableIds: string[];
    exclusivityDays: number;
  };
}[] = [
  {
    label: 'Alex "Vortex" Vance (Mid-Tier Valorant Pro)',
    badge: 'FPS • Twitch',
    profile: {
      name: 'VortexLive',
      handle: 'twitch.tv/vortex_fps',
      platform: 'twitch',
      category: 'fps_shooter',
      geoTier: 'tier_1',
    },
    stats: {
      avgConcurrentViewers: 2450,
      peakViewers: 4100,
      streamHoursPerActivation: 3,
      numberOfStreams: 2,
      averageSessionDurationMinutes: 32,
      chatActivityRatePercent: 7.2,
      vodViewershipMultiplierPercent: 22,
    },
    commercials: {
      proposedFee: 2800,
      targetMaxCpm: 25,
      deliverableIds: ['stream_segment', 'overlay_logo', 'bot_commands', 'stream_title', 'vod_archive_30d'],
      exclusivityDays: 0,
    },
  },
  {
    label: 'Kira "Nyx" Tanaka (Variety Gaming Influencer)',
    badge: 'Variety • YouTube',
    profile: {
      name: 'NyxPlays',
      handle: 'youtube.com/@nyxplays',
      platform: 'youtube',
      category: 'variety_gaming',
      geoTier: 'tier_1',
    },
    stats: {
      avgConcurrentViewers: 4800,
      peakViewers: 8200,
      streamHoursPerActivation: 3.5,
      numberOfStreams: 1,
      averageSessionDurationMinutes: 28,
      chatActivityRatePercent: 9.5,
      vodViewershipMultiplierPercent: 40,
    },
    commercials: {
      proposedFee: 3200,
      targetMaxCpm: 28,
      deliverableIds: ['stream_segment', 'overlay_logo', 'bot_commands', 'stream_title', 'social_x_post', 'vod_archive_30d'],
      exclusivityDays: 7,
    },
  },
  {
    label: 'Overpriced Star Tier Creator (Overbudget Case)',
    badge: 'Just Chatting • High Ask',
    profile: {
      name: 'ChadStreamz',
      handle: 'twitch.tv/chadstreamz',
      platform: 'twitch',
      category: 'just_chatting',
      geoTier: 'tier_1',
    },
    stats: {
      avgConcurrentViewers: 3200,
      peakViewers: 5500,
      streamHoursPerActivation: 2,
      numberOfStreams: 1,
      averageSessionDurationMinutes: 25,
      chatActivityRatePercent: 8.0,
      vodViewershipMultiplierPercent: 15,
    },
    commercials: {
      proposedFee: 6500, // Very high ask
      targetMaxCpm: 22,
      deliverableIds: ['stream_segment', 'stream_title'],
      exclusivityDays: 0,
    },
  },
  {
    label: 'Hardware Lab (Tech / PC Specialist)',
    badge: 'Tech • High Value',
    profile: {
      name: 'SiliconForge',
      handle: 'youtube.com/@siliconforge',
      platform: 'youtube',
      category: 'tech_hardware',
      geoTier: 'tier_1',
    },
    stats: {
      avgConcurrentViewers: 1850,
      peakViewers: 3100,
      streamHoursPerActivation: 2.5,
      numberOfStreams: 2,
      averageSessionDurationMinutes: 38,
      chatActivityRatePercent: 12.5,
      vodViewershipMultiplierPercent: 55,
    },
    commercials: {
      proposedFee: 3500,
      targetMaxCpm: 55,
      deliverableIds: ['stream_segment', 'overlay_logo', 'bot_commands', 'stream_title', 'discord_announcement', 'vod_archive_30d'],
      exclusivityDays: 14,
    },
  },
  {
    label: 'SambaGaming (Tier 3 Emerging Market MOBA)',
    badge: 'LATAM • High Volume',
    profile: {
      name: 'LucasSamba',
      handle: 'twitch.tv/lucassamba',
      platform: 'twitch',
      category: 'moba_strategy',
      geoTier: 'tier_3',
    },
    stats: {
      avgConcurrentViewers: 6200,
      peakViewers: 11000,
      streamHoursPerActivation: 4,
      numberOfStreams: 2,
      averageSessionDurationMinutes: 35,
      chatActivityRatePercent: 7.0,
      vodViewershipMultiplierPercent: 18,
    },
    commercials: {
      proposedFee: 1600,
      targetMaxCpm: 12,
      deliverableIds: ['stream_segment', 'overlay_logo', 'bot_commands', 'stream_title', 'vod_archive_30d'],
      exclusivityDays: 0,
    },
  },
];
