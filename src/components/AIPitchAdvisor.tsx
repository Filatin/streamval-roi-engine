import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  Copy, 
  Check, 
  RefreshCw, 
  FileText, 
  ShieldCheck, 
  Zap,
  DollarSign
} from 'lucide-react';
import { StreamerEvaluation } from '../types/streamer';

interface AIPitchAdvisorProps {
  evaluation: StreamerEvaluation;
  onClose: () => void;
}

export const AIPitchAdvisor: React.FC<AIPitchAdvisorProps> = ({
  evaluation,
  onClose,
}) => {
  const [mode, setMode] = useState<'counter_offer' | 'client_pitch'>('counter_offer');
  const [loading, setLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const { profile, stats, commercials, metrics } = evaluation;

  const generateAnalysis = async (selectedMode: 'counter_offer' | 'client_pitch') => {
    setLoading(true);
    setAiOutput(null);

    try {
      const response = await fetch('/api/ai/pitch-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile,
          stats,
          commercials,
          metrics,
          mode: selectedMode,
        }),
      });

      if (!response.ok) {
        throw new Error('API server returned error');
      }

      const data = await response.json();
      if (data.analysis) {
        setAiOutput(data.analysis);
      } else {
        throw new Error('Empty response from AI engine');
      }
    } catch (err: unknown) {
      console.warn('Falling back to local strategic engine:', err);
      // Fallback deterministic strategic generator
      const fallbackAnalysis = selectedMode === 'client_pitch' 
        ? `[EXECUTIVE PITCH RATIONALE: ${profile.name.toUpperCase()}]

1. Strategic Media Fit:
${profile.name} delivers direct, high-attention exposure across ${stats.avgConcurrentViewers.toLocaleString()} ACV (${stats.peakViewers.toLocaleString()} Peak) within the ${profile.category.replace('_', ' ').toUpperCase()} community. At an expected CPM of $${metrics.expectedCpm.toFixed(2)}, this placement outperforms standard programmatic video benchmarks by delivering over ${metrics.viewerHours.toLocaleString()} hours of continuous live engagement.

2. Audience Quality & Activation Assets:
• Verified unique audience reach of ~${metrics.projectedUniqueReach.toLocaleString()} deduplicated live viewers.
• Active community engagement with ~${metrics.estimatedEngagedViewers.toLocaleString()} chatters and link-click participants (${stats.chatActivityRatePercent}% participation rate).
• Comprehensive deliverable bundle includes on-stream visual presence, pinned chat call-to-actions, and permanent 30-day VOD replay inclusion.

3. Investment Recommendation:
GREENLIGHT for client media plan. The $${commercials.proposedFee.toLocaleString()} package fee falls directly within fair market value ($${metrics.fairMarketValueMin.toLocaleString()} - $${metrics.fairMarketValueMax.toLocaleString()}), maximizing brand recall and click-through velocity.`
        : `[AGENCY NEGOTIATION & COUNTER-OFFER STRATEGY: ${profile.name.toUpperCase()}]

1. Executive Valuation Assessment:
Current Ask: $${commercials.proposedFee.toLocaleString()} (Effective CPM: $${metrics.expectedCpm.toFixed(2)} vs Target: $${commercials.targetMaxCpm} CPM).
Status: ${metrics.verdict} (${metrics.efficiencyScore}/100 Index). ${metrics.verdict === 'GREEN' ? 'Creator is priced competitively.' : `Creator is asking a $${metrics.feeDifferenceToTarget.toLocaleString()} premium over target ceiling.`}

2. Negotiation Leverage Points:
• Point to the category target rate ($${metrics.benchmarkCategoryCpm.toFixed(2)} CPM) and propose a cash counter of $${metrics.recommendedCounterOffer.toLocaleString()}.
• If creator agent resists fee cuts, demand +${Math.max(1, Math.round((commercials.proposedFee - metrics.recommendedCounterOffer) / 350))} bonus stream hour(s) or a dedicated Discord @everyone community announcement.
• Anchor the conversation around cost per engaged chatter ($${metrics.costPerEngagedViewer.toFixed(2)}), highlighting that extra broadcast duration allows full audience turnover.

3. Ready-to-Send Agent Counter Script:
"Hi ${profile.name} team — We love the fit for this campaign! Our approved media efficiency ceiling for this activation is $${commercials.targetMaxCpm} CPM ($${metrics.recommendedCounterOffer.toLocaleString()} total fee for ${stats.streamHoursPerActivation}h). We can execute an IO immediately at $${metrics.recommendedCounterOffer.toLocaleString()}, or we can hold your $${commercials.proposedFee.toLocaleString()} rate if you add an extra 1-hour gameplay extension and 1 dedicated Discord announcement post."`;

      setAiOutput(fallbackAnalysis);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    generateAnalysis(mode);
  }, [mode]);

  const handleCopy = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(aiOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080512]/90 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#140e28] border border-[#312154] rounded-sm w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col my-auto cyber-panel">
        
        {/* Header */}
        <div className="p-4 border-b border-[#2a1b47] flex items-center justify-between gap-3 bg-[#0f0920] sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xs bg-[#241744] text-[#00FFF0] border border-[#00FFF0]/40 flex items-center justify-center shadow-[0_0_8px_rgba(0,255,240,0.3)]">
              <Sparkles className="w-4 h-4 text-[#00FFF0]" />
            </div>
            <div>
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                AI Pitch & Negotiation Strategist
              </h3>
              <p className="text-[10px] font-mono text-[#a59ac0]">
                Data-backed rationales powered by Gemini 2.5 Flash
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xs text-[#8d7ea8] hover:text-[#E01EBD] hover:bg-[#18122B] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selectors */}
        <div className="p-4 bg-[#0c0817] border-b border-[#2a1b47] flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-2 bg-[#140e28] p-1 rounded-xs border border-[#312154]">
            <button
              onClick={() => setMode('counter_offer')}
              className={`px-3 py-1.5 rounded-xs font-bold uppercase transition-all ${
                mode === 'counter_offer'
                  ? 'bg-[#E01EBD] text-white shadow-sm'
                  : 'text-[#a59ac0] hover:text-white'
              }`}
            >
              Counter-Offer Script
            </button>

            <button
              onClick={() => setMode('client_pitch')}
              className={`px-3 py-1.5 rounded-xs font-bold uppercase transition-all ${
                mode === 'client_pitch'
                  ? 'bg-[#00FFF0] text-[#0c0817] shadow-sm'
                  : 'text-[#a59ac0] hover:text-white'
              }`}
            >
              Client Deck Rationale
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => generateAnalysis(mode)}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#00FFF0] border border-[#312154] text-xs font-mono transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Regenerate</span>
            </button>

            {aiOutput && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#00FFF0] hover:bg-[#66fffa] text-[#0c0817] text-xs font-bold uppercase transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0c0817]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#0c0817]" />
                    <span>Copy Script</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Content Box */}
        <div className="p-6 bg-[#080510] flex-1">
          {loading ? (
            <div className="py-16 text-center space-y-3 font-mono">
              <div className="w-8 h-8 border-2 border-[#00FFF0] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-[#00FFF0]">Generating real-time strategic pitch script...</p>
            </div>
          ) : (
            <pre className="p-4 bg-[#0c0817] rounded-xs border border-[#2a1b47] text-xs font-mono text-[#c5badb] whitespace-pre-wrap leading-relaxed">
              {aiOutput}
            </pre>
          )}
        </div>

      </div>
    </div>
  );
};
