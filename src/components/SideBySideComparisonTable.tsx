import React, { useState } from 'react';
import { 
  Trophy, 
  Crown, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Plus, 
  Trash2, 
  ArrowUpDown, 
  Download, 
  Copy, 
  Check, 
  SlidersHorizontal, 
  Tv, 
  Eye, 
  Users, 
  DollarSign, 
  Clock, 
  Flame, 
  ExternalLink,
  Target,
  FileText,
  Calculator,
  ChevronRight,
  ShieldCheck,
  CheckCheck,
  Zap,
  Radio,
  Activity,
  MessageSquare
} from 'lucide-react';
import { StreamerEvaluation } from '../types/streamer';
import { PRESET_STREAMERS, DEFAULT_DELIVERABLES } from '../data/benchmarks';
import { calculateCampaignEfficiency } from '../utils/formulas';

export type RankingCriterion = 
  | 'cpm_asc' // Lowest CPM (Most cost effective)
  | 'score_desc' // Highest Efficiency Score
  | 'cpev_asc' // Lowest Cost per Engaged Viewer
  | 'reach_desc' // Highest Reach
  | 'fee_asc' // Lowest Proposed Fee
  | 'fmv_delta_desc'; // Best Bargain vs Fair Market Target

interface SideBySideComparisonTableProps {
  comparisonList: StreamerEvaluation[];
  currentEvaluation: StreamerEvaluation;
  onAddCurrentToComparison: () => void;
  onRemoveFromComparison: (id: string) => void;
  onClearComparison: () => void;
  onSelectForEdit: (evaluation: StreamerEvaluation) => void;
  onOpenPitchCard: (evaluation: StreamerEvaluation) => void;
  onOpenCounterOffer: (evaluation: StreamerEvaluation) => void;
  onAddPresetToComparison?: (presetIndex: number) => void;
}

export const SideBySideComparisonTable: React.FC<SideBySideComparisonTableProps> = ({
  comparisonList,
  currentEvaluation,
  onAddCurrentToComparison,
  onRemoveFromComparison,
  onClearComparison,
  onSelectForEdit,
  onOpenPitchCard,
  onOpenCounterOffer,
  onAddPresetToComparison,
}) => {
  const [rankingCriterion, setRankingCriterion] = useState<RankingCriterion>('cpm_asc');
  const [selectedWinnerId, setSelectedWinnerId] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const maxSlots = 5;
  const isCurrentAlreadyAdded = comparisonList.some(
    e => e.profile.name === currentEvaluation.profile.name && 
         e.commercials.proposedFee === currentEvaluation.commercials.proposedFee
  );

  // Sorting based on active criterion
  const sortedCreators = [...comparisonList].sort((a, b) => {
    switch (rankingCriterion) {
      case 'cpm_asc':
        return a.metrics.expectedCpm - b.metrics.expectedCpm;
      case 'score_desc':
        return b.metrics.efficiencyScore - a.metrics.efficiencyScore;
      case 'cpev_asc':
        return a.metrics.costPerEngagedViewer - b.metrics.costPerEngagedViewer;
      case 'reach_desc':
        return b.metrics.projectedUniqueReach - a.metrics.projectedUniqueReach;
      case 'fee_asc':
        return a.commercials.proposedFee - b.commercials.proposedFee;
      case 'fmv_delta_desc':
        const deltaA = (a.metrics.fairMarketValueTarget - a.commercials.proposedFee) / (a.metrics.fairMarketValueTarget || 1);
        const deltaB = (b.metrics.fairMarketValueTarget - b.commercials.proposedFee) / (b.metrics.fairMarketValueTarget || 1);
        return deltaB - deltaA;
      default:
        return 0;
    }
  });

  // Calculate best metrics across the list for highlighting
  const bestCpm = comparisonList.length > 0 
    ? Math.min(...comparisonList.map(e => e.metrics.expectedCpm)) 
    : 0;
  const highestReach = comparisonList.length > 0 
    ? Math.max(...comparisonList.map(e => e.metrics.projectedUniqueReach)) 
    : 0;
  const bestCpev = comparisonList.length > 0 
    ? Math.min(...comparisonList.map(e => e.metrics.costPerEngagedViewer)) 
    : 0;
  const highestScore = comparisonList.length > 0 
    ? Math.max(...comparisonList.map(e => e.metrics.efficiencyScore)) 
    : 0;
  const lowestFee = comparisonList.length > 0 
    ? Math.min(...comparisonList.map(e => e.commercials.proposedFee)) 
    : 0;

  // CSV Export of side by side matrix
  const handleExportCsv = () => {
    if (comparisonList.length === 0) return;

    const headers = [
      'Rank',
      'Streamer',
      'Platform',
      'Category',
      'Proposed Fee ($)',
      'Expected CPM ($)',
      'Unique Reach',
      'Cost / Engaged ($)',
      'Cost / Unique ($)',
      'Total Gross Imp',
      'Viewer Hours',
      'Efficiency Score',
      'Verdict',
      'Fair Market Target ($)'
    ];

    const rows = sortedCreators.map((e, idx) => [
      idx + 1,
      `"${e.profile.name}"`,
      e.profile.platform,
      e.profile.category,
      e.commercials.proposedFee,
      e.metrics.expectedCpm.toFixed(2),
      e.metrics.projectedUniqueReach,
      e.metrics.costPerEngagedViewer.toFixed(2),
      e.metrics.costPerUniqueViewer.toFixed(2),
      e.metrics.totalGrossImpressions,
      e.metrics.viewerHours,
      e.metrics.efficiencyScore,
      e.metrics.verdict,
      e.metrics.fairMarketValueTarget
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `StreamVal_Creator_Comparison_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopySummary = () => {
    if (comparisonList.length === 0) return;

    const winner = sortedCreators[0];
    let text = `[STREAMVAL SIDE-BY-SIDE TALENT COMPARISON]\n`;
    text += `Criteria: ${rankingCriterion.toUpperCase()} | Total Talent Evaluated: ${comparisonList.length}\n\n`;
    text += `TOP CANDIDATE: ${winner.profile.name} (${winner.profile.platform.toUpperCase()})\n`;
    text += `• CPM: $${winner.metrics.expectedCpm.toFixed(2)} | Fee: $${winner.commercials.proposedFee.toLocaleString()} | Score: ${winner.metrics.efficiencyScore}/100\n`;
    text += `• Unique Reach: ${winner.metrics.projectedUniqueReach.toLocaleString()} | Cost/Chatter: $${winner.metrics.costPerEngagedViewer.toFixed(2)}\n\n`;
    text += `FULL RANKING MATRIX:\n`;

    sortedCreators.forEach((c, idx) => {
      text += `#${idx + 1} ${c.profile.name}: CPM $${c.metrics.expectedCpm.toFixed(2)} | Fee $${c.commercials.proposedFee.toLocaleString()} | Reach ${c.metrics.projectedUniqueReach.toLocaleString()} | Score ${c.metrics.efficiencyScore}\n`;
    });

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="bg-[#140e28] border border-[#312154] rounded-sm shadow-2xl overflow-hidden cyber-panel">
      
      {/* Top Bar Header */}
      <div className="p-4 sm:p-6 bg-[#0f0920] border-b border-[#2a1b47] space-y-4">
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-xs bg-[#241744] text-[#00FFF0] border border-[#00FFF0]/40 flex items-center gap-1.5 shadow-[0_0_8px_rgba(0,255,240,0.2)]">
                <Trophy className="w-3 h-3 text-[#00FFF0]" />
                SIDE-BY-SIDE TALENT MATRIX
              </span>
              
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-[#18122B] text-[#a59ac0] border border-[#312154]">
                {comparisonList.length} / {maxSlots} CREATORS LOADED
              </span>

              {comparisonList.length >= maxSlots && (
                <span className="text-[10px] font-mono text-[#E01EBD] bg-[#280f2e] px-2 py-0.5 rounded-xs border border-[#E01EBD]/40">
                  MAX 5 SLOTS FILLED
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight">
              Creator Media Efficiency & ROI Matrix
            </h2>
            <p className="text-xs text-[#a59ac0] max-w-2xl font-sans">
              Compare up to 5 streamers simultaneously across CPM, deduplicated reach, engagement velocity, and fair market value to select the most cost-effective partnership.
            </p>
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-2 flex-wrap">
            
            {/* Add Current Streamer to Comparison Button */}
            <button
              onClick={onAddCurrentToComparison}
              disabled={comparisonList.length >= maxSlots || isCurrentAlreadyAdded}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xs text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-sm ${
                isCurrentAlreadyAdded
                  ? 'bg-[#18122B] text-[#00FFF0] border border-[#00FFF0]/40 cursor-default'
                  : comparisonList.length >= maxSlots
                  ? 'bg-[#18122B] text-[#6c5d8a] cursor-not-allowed border border-[#312154]'
                  : 'bg-[#00FFF0] hover:bg-[#66fffa] text-[#0c0817] shadow-[0_0_12px_rgba(0,255,240,0.4)]'
              }`}
            >
              {isCurrentAlreadyAdded ? (
                <>
                  <CheckCheck className="w-4 h-4 text-[#00FFF0]" />
                  <span>Talent In Matrix</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 text-[#0c0817]" />
                  <span>Add Active Talent</span>
                </>
              )}
            </button>

            {/* Copy Summary */}
            {comparisonList.length > 0 && (
              <button
                onClick={handleCopySummary}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#e2d9f3] border border-[#312154] text-xs font-mono transition-all"
                title="Copy Comparison Ranking to Clipboard"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#00FFF0]" />
                    <span className="text-[#00FFF0] font-bold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#a59ac0]" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>
            )}

            {/* Export CSV */}
            {comparisonList.length > 0 && (
              <button
                onClick={handleExportCsv}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#00FFF0] border border-[#312154] text-xs font-mono transition-all"
                title="Download CSV Matrix"
              >
                <Download className="w-3.5 h-3.5 text-[#00FFF0]" />
                <span>CSV</span>
              </button>
            )}

            {/* Clear all */}
            {comparisonList.length > 0 && (
              <button
                onClick={onClearComparison}
                className="p-2 rounded-xs bg-[#18122B] hover:bg-[#280f2e] hover:text-[#E01EBD] text-[#8d7ea8] border border-[#312154] text-xs transition-all"
                title="Clear All Creators from Comparison"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}

          </div>

        </div>

        {/* Ranking & Sorting Filter Bar */}
        {comparisonList.length > 1 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#2a1b47]">
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#00FFF0] shrink-0" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Rank Talent By:</span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'cpm_asc', label: 'Lowest CPM (Best ROI)' },
                { id: 'score_desc', label: 'Highest Score' },
                { id: 'cpev_asc', label: 'Lowest Cost/Chatter' },
                { id: 'reach_desc', label: 'Largest Reach' },
                { id: 'fee_asc', label: 'Lowest Fee' },
                { id: 'fmv_delta_desc', label: 'Best FMV Bargain' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setRankingCriterion(filter.id as RankingCriterion)}
                  className={`px-2.5 py-1 rounded-xs text-[11px] font-mono transition-all uppercase tracking-wider ${
                    rankingCriterion === filter.id
                      ? 'bg-[#00FFF0] text-[#0c0817] font-black shadow-[0_0_8px_rgba(0,255,240,0.3)]'
                      : 'bg-[#18122B] text-[#a59ac0] hover:text-white hover:bg-[#22153e] border border-[#312154]'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Empty State when no creators are in the comparison table */}
      {comparisonList.length === 0 ? (
        <div className="p-10 text-center space-y-5 bg-[#0c0817]">
          <div className="w-14 h-14 rounded-xs bg-[#181033] text-[#00FFF0] flex items-center justify-center mx-auto border border-[#312154] shadow-[0_0_15px_rgba(0,255,240,0.2)]">
            <Trophy className="w-7 h-7 text-[#00FFF0]" />
          </div>

          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="text-base font-bold text-white font-mono uppercase tracking-wider">Comparison Table is Empty</h3>
            <p className="text-xs text-[#a59ac0] leading-relaxed">
              Add the currently evaluated streamer or load 3 preset creator archetypes to view side-by-side efficiency rankings and pick the best candidate.
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 flex-wrap pt-2">
            <button
              onClick={onAddCurrentToComparison}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#00FFF0] hover:bg-[#66fffa] text-[#0c0817] rounded-xs text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-[0_0_12px_rgba(0,255,240,0.4)]"
            >
              <Plus className="w-4 h-4 text-[#0c0817]" />
              <span>Add Active Evaluated Streamer</span>
            </button>

            {onAddPresetToComparison && (
              <button
                onClick={() => {
                  onAddPresetToComparison(0);
                  setTimeout(() => onAddPresetToComparison(1), 50);
                  setTimeout(() => onAddPresetToComparison(2), 100);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#241442] hover:bg-[#341a5f] text-[#E01EBD] rounded-xs text-xs font-mono font-bold uppercase tracking-wider border border-[#E01EBD]/50 transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#E01EBD]" />
                <span>Load 3 Preset Creators</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Side-by-Side Matrix Table */
        <div className="overflow-x-auto bg-[#0c0817]">
          <table className="w-full text-left text-xs border-collapse min-w-[760px]">
            
            {/* Header: Talent Profile Cards & Ranks */}
            <thead>
              <tr className="bg-[#0f0920] border-b border-[#312154]">
                <th className="p-4 w-44 bg-[#0f0920] sticky left-0 z-10 border-r border-[#312154] text-[#a59ac0] uppercase font-mono font-bold text-[10px] tracking-wider">
                  Talent Attribute / Metric
                </th>

                {sortedCreators.map((creator, index) => {
                  const isRank1 = index === 0;
                  const isRank2 = index === 1;
                  const isRank3 = index === 2;
                  const isWinner = selectedWinnerId === creator.id || (!selectedWinnerId && isRank1);

                  const verdictBadge = {
                    GREEN: 'bg-[#0f242e] text-[#00FFF0] border-[#00FFF0]/50',
                    YELLOW: 'bg-[#28200f] text-[#FFB800] border-[#FFB800]/50',
                    RED: 'bg-[#280f2e] text-[#E01EBD] border-[#E01EBD]/50',
                  }[creator.metrics.verdict];

                  return (
                    <th
                      key={creator.id}
                      className={`p-4 align-top transition-all ${
                        isWinner 
                          ? 'bg-[#181230] border-x-2 border-[#00FFF0] shadow-[inset_0_0_15px_rgba(0,255,240,0.1)]' 
                          : 'bg-[#0c0817] border-r border-[#312154]'
                      }`}
                      style={{ minWidth: '220px', maxWidth: '280px' }}
                    >
                      <div className="space-y-3">
                        
                        {/* Rank Badge & Winner Indicator */}
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1.5">
                            {isRank1 ? (
                              <span className="flex items-center gap-1 px-2 py-0.5 rounded-xs bg-[#FFB800] text-[#0c0817] font-black font-mono text-[10px] shadow-[0_0_8px_#FFB800]">
                                <Crown className="w-3 h-3" /> #1 TOP PICK
                              </span>
                            ) : isRank2 ? (
                              <span className="px-2 py-0.5 rounded-xs bg-[#1f153a] text-[#00FFF0] border border-[#00FFF0]/30 font-bold font-mono text-[10px]">
                                #2 RANK
                              </span>
                            ) : isRank3 ? (
                              <span className="px-2 py-0.5 rounded-xs bg-[#280f2e] text-[#E01EBD] font-bold font-mono text-[10px] border border-[#E01EBD]/40">
                                #3 RANK
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-xs bg-[#18122B] text-[#a59ac0] font-mono text-[10px]">
                                #{index + 1}
                              </span>
                            )}

                            {isWinner && (
                              <span className="px-1.5 py-0.5 rounded-xs bg-[#00FFF0] text-[#0c0817] text-[9px] font-black font-mono uppercase">
                                SELECTED
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => onRemoveFromComparison(creator.id)}
                            className="p-1 rounded-xs text-[#6c5d8a] hover:text-[#E01EBD] hover:bg-[#18122B] transition-colors"
                            title="Remove from comparison"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Streamer Name & Channel */}
                        <div>
                          <h4 className="text-base font-black text-white font-mono truncate flex items-center gap-1.5">
                            {creator.profile.name}
                          </h4>
                          <div className="text-[11px] font-mono text-[#a59ac0] truncate flex items-center gap-1">
                            <span>{creator.profile.handle}</span>
                            <span>•</span>
                            <span className="uppercase text-[#00FFF0]">{creator.profile.platform}</span>
                          </div>
                        </div>

                        {/* Verdict Pill & Score */}
                        <div className="flex items-center justify-between gap-1 pt-1 border-t border-[#2a1b47]">
                          <span className={`px-2 py-0.5 rounded-xs text-[10px] font-mono font-bold uppercase border ${verdictBadge}`}>
                            {creator.metrics.verdict}
                          </span>

                          <span className="text-sm font-black font-mono text-white bg-[#0c0817] px-2 py-0.5 rounded-xs border border-[#312154]">
                            {creator.metrics.efficiencyScore}<span className="text-[10px] text-[#6c5d8a]">/100</span>
                          </span>
                        </div>

                        {/* Gamer Health Bar Mini Gauge */}
                        <div className="flex gap-0.5 bg-[#0c0817] p-1 rounded-xs border border-[#2a1b47]">
                          {Array.from({ length: 10 }).map((_, i) => (
                            <div
                              key={i}
                              className={`h-2 flex-1 rounded-[1px] ${
                                i < Math.round((creator.metrics.efficiencyScore / 100) * 10)
                                  ? creator.metrics.efficiencyScore >= 70
                                    ? 'bg-[#00FFF0]'
                                    : creator.metrics.efficiencyScore >= 45
                                    ? 'bg-[#FFB800]'
                                    : 'bg-[#E01EBD]'
                                  : 'bg-[#1b1233]'
                              }`}
                            />
                          ))}
                        </div>

                        {/* Winner Selection Button */}
                        <button
                          onClick={() => setSelectedWinnerId(creator.id)}
                          className={`w-full py-1.5 px-2 rounded-xs text-[11px] font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 ${
                            isWinner
                              ? 'bg-[#00FFF0] text-[#0c0817] shadow-[0_0_10px_rgba(0,255,240,0.3)]'
                              : 'bg-[#18122B] hover:bg-[#22153e] text-[#a59ac0] hover:text-white border border-[#312154]'
                          }`}
                        >
                          {isWinner ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#0c0817]" />
                              <span>Candidate Selected</span>
                            </>
                          ) : (
                            <span>Select as Primary</span>
                          )}
                        </button>

                      </div>
                    </th>
                  );
                })}

                {/* Empty Slots Filler up to 5 */}
                {Array.from({ length: Math.max(0, maxSlots - sortedCreators.length) }).map((_, idx) => (
                  <th
                    key={`empty-${idx}`}
                    className="p-4 align-middle text-center bg-[#0c0817]/40 border-r border-[#241740] border-dashed"
                    style={{ minWidth: '180px' }}
                  >
                    <div className="py-8 space-y-2 text-[#6c5d8a]">
                      <div className="w-8 h-8 rounded-xs border border-dashed border-[#312154] flex items-center justify-center mx-auto text-[#6c5d8a]">
                        +
                      </div>
                      <div className="text-[10px] font-mono uppercase">Slot {sortedCreators.length + idx + 1} Open</div>
                      {onAddPresetToComparison && (
                        <button
                          onClick={() => onAddPresetToComparison((sortedCreators.length + idx) % PRESET_STREAMERS.length)}
                          className="text-[10px] text-[#00FFF0] hover:underline font-mono"
                        >
                          + Load Preset
                        </button>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Matrix Data Rows */}
            <tbody className="divide-y divide-[#241740]">

              {/* 1. Proposed Fee */}
              <tr className="hover:bg-[#140e28]/60 transition-colors">
                <td className="p-3.5 bg-[#0f0920] sticky left-0 z-10 border-r border-[#312154] font-mono text-[#a59ac0] font-bold">
                  Proposed Fee (Ask)
                </td>
                {sortedCreators.map((c) => {
                  const isLowest = c.commercials.proposedFee === lowestFee && sortedCreators.length > 1;
                  return (
                    <td key={c.id} className="p-3.5 font-mono border-r border-[#241740]">
                      <div className="text-base font-black text-white">
                        ${c.commercials.proposedFee.toLocaleString()}
                      </div>
                      {isLowest && (
                        <span className="text-[9px] font-mono text-[#00FFF0] bg-[#0f242e] px-1.5 py-0.2 rounded-xs border border-[#00FFF0]/40 uppercase font-bold">
                          Lowest Cost
                        </span>
                      )}
                    </td>
                  );
                })}
                {Array.from({ length: Math.max(0, maxSlots - sortedCreators.length) }).map((_, i) => (
                  <td key={`emp-fee-${i}`} className="p-3.5 border-r border-[#241740]/40 text-[#4a3a68] font-mono text-center">—</td>
                ))}
              </tr>

              {/* 2. Expected CPM */}
              <tr className="hover:bg-[#140e28]/60 transition-colors bg-[#0f0920]/40">
                <td className="p-3.5 bg-[#0f0920] sticky left-0 z-10 border-r border-[#312154] font-mono text-white font-bold flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-[#00FFF0]" />
                  <span>Expected CPM</span>
                </td>
                {sortedCreators.map((c) => {
                  const isBest = c.metrics.expectedCpm === bestCpm && sortedCreators.length > 1;
                  return (
                    <td key={c.id} className="p-3.5 font-mono border-r border-[#241740]">
                      <div className="flex items-baseline gap-1">
                        <span className={`text-lg font-black ${isBest ? 'text-[#00FFF0]' : 'text-white'}`}>
                          ${c.metrics.expectedCpm.toFixed(2)}
                        </span>
                        <span className="text-[10px] text-[#6c5d8a]">CPM</span>
                      </div>
                      {isBest && (
                        <span className="text-[9px] font-mono text-[#00FFF0] bg-[#00FFF0]/10 px-1.5 py-0.2 rounded-xs border border-[#00FFF0]/40 uppercase font-black">
                          ★ Best CPM Efficiency
                        </span>
                      )}
                    </td>
                  );
                })}
                {Array.from({ length: Math.max(0, maxSlots - sortedCreators.length) }).map((_, i) => (
                  <td key={`emp-cpm-${i}`} className="p-3.5 border-r border-[#241740]/40 text-[#4a3a68] font-mono text-center">—</td>
                ))}
              </tr>

              {/* 3. Deduplicated Reach */}
              <tr className="hover:bg-[#140e28]/60 transition-colors">
                <td className="p-3.5 bg-[#0f0920] sticky left-0 z-10 border-r border-[#312154] font-mono text-[#a59ac0] font-bold">
                  Projected Unique Reach
                </td>
                {sortedCreators.map((c) => {
                  const isHighest = c.metrics.projectedUniqueReach === highestReach && sortedCreators.length > 1;
                  return (
                    <td key={c.id} className="p-3.5 font-mono border-r border-[#241740]">
                      <div className="text-base font-bold text-white">
                        {c.metrics.projectedUniqueReach.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-[#8d7ea8]">
                        {c.stats.avgConcurrentViewers.toLocaleString()} ACV baseline
                      </div>
                      {isHighest && (
                        <span className="text-[9px] font-mono text-[#E01EBD] bg-[#280f2e] px-1.5 py-0.2 rounded-xs border border-[#E01EBD]/40 uppercase font-bold">
                          Largest Reach
                        </span>
                      )}
                    </td>
                  );
                })}
                {Array.from({ length: Math.max(0, maxSlots - sortedCreators.length) }).map((_, i) => (
                  <td key={`emp-reach-${i}`} className="p-3.5 border-r border-[#241740]/40 text-[#4a3a68] font-mono text-center">—</td>
                ))}
              </tr>

              {/* 4. Cost Per Engaged Chatter */}
              <tr className="hover:bg-[#140e28]/60 transition-colors bg-[#0f0920]/40">
                <td className="p-3.5 bg-[#0f0920] sticky left-0 z-10 border-r border-[#312154] font-mono text-[#a59ac0] font-bold">
                  Cost / Engaged Chatter
                </td>
                {sortedCreators.map((c) => {
                  const isBest = c.metrics.costPerEngagedViewer === bestCpev && sortedCreators.length > 1;
                  return (
                    <td key={c.id} className="p-3.5 font-mono border-r border-[#241740]">
                      <div className="text-sm font-bold text-white">
                        ${c.metrics.costPerEngagedViewer.toFixed(2)}
                      </div>
                      <div className="text-[10px] text-[#8d7ea8]">
                        ~{c.metrics.estimatedEngagedViewers.toLocaleString()} active chatters
                      </div>
                      {isBest && (
                        <span className="text-[9px] font-mono text-[#FFB800] bg-[#28200f] px-1.5 py-0.2 rounded-xs border border-[#FFB800]/40 uppercase font-bold">
                          Best Chat Value
                        </span>
                      )}
                    </td>
                  );
                })}
                {Array.from({ length: Math.max(0, maxSlots - sortedCreators.length) }).map((_, i) => (
                  <td key={`emp-cpev-${i}`} className="p-3.5 border-r border-[#241740]/40 text-[#4a3a68] font-mono text-center">—</td>
                ))}
              </tr>

              {/* 5. Total Gross Impressions */}
              <tr className="hover:bg-[#140e28]/60 transition-colors">
                <td className="p-3.5 bg-[#0f0920] sticky left-0 z-10 border-r border-[#312154] font-mono text-[#a59ac0] font-bold">
                  Gross Impressions
                </td>
                {sortedCreators.map((c) => (
                  <td key={c.id} className="p-3.5 font-mono border-r border-[#241740]">
                    <div className="text-sm font-bold text-white">
                      {c.metrics.totalGrossImpressions.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-[#8d7ea8]">
                      {c.metrics.liveGrossImpressions.toLocaleString()} Live + {c.metrics.vodGrossImpressions.toLocaleString()} VOD
                    </div>
                  </td>
                ))}
                {Array.from({ length: Math.max(0, maxSlots - sortedCreators.length) }).map((_, i) => (
                  <td key={`emp-gross-${i}`} className="p-3.5 border-r border-[#241740]/40 text-[#4a3a68] font-mono text-center">—</td>
                ))}
              </tr>

              {/* 6. Fair Market Target Value */}
              <tr className="hover:bg-[#140e28]/60 transition-colors bg-[#0f0920]/40">
                <td className="p-3.5 bg-[#0f0920] sticky left-0 z-10 border-r border-[#312154] font-mono text-[#00FFF0] font-bold">
                  Fair Market Target Price
                </td>
                {sortedCreators.map((c) => {
                  const discount = c.metrics.fairMarketValueTarget - c.commercials.proposedFee;
                  return (
                    <td key={c.id} className="p-3.5 font-mono border-r border-[#241740]">
                      <div className="text-sm font-bold text-[#00FFF0]">
                        ${c.metrics.fairMarketValueTarget.toLocaleString()}
                      </div>
                      <div className="text-[10px]">
                        {discount >= 0 ? (
                          <span className="text-[#00FFF0]">
                            ${discount.toLocaleString()} below market
                          </span>
                        ) : (
                          <span className="text-[#E01EBD]">
                            +${Math.abs(discount).toLocaleString()} premium
                          </span>
                        )}
                      </div>
                    </td>
                  );
                })}
                {Array.from({ length: Math.max(0, maxSlots - sortedCreators.length) }).map((_, i) => (
                  <td key={`emp-fmv-${i}`} className="p-3.5 border-r border-[#241740]/40 text-[#4a3a68] font-mono text-center">—</td>
                ))}
              </tr>

              {/* 7. Action Row: Audit & Counter-Offer */}
              <tr className="bg-[#0f0920]">
                <td className="p-3.5 bg-[#0f0920] sticky left-0 z-10 border-r border-[#312154] font-mono text-white font-bold">
                  Actions & Modeling
                </td>
                {sortedCreators.map((c) => (
                  <td key={c.id} className="p-3.5 border-r border-[#241740] space-y-1.5">
                    <button
                      onClick={() => onSelectForEdit(c)}
                      className="w-full py-1 px-2 rounded-xs bg-[#18122B] hover:bg-[#22153e] text-[#00FFF0] border border-[#312154] hover:border-[#00FFF0] text-[10px] font-mono font-bold uppercase transition-all flex items-center justify-center gap-1"
                    >
                      <Tv className="w-3 h-3 text-[#00FFF0]" />
                      <span>Audit in Studio</span>
                    </button>

                    <div className="grid grid-cols-2 gap-1">
                      <button
                        onClick={() => onOpenPitchCard(c)}
                        className="py-1 px-1.5 rounded-xs bg-[#18122B] hover:bg-[#22153e] text-[#a59ac0] hover:text-white border border-[#312154] text-[9px] font-mono transition-all truncate"
                        title="View One-Sheet"
                      >
                        One-Sheet
                      </button>

                      <button
                        onClick={() => onOpenCounterOffer(c)}
                        className="py-1 px-1.5 rounded-xs bg-[#241442] hover:bg-[#341a5f] text-[#E01EBD] border border-[#E01EBD]/40 text-[9px] font-mono font-bold transition-all truncate"
                        title="Model Counter-Offer"
                      >
                        Counter
                      </button>
                    </div>
                  </td>
                ))}
                {Array.from({ length: Math.max(0, maxSlots - sortedCreators.length) }).map((_, i) => (
                  <td key={`emp-act-${i}`} className="p-3.5 border-r border-[#241740]/40 text-[#4a3a68] font-mono text-center">—</td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>
      )}

      {/* Footer Info */}
      <div className="p-3.5 bg-[#0b0716] border-t border-[#312154] flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-[#8d7ea8] gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00FFF0]" />
          <span>StreamVal multi-talent comparative formula v2.4</span>
        </div>
        <span className="text-[#a59ac0]">
          Standardized Media Valuation • Deduplicated Reach Engine
        </span>
      </div>

    </div>
  );
};
