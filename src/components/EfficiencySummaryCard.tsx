import React, { useState } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Eye, 
  Clock, 
  DollarSign, 
  Target, 
  Sparkles, 
  Copy, 
  Check, 
  FileText,
  ShieldAlert,
  ArrowRight,
  BookmarkPlus,
  Trophy,
  Activity,
  Radio,
  Zap,
  MessageSquare,
  Flame
} from 'lucide-react';
import { StreamerEvaluation } from '../types/streamer';

interface EfficiencySummaryCardProps {
  evaluation: StreamerEvaluation;
  onOpenPitchCard: () => void;
  onOpenAiAdvisor: () => void;
  onOpenCounterOfferTool: () => void;
  onAddToRoster?: () => void;
  isSavedInRoster?: boolean;
  onAddToComparison?: () => void;
  isInComparison?: boolean;
  comparisonCount?: number;
  onViewComparison?: () => void;
}

export const EfficiencySummaryCard: React.FC<EfficiencySummaryCardProps> = ({
  evaluation,
  onOpenPitchCard,
  onOpenAiAdvisor,
  onOpenCounterOfferTool,
  onAddToRoster,
  isSavedInRoster = false,
  onAddToComparison,
  isInComparison = false,
  comparisonCount = 0,
  onViewComparison,
}) => {
  const [copied, setCopied] = useState(false);
  const { profile, stats, commercials, metrics } = evaluation;

  const handleCopySummary = () => {
    const summaryText = `[STREAMVAL AUDIT HUD]
Creator: ${profile.name} (${profile.handle} • ${profile.platform.toUpperCase()})
Category: ${profile.category.replace('_', ' ').toUpperCase()} | Geo: ${profile.geoTier.toUpperCase()}
Fee: $${commercials.proposedFee.toLocaleString()} | Target Max CPM: $${commercials.targetMaxCpm}

MEDIA & EFFICIENCY METRICS:
• Projected Unique Reach: ${metrics.projectedUniqueReach.toLocaleString()} viewers
• Total Gross Impressions: ${metrics.totalGrossImpressions.toLocaleString()} (Live: ${metrics.liveGrossImpressions.toLocaleString()} + VOD: ${metrics.vodGrossImpressions.toLocaleString()})
• Expected CPM: $${metrics.expectedCpm.toFixed(2)} (Category Benchmark: $${metrics.benchmarkCategoryCpm.toFixed(2)})
• Cost Per Engaged Chatter: $${metrics.costPerEngagedViewer.toFixed(2)} (${metrics.estimatedEngagedViewers.toLocaleString()} active chatters)
• Cost Per Unique Viewer: $${metrics.costPerUniqueViewer.toFixed(2)}
• Total Attention: ${metrics.viewerHours.toLocaleString()} hrs watched

ROI VERDICT: ${metrics.verdict} (${metrics.efficiencyScore}/100 SCORE)
${metrics.verdictReason}
Fair Market Target: $${metrics.fairMarketValueTarget.toLocaleString()} (Range: $${metrics.fairMarketValueMin.toLocaleString()} - $${metrics.fairMarketValueMax.toLocaleString()})
Recommended Counter-Offer: $${metrics.recommendedCounterOffer.toLocaleString()}`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Verdict Visual Styling with Creator High-Contrast Neon Vibe
  const verdictConfig = {
    GREEN: {
      headerBg: 'bg-[#181033] border-[#00FFF0]/40 text-[#00FFF0]',
      badgeBg: 'bg-[#00FFF0] text-[#0c0817] font-black',
      icon: CheckCircle2,
      label: 'HIGH ROI • STRONG BUY',
      accentColor: 'text-[#00FFF0]',
      blockFilled: 'bg-[#00FFF0] shadow-[0_0_6px_#00FFF0]',
      description: 'Under target CPM ceiling & within optimal market efficiency.',
    },
    YELLOW: {
      headerBg: 'bg-[#221833] border-[#FFB800]/40 text-[#FFB800]',
      badgeBg: 'bg-[#FFB800] text-[#0c0817] font-black',
      icon: AlertTriangle,
      label: 'FAIR MARKET • NEGOTIABLE',
      accentColor: 'text-[#FFB800]',
      blockFilled: 'bg-[#FFB800] shadow-[0_0_6px_#FFB800]',
      description: 'Close to baseline. Negotiate fee or expand broadcast deliverables.',
    },
    RED: {
      headerBg: 'bg-[#280f2e] border-[#E01EBD]/40 text-[#E01EBD]',
      badgeBg: 'bg-[#E01EBD] text-white font-black',
      icon: XCircle,
      label: 'OVERPRICED • HIGH RISK',
      accentColor: 'text-[#E01EBD]',
      blockFilled: 'bg-[#E01EBD] shadow-[0_0_6px_#E01EBD]',
      description: 'Significantly exceeds benchmark CPM limit. Counter-offer required.',
    },
  }[metrics.verdict];

  const VerdictIcon = verdictConfig.icon;

  // Gamer Health Bar Block Calculations (20 segmented discrete solid blocks)
  const totalBlocks = 20;
  // Score 0 to 100 -> mapped to 20 blocks
  const filledScoreBlocks = Math.round((metrics.efficiencyScore / 100) * totalBlocks);

  // CPM Scale Gamer Health Bar (Max $60 CPM scale, 20 blocks)
  const maxCpmScale = 60;
  const currentCpmClamped = Math.min(maxCpmScale, Math.max(0, metrics.expectedCpm));
  const cpmBlocksFilled = Math.max(1, Math.round((currentCpmClamped / maxCpmScale) * totalBlocks));
  const targetCpmBlockIndex = Math.round((Math.min(maxCpmScale, commercials.targetMaxCpm) / maxCpmScale) * totalBlocks);

  return (
    <div className="bg-[#140e28] border border-[#312154] rounded-sm shadow-2xl overflow-hidden flex flex-col relative cyber-panel">
      
      {/* Stream Overlay HUD Header */}
      <div className="bg-[#0f0920] px-4 sm:px-6 py-2 border-b border-[#2a1b47] flex items-center justify-between text-[11px] font-mono text-[#8d7ea8]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#E01EBD] live-dot shadow-[0_0_6px_#E01EBD]" />
          <span className="font-bold text-[#e2d9f3] uppercase tracking-wider">CREATOR EVALUATION HUD</span>
          <span className="text-[#4a3a68]">/</span>
          <span className="text-[#00FFF0]">{profile.platform.toUpperCase()} AUDIT</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[#a59ac0] bg-[#1a1236] px-2 py-0.5 rounded-xs border border-[#35255c] text-[10px]">
            REF: {profile.id?.slice(0, 8) || 'TALENT'}
          </span>
          <span className="text-[#00FFF0] font-bold">LIVE TELEMETRY</span>
        </div>
      </div>

      {/* Header & Verdict Status Banner */}
      <div className={`p-5 sm:p-6 border-b transition-colors ${verdictConfig.headerBg}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Creator Details */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#241744] text-[#00FFF0] border border-[#00FFF0]/40">
                {profile.platform}
              </span>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-xs bg-[#1f153a] text-[#e2d9f3] border border-[#372661]">
                {profile.category.replace('_', ' ')}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-[#1a1133] text-[#a59ac0] border border-[#2e1f4f]">
                {profile.geoTier === 'tier_1' ? 'Tier 1 (US/UK/CA)' : profile.geoTier === 'tier_2' ? 'Tier 2 (EU/JP)' : 'Tier 3 (LATAM/SEA)'}
              </span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2 font-mono">
              {profile.name || 'Unnamed Streamer'}
              <span className="text-sm font-normal text-[#8d7ea8]">({profile.handle || '@handle'})</span>
            </h2>
          </div>

          {/* Traffic Light Verdict Badge & Gamer Score Bar */}
          <div className="flex flex-col sm:items-end gap-2">
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xs text-xs font-mono uppercase tracking-wider ${verdictConfig.badgeBg} shadow-sm`}>
                <VerdictIcon className="w-3.5 h-3.5" />
                <span>{verdictConfig.label}</span>
              </span>

              <div className="text-xl font-black text-white font-mono bg-[#0c0817] px-3 py-1 rounded-xs border border-[#372661] flex items-baseline gap-1">
                <span className={verdictConfig.accentColor}>{metrics.efficiencyScore}</span>
                <span className="text-xs font-normal text-[#6c5d8a]">/100</span>
              </div>
            </div>

            {/* Gamer Health Bar for Efficiency Score (Discrete Blocks) */}
            <div className="space-y-1 w-full sm:w-56">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#a59ac0]">
                <span>EFFICIENCY HEALTH</span>
                <span className={`font-bold ${verdictConfig.accentColor}`}>{metrics.efficiencyScore}%</span>
              </div>
              <div className="flex gap-1 bg-[#0c0817] p-1 rounded-xs border border-[#312154]">
                {Array.from({ length: totalBlocks }).map((_, i) => {
                  const isFilled = i < filledScoreBlocks;
                  let blockColor = 'bg-[#22173d]';
                  if (isFilled) {
                    if (metrics.efficiencyScore >= 70) blockColor = 'bg-[#00FFF0] shadow-[0_0_4px_#00FFF0]';
                    else if (metrics.efficiencyScore >= 45) blockColor = 'bg-[#FFB800] shadow-[0_0_4px_#FFB800]';
                    else blockColor = 'bg-[#E01EBD] shadow-[0_0_4px_#E01EBD]';
                  }
                  return (
                    <div
                      key={i}
                      className={`h-2.5 flex-1 rounded-[1px] transition-all health-bar-block ${blockColor}`}
                      title={`Segment ${i + 1}/${totalBlocks}`}
                    />
                  );
                })}
              </div>
            </div>

          </div>

        </div>

        {/* Verdict Explanation Text */}
        <div className="mt-3 pt-2.5 border-t border-[#312154]/60 text-xs font-mono text-[#c5badb] flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-[#00FFF0] shrink-0" />
          <span>{metrics.verdictReason}</span>
        </div>
      </div>

      {/* Main Card Content */}
      <div className="p-5 sm:p-6 space-y-6 flex-1 bg-[#140e28]">

        {/* CPM vs Target Gamer Health Bar Spectrum */}
        <div className="bg-[#0f0920] border border-[#312154] rounded-sm p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2">
              <Target className="w-3.5 h-3.5 text-[#00FFF0]" />
              <span className="text-white font-bold uppercase tracking-wider">CPM Media Valuation Bar</span>
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="text-[#00FFF0] flex items-center gap-1 font-bold">
                <span className="w-2 h-2 bg-[#00FFF0] rounded-[1px]"></span> &lt;$20 Top Tier
              </span>
              <span className="text-[#FFB800] flex items-center gap-1 font-bold">
                <span className="w-2 h-2 bg-[#FFB800] rounded-[1px]"></span> $20–$35 Fair
              </span>
              <span className="text-[#E01EBD] flex items-center gap-1 font-bold">
                <span className="w-2 h-2 bg-[#E01EBD] rounded-[1px]"></span> $35+ High
              </span>
            </div>
          </div>

          {/* Gamer Health Bar: Discrete Solid Blocks */}
          <div className="space-y-1.5">
            <div className="flex gap-1 bg-[#0c0817] p-1.5 rounded-xs border border-[#2a1b47]">
              {Array.from({ length: totalBlocks }).map((_, i) => {
                const isFilled = i < cpmBlocksFilled;
                const isTargetCell = i === targetCpmBlockIndex;
                let cellStyle = 'bg-[#1b1233]';

                if (isFilled) {
                  if (i < 7) {
                    cellStyle = 'bg-[#00FFF0] shadow-[0_0_4px_#00FFF0]';
                  } else if (i < 13) {
                    cellStyle = 'bg-[#FFB800] shadow-[0_0_4px_#FFB800]';
                  } else {
                    cellStyle = 'bg-[#E01EBD] shadow-[0_0_4px_#E01EBD]';
                  }
                }

                return (
                  <div
                    key={i}
                    className={`h-4 flex-1 rounded-[1px] relative health-bar-block transition-all ${cellStyle}`}
                    title={`$${Math.round((i / totalBlocks) * maxCpmScale)} CPM`}
                  >
                    {isTargetCell && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-[#00FFF0] font-bold">
                        ▼
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center text-[10px] text-[#8d7ea8] font-mono pt-1">
              <span className="text-[#00FFF0]">$0 (High Efficiency)</span>
              <span className="text-[#00FFF0] font-bold bg-[#1a1236] px-1.5 py-0.5 rounded-xs border border-[#35255c]">
                Target Ceiling: ${commercials.targetMaxCpm} CPM
              </span>
              <span className="text-white font-black bg-[#241442] px-2 py-0.5 rounded-xs border border-[#00FFF0]/50 text-[#00FFF0]">
                Actual: ${metrics.expectedCpm.toFixed(2)} CPM
              </span>
              <span className="text-[#E01EBD]">${maxCpmScale}+ CPM</span>
            </div>
          </div>
        </div>

        {/* 6 Key Standardized Valuation Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          
          {/* 1. Expected CPM */}
          <div className="bg-[#0f0920] border border-[#312154] hover:border-[#00FFF0]/50 p-3.5 rounded-xs space-y-1.5 transition-all">
            <div className="flex items-center justify-between text-[#a59ac0] text-[11px] font-mono">
              <span className="font-bold uppercase tracking-wider">Expected CPM</span>
              <DollarSign className="w-3.5 h-3.5 text-[#00FFF0]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                ${metrics.expectedCpm.toFixed(2)}
              </span>
              <span className="text-[10px] font-mono text-[#8d7ea8]">/ 1k imp</span>
            </div>
            <div className="text-[10px] font-mono flex items-center gap-1">
              {metrics.deltaVsBenchmarkPercent <= 0 ? (
                <span className="text-[#00FFF0] font-bold flex items-center">
                  <TrendingDown className="w-3 h-3 mr-0.5" />
                  {Math.abs(metrics.deltaVsBenchmarkPercent)}% under target
                </span>
              ) : (
                <span className="text-[#E01EBD] font-bold flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5" />
                  +{metrics.deltaVsBenchmarkPercent}% vs baseline
                </span>
              )}
            </div>
          </div>

          {/* 2. Projected Unique Reach */}
          <div className="bg-[#0f0920] border border-[#312154] hover:border-[#E01EBD]/50 p-3.5 rounded-xs space-y-1.5 transition-all">
            <div className="flex items-center justify-between text-[#a59ac0] text-[11px] font-mono">
              <span className="font-bold uppercase tracking-wider">Unique Reach</span>
              <Users className="w-3.5 h-3.5 text-[#E01EBD]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                {metrics.projectedUniqueReach.toLocaleString()}
              </span>
              <span className="text-[10px] font-mono text-[#8d7ea8]">viewers</span>
            </div>
            <div className="text-[10px] font-mono text-[#8d7ea8] truncate">
              {Math.round(metrics.projectedUniqueReach / Math.max(1, stats.avgConcurrentViewers))}x CCV turnover factor
            </div>
          </div>

          {/* 3. Total Gross Impressions */}
          <div className="bg-[#0f0920] border border-[#312154] hover:border-[#00FFF0]/50 p-3.5 rounded-xs space-y-1.5 transition-all">
            <div className="flex items-center justify-between text-[#a59ac0] text-[11px] font-mono">
              <span className="font-bold uppercase tracking-wider">Gross Impressions</span>
              <Eye className="w-3.5 h-3.5 text-[#00FFF0]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                {metrics.totalGrossImpressions.toLocaleString()}
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#8d7ea8] truncate">
              {metrics.liveGrossImpressions.toLocaleString()} live + {metrics.vodGrossImpressions.toLocaleString()} VOD
            </div>
          </div>

          {/* 4. Cost Per Engaged Viewer */}
          <div className="bg-[#0f0920] border border-[#312154] hover:border-[#FFB800]/50 p-3.5 rounded-xs space-y-1.5 transition-all">
            <div className="flex items-center justify-between text-[#a59ac0] text-[11px] font-mono">
              <span className="font-bold uppercase tracking-wider">Cost / Chatter</span>
              <MessageSquare className="w-3.5 h-3.5 text-[#FFB800]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                ${metrics.costPerEngagedViewer.toFixed(2)}
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#8d7ea8] truncate">
              ~{metrics.estimatedEngagedViewers.toLocaleString()} high-intent chatters
            </div>
          </div>

          {/* 5. Cost Per Unique Viewer */}
          <div className="bg-[#0f0920] border border-[#312154] hover:border-[#00FFF0]/50 p-3.5 rounded-xs space-y-1.5 transition-all">
            <div className="flex items-center justify-between text-[#a59ac0] text-[11px] font-mono">
              <span className="font-bold uppercase tracking-wider">Cost / Unique</span>
              <Activity className="w-3.5 h-3.5 text-[#00FFF0]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                ${metrics.costPerUniqueViewer.toFixed(2)}
              </span>
              <span className="text-[10px] font-mono text-[#8d7ea8]">/ viewer</span>
            </div>
            <div className="text-[10px] font-mono text-[#8d7ea8] truncate">
              eCPV benchmark ~$0.15 - $0.35
            </div>
          </div>

          {/* 6. Total Viewer Hours */}
          <div className="bg-[#0f0920] border border-[#312154] hover:border-[#E01EBD]/50 p-3.5 rounded-xs space-y-1.5 transition-all">
            <div className="flex items-center justify-between text-[#a59ac0] text-[11px] font-mono">
              <span className="font-bold uppercase tracking-wider">Hours Watched</span>
              <Clock className="w-3.5 h-3.5 text-[#E01EBD]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                {metrics.viewerHours.toLocaleString()}
              </span>
              <span className="text-[10px] font-mono text-[#8d7ea8]">hrs</span>
            </div>
            <div className="text-[10px] font-mono text-[#8d7ea8] truncate">
              ${metrics.costPerViewerHour.toFixed(2)} / hr attention
            </div>
          </div>

        </div>

        {/* Valuation & Fair Market Equilibrium Section */}
        <div className="bg-[#0f0920] border border-[#312154] rounded-sm p-4.5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2a1b47] pb-3">
            <div>
              <span className="text-[11px] font-mono font-bold text-[#00FFF0] uppercase tracking-wider flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5" /> Fair Market Value (FMV) Equilibrium
              </span>
              <div className="text-xs text-[#a59ac0] font-sans mt-0.5">
                Calibrated against verified live benchmarks & broadcast deliverables
              </div>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-[10px] font-mono text-[#8d7ea8]">Market Equilibrium Range</div>
              <div className="text-base font-black font-mono text-[#00FFF0]">
                ${metrics.fairMarketValueMin.toLocaleString()} – ${metrics.fairMarketValueMax.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
            <div className="bg-[#181033] p-2.5 rounded-xs border border-[#372661]">
              <span className="text-[#8d7ea8] block mb-0.5 text-[10px] uppercase">Proposed Creator Fee</span>
              <span className="text-base font-black text-white">
                ${commercials.proposedFee.toLocaleString()}
              </span>
            </div>

            <div className="bg-[#181033] p-2.5 rounded-xs border border-[#372661]">
              <span className="text-[#8d7ea8] block mb-0.5 text-[10px] uppercase">FMV Target Price</span>
              <span className="text-base font-black text-[#00FFF0]">
                ${metrics.fairMarketValueTarget.toLocaleString()}
              </span>
            </div>

            <div className={`p-2.5 rounded-xs border ${
              metrics.feeDifferenceToTarget > 0 
                ? 'bg-[#280f2e] border-[#E01EBD]/50 text-[#E01EBD]' 
                : 'bg-[#0f242e] border-[#00FFF0]/50 text-[#00FFF0]'
            }`}>
              <span className="block mb-0.5 text-[10px] uppercase opacity-80">
                {metrics.feeDifferenceToTarget > 0 ? 'Variance Over Target' : 'Discount Below Target'}
              </span>
              <span className="text-base font-black font-mono">
                {metrics.feeDifferenceToTarget > 0 ? `+$${metrics.feeDifferenceToTarget.toLocaleString()}` : `-$${Math.abs(metrics.feeDifferenceToTarget).toLocaleString()}`}
              </span>
            </div>
          </div>

          {/* Actionable Counter-Offer Advice */}
          {metrics.verdict !== 'GREEN' && (
            <div className="flex items-start gap-2.5 p-3 rounded-xs bg-[#221833] border border-[#FFB800]/40 text-[#ffe6a3] text-xs">
              <AlertTriangle className="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold text-[#FFB800] block uppercase tracking-wider text-[11px]">
                  Negotiation Playbook Target:
                </span>
                <p className="text-[#ffe6a3] leading-relaxed">
                  To hit your target CPM of <span className="font-mono font-bold text-[#00FFF0]">${commercials.targetMaxCpm}</span>, counter-offer with <span className="font-mono font-bold text-white bg-[#0c0817] px-1.5 py-0.5 rounded-xs border border-[#FFB800]/50">${metrics.recommendedCounterOffer.toLocaleString()}</span> (or request +{(Math.max(1, Math.round((commercials.proposedFee - metrics.recommendedCounterOffer) / 300)))} extra sponsored hour(s) or Discord community activations to compensate).
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Strengths & Risk Factors HUD */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {/* Strengths */}
          <div className="bg-[#0f0920] border border-[#312154] rounded-sm p-3.5 space-y-2">
            <span className="font-mono font-bold text-[#00FFF0] uppercase tracking-wider flex items-center gap-1.5 text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#00FFF0]" /> Value Drivers & Advantages
            </span>
            <ul className="space-y-1.5 text-[#c5badb]">
              {metrics.keyStrengths.map((str, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-[#00FFF0] shrink-0 font-mono">►</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Risks / Notes */}
          <div className="bg-[#0f0920] border border-[#312154] rounded-sm p-3.5 space-y-2">
            <span className="font-mono font-bold text-[#E01EBD] uppercase tracking-wider flex items-center gap-1.5 text-[11px]">
              <ShieldAlert className="w-3.5 h-3.5 text-[#E01EBD]" /> Risk Factors & Sponsor Cautions
            </span>
            <ul className="space-y-1.5 text-[#c5badb]">
              {metrics.keyRisks.map((risk, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-[#E01EBD] shrink-0 font-mono">►</span>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Footer Quick Action Toolbar */}
      <div className="p-4 bg-[#0c0817] border-t border-[#312154] space-y-3">
        
        {/* Primary Row: Comparison & Roster Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            {onAddToComparison && (
              <button
                onClick={onAddToComparison}
                disabled={isInComparison && comparisonCount >= 5}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-sm ${
                  isInComparison
                    ? 'bg-[#2A1A4A] text-[#00FFF0] border border-[#00FFF0] shadow-[0_0_8px_rgba(0,255,240,0.3)]'
                    : comparisonCount >= 5
                    ? 'bg-[#18122B] text-[#6c5d8a] cursor-not-allowed border border-[#312154]'
                    : 'bg-[#00FFF0] hover:bg-[#66fffa] text-[#0c0817] shadow-[0_0_12px_rgba(0,255,240,0.4)]'
                }`}
              >
                {isInComparison ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#00FFF0]" />
                    <span>In Comparison ({comparisonCount}/5)</span>
                  </>
                ) : (
                  <>
                    <Trophy className="w-3.5 h-3.5 text-[#0c0817]" />
                    <span>Add to Compare ({comparisonCount}/5)</span>
                  </>
                )}
              </button>
            )}

            {onViewComparison && comparisonCount > 0 && (
              <button
                onClick={onViewComparison}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#00FFF0] border border-[#312154] text-xs font-mono font-medium transition-all"
                title="View Side-by-Side Comparison Table"
              >
                <span>View Matrix</span>
                <ArrowRight className="w-3 h-3 text-[#00FFF0]" />
              </button>
            )}

            {onAddToRoster && (
              <button
                onClick={onAddToRoster}
                disabled={isSavedInRoster}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-mono font-semibold uppercase tracking-wider transition-all ${
                  isSavedInRoster
                    ? 'bg-[#18122B] text-[#8d7ea8] cursor-default border border-[#312154]'
                    : 'bg-[#18122B] hover:bg-[#241740] text-white border border-[#312154] hover:border-[#00FFF0]/50'
                }`}
              >
                <BookmarkPlus className="w-3.5 h-3.5 text-[#E01EBD]" />
                <span>{isSavedInRoster ? 'In Roster' : 'Save to Roster'}</span>
              </button>
            )}
          </div>

          <button
            onClick={onOpenCounterOfferTool}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs bg-[#241442] hover:bg-[#321a5c] text-[#00FFF0] border border-[#00FFF0]/40 text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-[0_0_8px_rgba(0,255,240,0.2)]"
          >
            <span>Model Counter-Offer</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#00FFF0]" />
          </button>
        </div>

        {/* Secondary Row: AI Rationale, Pitch One-Sheet & Copy */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#241740]">
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAiAdvisor}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#241442] hover:bg-[#341b60] text-[#E01EBD] border border-[#E01EBD]/50 text-xs font-mono font-semibold uppercase tracking-wider transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E01EBD]" />
              <span>AI Pitch Rationale</span>
            </button>

            <button
              onClick={onOpenPitchCard}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#e2d9f3] border border-[#312154] text-xs font-mono font-medium transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-[#00FFF0]" />
              <span>Pitch One-Sheet</span>
            </button>
          </div>

          <button
            onClick={handleCopySummary}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#a59ac0] hover:text-white border border-[#312154] text-xs font-mono transition-all"
            title="Copy audit summary to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#00FFF0]" />
                <span className="text-[#00FFF0] font-bold">Copied HUD</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Summary</span>
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
};
