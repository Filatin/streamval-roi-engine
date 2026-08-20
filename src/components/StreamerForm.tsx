import React from 'react';
import { 
  CampaignCommercials, 
  DeliverableItem, 
  GeoTier, 
  PerformanceStats, 
  Platform, 
  StreamCategory, 
  StreamerProfile 
} from '../types/streamer';
import { 
  CATEGORY_BENCHMARKS, 
  DEFAULT_DELIVERABLES, 
  GEO_TIER_MULTIPLIERS, 
  PLATFORM_CONFIG, 
  PRESET_STREAMERS 
} from '../data/benchmarks';
import { 
  Zap, 
  Sliders, 
  Layers, 
  Sparkles, 
  Tv, 
  ShieldCheck, 
  Plus, 
  DollarSign, 
  Users, 
  Clock, 
  CheckSquare, 
  Square,
  Radio,
  Flame,
  Activity,
  MessageSquare
} from 'lucide-react';

interface StreamerFormProps {
  profile: StreamerProfile;
  stats: PerformanceStats;
  commercials: CampaignCommercials;
  onProfileChange: (updates: Partial<StreamerProfile>) => void;
  onStatsChange: (updates: Partial<PerformanceStats>) => void;
  onCommercialsChange: (updates: Partial<CampaignCommercials>) => void;
  onLoadPreset: (presetIndex: number) => void;
}

export const StreamerForm: React.FC<StreamerFormProps> = ({
  profile,
  stats,
  commercials,
  onProfileChange,
  onStatsChange,
  onCommercialsChange,
  onLoadPreset,
}) => {
  const handleToggleDeliverable = (id: string) => {
    const updated = commercials.deliverables.map((item) => {
      if (item.id === id) {
        return { ...item, included: !item.included };
      }
      return item;
    });
    onCommercialsChange({ deliverables: updated });
  };

  const currentCategoryBenchmark = CATEGORY_BENCHMARKS[profile.category] || CATEGORY_BENCHMARKS.fps_shooter;

  return (
    <div className="space-y-5">
      
      {/* Preset Quick-Loader Stream Deck Cards */}
      <div className="bg-[#140e28] border border-[#312154] rounded-sm p-4 space-y-2.5 cyber-panel">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-bold text-[#00FFF0] uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#00FFF0]" />
            QUICK SCENARIO STREAM-DECK PRESETS
          </span>
          <span className="text-[10px] font-mono text-[#8d7ea8]">1-Click Archetype Load</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {PRESET_STREAMERS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onLoadPreset(idx)}
              className="text-left p-2.5 rounded-xs bg-[#0c0817] hover:bg-[#22153e] border border-[#2a1b47] hover:border-[#00FFF0] transition-all text-xs group relative overflow-hidden"
            >
              <div className="font-mono font-bold text-white group-hover:text-[#00FFF0] truncate">
                {preset.profile.name}
              </div>
              <div className="text-[10px] text-[#E01EBD] truncate mt-0.5 font-mono">
                {preset.badge}
              </div>
              <div className="text-[10px] font-mono text-[#8d7ea8] mt-1">
                ${preset.commercials.proposedFee.toLocaleString()} • {preset.stats.avgConcurrentViewers.toLocaleString()} ACV
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 1. Streamer Profile & Classification */}
      <div className="bg-[#140e28] border border-[#312154] rounded-sm p-4.5 space-y-4 cyber-panel">
        <div className="flex items-center justify-between border-b border-[#2a1b47] pb-2.5">
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Tv className="w-3.5 h-3.5 text-[#00FFF0]" />
            01. STREAM CHANNEL PROFILE & METADATA
          </h3>
          <span className="text-[10px] font-mono text-[#00FFF0] bg-[#22153e] px-2 py-0.5 rounded-xs border border-[#00FFF0]/30">
            CHANNEL SPECS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider mb-1">
              Streamer / Creator Name
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => onProfileChange({ name: e.target.value })}
              placeholder="e.g. Shroud, Tarik, Valkyrae"
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-sm text-white focus:outline-none transition-colors font-mono"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider mb-1">
              Channel Handle / Broadcast URL
            </label>
            <input
              type="text"
              value={profile.handle}
              onChange={(e) => onProfileChange({ handle: e.target.value })}
              placeholder="e.g. twitch.tv/creator"
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-sm text-white focus:outline-none transition-colors font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* Platform Selector */}
          <div>
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider mb-1">
              Primary Platform
            </label>
            <select
              value={profile.platform}
              onChange={(e) => onProfileChange({ platform: e.target.value as Platform })}
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-xs text-white focus:outline-none transition-colors font-mono uppercase"
            >
              <option value="twitch">Twitch (Live Core Audience)</option>
              <option value="youtube">YouTube Live (High VOD Retention)</option>
              <option value="kick">Kick (Hyper Active Chat)</option>
              <option value="tiktok">TikTok Live (Rapid Viewer Turnover)</option>
            </select>
          </div>

          {/* Category Selector */}
          <div>
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider mb-1">
              Stream Category / Vertical
            </label>
            <select
              value={profile.category}
              onChange={(e) => onProfileChange({ category: e.target.value as StreamCategory })}
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-xs text-white focus:outline-none transition-colors font-mono"
            >
              {Object.entries(CATEGORY_BENCHMARKS).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>

          {/* Geo Tier */}
          <div>
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider mb-1">
              Audience Geo Tier
            </label>
            <select
              value={profile.geoTier}
              onChange={(e) => onProfileChange({ geoTier: e.target.value as GeoTier })}
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-xs text-white focus:outline-none transition-colors font-mono"
            >
              {Object.entries(GEO_TIER_MULTIPLIERS).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Benchmark Callout */}
        <div className="bg-[#0c0817] p-2.5 rounded-xs border border-[#2a1b47] text-xs font-mono text-[#a59ac0] flex items-center justify-between">
          <span className="truncate">{currentCategoryBenchmark.description}</span>
          <span className="font-mono text-[#00FFF0] font-bold shrink-0 ml-2">
            Base Target: ${currentCategoryBenchmark.baseCpmTier1.target} CPM
          </span>
        </div>
      </div>

      {/* 2. Performance Stats & Metrics */}
      <div className="bg-[#140e28] border border-[#312154] rounded-sm p-4.5 space-y-4 cyber-panel">
        <div className="flex items-center justify-between border-b border-[#2a1b47] pb-2.5">
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-[#00FFF0]" />
            02. LIVE BROADCAST AUDIENCE & REACH METRICS
          </h3>
          <span className="text-[10px] font-mono text-[#E01EBD] bg-[#280f2e] px-2 py-0.5 rounded-xs border border-[#E01EBD]/40">
            AUDIENCE STATS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
          
          {/* Average CCV */}
          <div className="space-y-1">
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider">
              Avg Concurrent Viewers (ACV)
            </label>
            <input
              type="number"
              min="10"
              step="50"
              value={stats.avgConcurrentViewers || ''}
              onChange={(e) => {
                const val = Number(e.target.value);
                onStatsChange({ 
                  avgConcurrentViewers: val,
                  peakViewers: Math.max(val, stats.peakViewers || Math.round(val * 1.6))
                });
              }}
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-sm text-white font-mono font-bold focus:outline-none"
            />
            <span className="text-[10px] font-mono text-[#8d7ea8] block">Live average baseline</span>
          </div>

          {/* Peak Viewers */}
          <div className="space-y-1">
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider">
              Peak Viewers (PVC)
            </label>
            <input
              type="number"
              min="10"
              step="50"
              value={stats.peakViewers || ''}
              onChange={(e) => onStatsChange({ peakViewers: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-sm text-white font-mono font-bold focus:outline-none"
            />
            <span className="text-[10px] font-mono text-[#8d7ea8] block">Max spike during stream</span>
          </div>

          {/* Stream Hours per Activation */}
          <div className="space-y-1">
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider">
              Hours Per Stream
            </label>
            <input
              type="number"
              min="0.5"
              max="12"
              step="0.5"
              value={stats.streamHoursPerActivation || ''}
              onChange={(e) => onStatsChange({ streamHoursPerActivation: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-sm text-white font-mono font-bold focus:outline-none"
            />
            <span className="text-[10px] font-mono text-[#8d7ea8] block">Broadcast air-time</span>
          </div>

          {/* Number of Streams */}
          <div className="space-y-1">
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider">
              Number of Streams
            </label>
            <input
              type="number"
              min="1"
              max="20"
              step="1"
              value={stats.numberOfStreams || ''}
              onChange={(e) => onStatsChange({ numberOfStreams: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-sm text-white font-mono font-bold focus:outline-none"
            />
            <span className="text-[10px] font-mono text-[#8d7ea8] block">Activations count</span>
          </div>

        </div>

        {/* Audience Retention & Turnover Levers with Gamer Health Bar Blocks */}
        <div className="pt-3 border-t border-[#2a1b47] space-y-3">
          <div className="text-xs font-mono font-bold text-[#00FFF0] flex items-center gap-1.5 uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5 text-[#00FFF0]" />
            Audience Turnover & Engagement Levers
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            {/* 1. Avg Session Duration */}
            <div className="space-y-2 bg-[#0c0817] p-3 rounded-xs border border-[#312154]">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#a59ac0]">Avg Viewer Stay</span>
                <span className="text-[#00FFF0] font-bold">{stats.averageSessionDurationMinutes} min</span>
              </div>
              <input
                type="range"
                min="15"
                max="60"
                step="1"
                value={stats.averageSessionDurationMinutes}
                onChange={(e) => onStatsChange({ averageSessionDurationMinutes: Number(e.target.value) })}
                className="w-full h-2 bg-[#1b1233] rounded-xs cursor-pointer"
              />
              {/* Gamer health bar mini blocks */}
              <div className="flex gap-0.5 pt-0.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-[1px] ${
                      i < Math.round((stats.averageSessionDurationMinutes / 60) * 10)
                        ? 'bg-[#00FFF0]'
                        : 'bg-[#1e1338]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-[#8d7ea8] block">Turnover speed coefficient</span>
            </div>

            {/* 2. Chat & Link Engagement Rate */}
            <div className="space-y-2 bg-[#0c0817] p-3 rounded-xs border border-[#312154]">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#a59ac0]">Chat / Click Rate</span>
                <span className="text-[#E01EBD] font-bold">{stats.chatActivityRatePercent}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="20"
                step="0.5"
                value={stats.chatActivityRatePercent}
                onChange={(e) => onStatsChange({ chatActivityRatePercent: Number(e.target.value) })}
                className="w-full h-2 bg-[#1b1233] rounded-xs cursor-pointer"
              />
              {/* Gamer health bar mini blocks */}
              <div className="flex gap-0.5 pt-0.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-[1px] ${
                      i < Math.round((stats.chatActivityRatePercent / 20) * 10)
                        ? 'bg-[#E01EBD]'
                        : 'bg-[#1e1338]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-[#8d7ea8] block">Active participators velocity</span>
            </div>

            {/* 3. Residual VOD Multiplier */}
            <div className="space-y-2 bg-[#0c0817] p-3 rounded-xs border border-[#312154]">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#a59ac0]">Residual VOD Multiplier</span>
                <span className="text-[#FFB800] font-bold">+{stats.vodViewershipMultiplierPercent}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="80"
                step="5"
                value={stats.vodViewershipMultiplierPercent}
                onChange={(e) => onStatsChange({ vodViewershipMultiplierPercent: Number(e.target.value) })}
                className="w-full h-2 bg-[#1b1233] rounded-xs cursor-pointer"
              />
              {/* Gamer health bar mini blocks */}
              <div className="flex gap-0.5 pt-0.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-[1px] ${
                      i < Math.round((stats.vodViewershipMultiplierPercent / 80) * 10)
                        ? 'bg-[#FFB800]'
                        : 'bg-[#1e1338]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-[#8d7ea8] block">Post-broadcast archive views</span>
            </div>

          </div>
        </div>
      </div>

      {/* 3. Campaign Commercials & Deliverables */}
      <div className="bg-[#140e28] border border-[#312154] rounded-sm p-4.5 space-y-4 cyber-panel">
        <div className="flex items-center justify-between border-b border-[#2a1b47] pb-2.5">
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <DollarSign className="w-3.5 h-3.5 text-[#00FFF0]" />
            03. COMMERCIAL PACKAGE & DELIVERABLE ASSETS
          </h3>
          <span className="text-[10px] font-mono text-[#00FFF0] bg-[#22153e] px-2 py-0.5 rounded-xs border border-[#00FFF0]/30">
            FINANCIAL TERMS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* Proposed Fee */}
          <div className="space-y-1">
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider">
              Proposed Creator Fee ($ USD)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-[#00FFF0] text-sm font-mono font-bold">$</span>
              <input
                type="number"
                min="0"
                step="100"
                value={commercials.proposedFee || ''}
                onChange={(e) => onCommercialsChange({ proposedFee: Number(e.target.value) })}
                className="w-full pl-7 pr-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-sm text-white font-mono font-black focus:outline-none"
              />
            </div>
            <span className="text-[10px] font-mono text-[#8d7ea8] block">Creator ask / quote</span>
          </div>

          {/* Target Max CPM */}
          <div className="space-y-1">
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider">
              Target Max CPM Ceiling ($ USD)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-[#E01EBD] text-sm font-mono font-bold">$</span>
              <input
                type="number"
                min="5"
                max="150"
                step="1"
                value={commercials.targetMaxCpm || ''}
                onChange={(e) => onCommercialsChange({ targetMaxCpm: Number(e.target.value) })}
                className="w-full pl-7 pr-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#E01EBD] rounded-xs text-sm text-white font-mono font-black focus:outline-none"
              />
            </div>
            <span className="text-[10px] font-mono text-[#8d7ea8] block">Efficiency tolerance ceiling</span>
          </div>

          {/* Exclusivity */}
          <div className="space-y-1">
            <label className="block text-[11px] font-mono text-[#a59ac0] uppercase tracking-wider">
              Competitor Exclusivity
            </label>
            <select
              value={commercials.exclusivityDays}
              onChange={(e) => onCommercialsChange({ exclusivityDays: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-[#0c0817] border border-[#312154] focus:border-[#00FFF0] rounded-xs text-xs text-white font-mono focus:outline-none uppercase"
            >
              <option value="0">None (Standard non-exclusive)</option>
              <option value="7">7 Days (+15% FMV valuation)</option>
              <option value="14">14 Days (+20% FMV valuation)</option>
              <option value="30">30 Days Lockdown (+25% FMV)</option>
            </select>
            <span className="text-[10px] font-mono text-[#8d7ea8] block">Sponsor category lockdown</span>
          </div>
        </div>

        {/* Deliverables Checklist */}
        <div className="pt-3 border-t border-[#2a1b47] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Included Activation Deliverables & Media Rights
            </span>
            <span className="text-[10px] font-mono text-[#00FFF0]">
              Toggle assets to calibrate Fair Market Target
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(commercials.deliverables || DEFAULT_DELIVERABLES).map((deliverable) => (
              <button
                key={deliverable.id}
                type="button"
                onClick={() => handleToggleDeliverable(deliverable.id)}
                className={`flex items-start gap-2.5 p-2.5 rounded-xs border text-left transition-all text-xs font-mono ${
                  deliverable.included
                    ? 'bg-[#181033] border-[#00FFF0]/60 text-white shadow-[0_0_8px_rgba(0,255,240,0.15)]'
                    : 'bg-[#0c0817] border-[#2a1b47] text-[#6c5d8a] hover:text-[#a59ac0] hover:border-[#3d2a63]'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {deliverable.included ? (
                    <CheckSquare className="w-4 h-4 text-[#00FFF0]" />
                  ) : (
                    <Square className="w-4 h-4 text-[#4a3a68]" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className={`font-bold truncate ${deliverable.included ? 'text-white' : 'text-[#8d7ea8]'}`}>
                      {deliverable.name}
                    </span>
                    {deliverable.baseEstimatedValue > 0 && (
                      <span className="text-[10px] font-mono text-[#00FFF0] shrink-0 font-bold">
                        +${deliverable.baseEstimatedValue}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-[#8d7ea8] font-sans truncate mt-0.5">
                    {deliverable.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
