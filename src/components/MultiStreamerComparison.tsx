import React from 'react';
import { 
  Layers, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Eye, 
  DollarSign, 
  Download, 
  Copy, 
  Check, 
  Plus, 
  ArrowRight,
  Sparkles,
  PieChart,
  Radio,
  Target
} from 'lucide-react';
import { StreamerEvaluation, TrafficLightVerdict } from '../types/streamer';
import { aggregateCampaignRoster } from '../utils/formulas';

interface MultiStreamerComparisonProps {
  roster: StreamerEvaluation[];
  onRemoveFromRoster: (id: string) => void;
  onSelectForEdit: (evaluation: StreamerEvaluation) => void;
  onAddNewToRoster: () => void;
  onOpenPitchCard: (evaluation: StreamerEvaluation) => void;
}

export const MultiStreamerComparison: React.FC<MultiStreamerComparisonProps> = ({
  roster,
  onRemoveFromRoster,
  onSelectForEdit,
  onAddNewToRoster,
  onOpenPitchCard,
}) => {
  const [copiedRoster, setCopiedRoster] = React.useState(false);

  const rosterItems = roster.map((item) => ({
    id: item.id,
    name: item.profile.name,
    fee: item.commercials.proposedFee,
    stats: item.stats,
    metrics: item.metrics,
  }));

  const aggregate = aggregateCampaignRoster(rosterItems);

  const handleExportCsv = () => {
    if (roster.length === 0) return;

    const headers = [
      'Streamer',
      'Platform',
      'Category',
      'Geo Tier',
      'Avg CCV',
      'Peak Viewers',
      'Hours',
      'Streams',
      'Fee ($)',
      'Projected Unique Reach',
      'Total Gross Impressions',
      'Expected CPM ($)',
      'Cost Per Unique ($)',
      'Cost Per Engaged ($)',
      'Fair Market Target ($)',
      'Verdict',
      'Efficiency Score (100)'
    ];

    const rows = roster.map((e) => [
      `"${e.profile.name}"`,
      e.profile.platform,
      e.profile.category,
      e.profile.geoTier,
      e.stats.avgConcurrentViewers,
      e.stats.peakViewers,
      e.stats.streamHoursPerActivation,
      e.stats.numberOfStreams,
      e.commercials.proposedFee,
      e.metrics.projectedUniqueReach,
      e.metrics.totalGrossImpressions,
      e.metrics.expectedCpm.toFixed(2),
      e.metrics.costPerUniqueViewer.toFixed(2),
      e.metrics.costPerEngagedViewer.toFixed(2),
      e.metrics.fairMarketValueTarget,
      e.metrics.verdict,
      e.metrics.efficiencyScore
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `StreamVal_Campaign_Roster_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyRosterSummary = () => {
    if (roster.length === 0) return;

    let text = `[STREAMVAL CAMPAIGN ROSTER EVALUATION]\n`;
    text += `Total Creator Spend: $${aggregate.totalBudget.toLocaleString()}\n`;
    text += `Deduplicated Unique Reach: ~${aggregate.estimatedDeduplicatedReach.toLocaleString()} viewers\n`;
    text += `Total Gross Impressions: ${aggregate.totalGrossImpressions.toLocaleString()}\n`;
    text += `Blended Campaign CPM: $${aggregate.blendedCpm.toFixed(2)}\n`;
    text += `Blended Cost / Chatter: $${aggregate.blendedCostPerEngaged.toFixed(2)}\n\n`;
    text += `LINEUP AUDIT:\n`;

    roster.forEach((e, idx) => {
      text += `${idx + 1}. ${e.profile.name} (${e.profile.platform.toUpperCase()} • ${e.profile.category}) - $${e.commercials.proposedFee.toLocaleString()} | Reach: ${e.metrics.projectedUniqueReach.toLocaleString()} | CPM: $${e.metrics.expectedCpm.toFixed(2)} | Verdict: ${e.metrics.verdict}\n`;
    });

    navigator.clipboard.writeText(text);
    setCopiedRoster(true);
    setTimeout(() => setCopiedRoster(false), 2000);
  };

  if (roster.length === 0) {
    return (
      <div className="bg-[#140e28] border border-[#312154] rounded-sm p-10 text-center space-y-4 cyber-panel">
        <div className="w-12 h-12 rounded-xs bg-[#181033] text-[#00FFF0] flex items-center justify-center mx-auto border border-[#312154] shadow-[0_0_12px_rgba(0,255,240,0.2)]">
          <Layers className="w-6 h-6 text-[#00FFF0]" />
        </div>
        <div className="space-y-1 max-w-md mx-auto">
          <h3 className="text-base font-bold text-white font-mono uppercase tracking-wider">No Streamers in Campaign Roster</h3>
          <p className="text-xs text-[#a59ac0]">
            Audit streamers in the Valuation Studio and click "Save to Campaign Roster" to build multi-creator media plans with blended CPM calculations.
          </p>
        </div>
        <button
          onClick={onAddNewToRoster}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#00FFF0] hover:bg-[#66fffa] text-[#0c0817] rounded-xs text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-[0_0_10px_rgba(0,255,240,0.4)]"
        >
          <Plus className="w-4 h-4 text-[#0c0817]" />
          <span>Audit & Add Streamer</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Portfolio Blended Executive Summary Bar */}
      <div className="bg-[#140e28] border border-[#312154] rounded-sm p-5 sm:p-6 space-y-5 cyber-panel">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2a1b47] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-xs bg-[#241744] text-[#00FFF0] border border-[#00FFF0]/40 uppercase tracking-wider">
                {roster.length} Creators in Campaign
              </span>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-xs border uppercase tracking-wider ${
                aggregate.overallVerdict === 'GREEN' 
                  ? 'bg-[#0f242e] text-[#00FFF0] border-[#00FFF0]/50' 
                  : aggregate.overallVerdict === 'YELLOW'
                  ? 'bg-[#28200f] text-[#FFB800] border-[#FFB800]/50'
                  : 'bg-[#280f2e] text-[#E01EBD] border-[#E01EBD]/50'
              }`}>
                Blended Verdict: {aggregate.overallVerdict}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white font-mono tracking-tight">
              Aggregated Campaign Efficiency & Budget Allocation
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyRosterSummary}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#e2d9f3] border border-[#312154] text-xs font-mono transition-all"
            >
              {copiedRoster ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00FFF0]" />
                  <span className="text-[#00FFF0] font-bold">Copied HUD</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#a59ac0]" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            <button
              onClick={handleExportCsv}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#00FFF0] border border-[#312154] text-xs font-mono transition-all"
            >
              <Download className="w-3.5 h-3.5 text-[#00FFF0]" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={onAddNewToRoster}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs bg-[#00FFF0] hover:bg-[#66fffa] text-[#0c0817] text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-[0_0_10px_rgba(0,255,240,0.4)]"
            >
              <Plus className="w-3.5 h-3.5 text-[#0c0817]" />
              <span>Add Streamer</span>
            </button>
          </div>
        </div>

        {/* 4 Key Portfolio Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          
          <div className="bg-[#0c0817] p-4 rounded-xs border border-[#312154] space-y-1">
            <span className="text-[11px] font-mono text-[#a59ac0] uppercase">Total Campaign Spend</span>
            <div className="text-2xl font-black font-mono text-white">
              ${aggregate.totalBudget.toLocaleString()}
            </div>
            <div className="text-[10px] font-mono text-[#8d7ea8]">
              Across {roster.length} creators
            </div>
          </div>

          <div className="bg-[#0c0817] p-4 rounded-xs border border-[#312154] space-y-1">
            <span className="text-[11px] font-mono text-[#a59ac0] uppercase">Deduplicated Unique Reach</span>
            <div className="text-2xl font-black font-mono text-[#00FFF0]">
              ~{aggregate.estimatedDeduplicatedReach.toLocaleString()}
            </div>
            <div className="text-[10px] font-mono text-[#8d7ea8]">
              Unique targeted viewers
            </div>
          </div>

          <div className="bg-[#0c0817] p-4 rounded-xs border border-[#312154] space-y-1">
            <span className="text-[11px] font-mono text-[#a59ac0] uppercase">Blended Campaign CPM</span>
            <div className="text-2xl font-black font-mono text-white">
              ${aggregate.blendedCpm.toFixed(2)}
            </div>
            <div className="text-[10px] font-mono text-[#8d7ea8]">
              {aggregate.totalGrossImpressions.toLocaleString()} total gross imp
            </div>
          </div>

          <div className="bg-[#0c0817] p-4 rounded-xs border border-[#312154] space-y-1">
            <span className="text-[11px] font-mono text-[#a59ac0] uppercase">Blended Cost / Chatter</span>
            <div className="text-2xl font-black font-mono text-[#E01EBD]">
              ${aggregate.blendedCostPerEngaged.toFixed(2)}
            </div>
            <div className="text-[10px] font-mono text-[#8d7ea8]">
              ~{aggregate.totalEngagedViewers.toLocaleString()} active chatters
            </div>
          </div>

        </div>

        {/* Budget Allocation Breakdown Bar */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between text-xs font-mono text-[#a59ac0]">
            <span className="font-bold flex items-center gap-1.5 uppercase text-white">
              <PieChart className="w-3.5 h-3.5 text-[#00FFF0]" />
              Budget Distribution Matrix
            </span>
            <span className="text-[10px] font-mono text-[#00FFF0]">100% Allocated</span>
          </div>

          <div className="h-3 w-full bg-[#0c0817] rounded-xs flex overflow-hidden border border-[#312154]">
            {roster.map((e, idx) => {
              const pct = aggregate.totalBudget > 0 ? (e.commercials.proposedFee / aggregate.totalBudget) * 100 : 0;
              const colors = ['bg-[#00FFF0]', 'bg-[#E01EBD]', 'bg-[#FFB800]', 'bg-[#8B5CF6]', 'bg-[#3B82F6]'];
              const color = colors[idx % colors.length];
              return (
                <div
                  key={e.id}
                  className={`h-full ${color} transition-all`}
                  style={{ width: `${pct}%` }}
                  title={`${e.profile.name}: $${e.commercials.proposedFee.toLocaleString()} (${pct.toFixed(1)}%)`}
                />
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 pt-1 text-[11px] font-mono">
            {roster.map((e, idx) => {
              const pct = aggregate.totalBudget > 0 ? (e.commercials.proposedFee / aggregate.totalBudget) * 100 : 0;
              const colors = ['bg-[#00FFF0]', 'bg-[#E01EBD]', 'bg-[#FFB800]', 'bg-[#8B5CF6]', 'bg-[#3B82F6]'];
              const color = colors[idx % colors.length];
              return (
                <div key={e.id} className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-[1px] ${color}`}></span>
                  <span className="text-white font-bold">{e.profile.name}:</span>
                  <span className="text-[#a59ac0]">${e.commercials.proposedFee.toLocaleString()} ({pct.toFixed(0)}%)</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparative Matrix Table */}
      <div className="bg-[#140e28] border border-[#312154] rounded-sm overflow-hidden cyber-panel">
        <div className="p-4 bg-[#0f0920] border-b border-[#2a1b47] flex items-center justify-between">
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            CREATOR ROSTER EFFICIENCY BENCHMARK MATRIX
          </h3>
          <span className="text-[10px] font-mono text-[#00FFF0]">
            Click row action to audit in Studio
          </span>
        </div>

        <div className="overflow-x-auto bg-[#0c0817]">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#0f0920] border-b border-[#312154] text-[#a59ac0] font-mono text-[10px] uppercase">
                <th className="py-3 px-4">Streamer / Platform</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">ACV / Peak</th>
                <th className="py-3 px-4 text-right">Broadcast</th>
                <th className="py-3 px-4 text-right">Fee ($)</th>
                <th className="py-3 px-4 text-right">Unique Reach</th>
                <th className="py-3 px-4 text-right">Expected CPM</th>
                <th className="py-3 px-4 text-right">Cost / Chatter</th>
                <th className="py-3 px-4 text-center">Verdict</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#241740]">
              {roster.map((e) => {
                const verdictBadge = {
                  GREEN: 'bg-[#0f242e] text-[#00FFF0] border-[#00FFF0]/50',
                  YELLOW: 'bg-[#28200f] text-[#FFB800] border-[#FFB800]/50',
                  RED: 'bg-[#280f2e] text-[#E01EBD] border-[#E01EBD]/50',
                }[e.metrics.verdict];

                return (
                  <tr 
                    key={e.id}
                    className="hover:bg-[#181230]/60 transition-colors group font-mono"
                  >
                    <td className="py-3 px-4">
                      <div className="font-bold text-white">{e.profile.name}</div>
                      <div className="text-[10px] text-[#8d7ea8]">
                        {e.profile.handle} • <span className="text-[#00FFF0] uppercase">{e.profile.platform}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-xs bg-[#18122B] text-[#e2d9f3] border border-[#312154] text-[10px] uppercase">
                        {e.profile.category.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="font-bold text-white">{e.stats.avgConcurrentViewers.toLocaleString()}</div>
                      <div className="text-[10px] text-[#8d7ea8]">{e.stats.peakViewers.toLocaleString()} peak</div>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="text-white">{e.stats.streamHoursPerActivation}h</div>
                      <div className="text-[10px] text-[#8d7ea8]">{e.stats.numberOfStreams} streams</div>
                    </td>

                    <td className="py-3 px-4 text-right font-black text-white">
                      ${e.commercials.proposedFee.toLocaleString()}
                    </td>

                    <td className="py-3 px-4 text-right font-bold text-[#00FFF0]">
                      {e.metrics.projectedUniqueReach.toLocaleString()}
                    </td>

                    <td className="py-3 px-4 text-right font-black text-white">
                      ${e.metrics.expectedCpm.toFixed(2)}
                    </td>

                    <td className="py-3 px-4 text-right text-[#a59ac0]">
                      ${e.metrics.costPerEngagedViewer.toFixed(2)}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase border ${verdictBadge}`}>
                        {e.metrics.verdict}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => onSelectForEdit(e)}
                          className="px-2 py-1 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#00FFF0] border border-[#312154] hover:border-[#00FFF0] text-[10px] font-bold uppercase transition-all"
                          title="Audit in Studio"
                        >
                          Studio
                        </button>

                        <button
                          onClick={() => onOpenPitchCard(e)}
                          className="px-2 py-1 rounded-xs bg-[#241442] hover:bg-[#341a5f] text-[#E01EBD] border border-[#E01EBD]/40 text-[10px] font-bold uppercase transition-all"
                          title="View One-Sheet"
                        >
                          Card
                        </button>

                        <button
                          onClick={() => onRemoveFromRoster(e.id)}
                          className="p-1 rounded-xs text-[#6c5d8a] hover:text-[#E01EBD] hover:bg-[#18122B] transition-colors"
                          title="Remove from roster"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
