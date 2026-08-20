import React, { useState } from 'react';
import { 
  Calculator, 
  ArrowRight, 
  Copy, 
  Check, 
  Sparkles, 
  Layers, 
  DollarSign, 
  Clock, 
  Share2, 
  FileText,
  Sliders,
  ShieldCheck,
  Zap,
  Radio,
  Target
} from 'lucide-react';
import { StreamerEvaluation } from '../types/streamer';

interface CounterOfferCalculatorProps {
  evaluation: StreamerEvaluation;
  onApplyFeeUpdate?: (newFee: number) => void;
}

export const CounterOfferCalculator: React.FC<CounterOfferCalculatorProps> = ({
  evaluation,
  onApplyFeeUpdate,
}) => {
  const { profile, stats, commercials, metrics } = evaluation;
  const [simulatedTargetCpm, setSimulatedTargetCpm] = useState<number>(commercials.targetMaxCpm || metrics.benchmarkCategoryCpm);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Calculations for simulated target CPM
  const simulatedTargetFee = Math.round((metrics.totalGrossImpressions / 1000) * simulatedTargetCpm);
  const feeDiscountRequired = Math.max(0, commercials.proposedFee - simulatedTargetFee);
  const discountPercent = commercials.proposedFee > 0 
    ? Math.round((feeDiscountRequired / commercials.proposedFee) * 100)
    : 0;

  // Additional stream hours required to justify the current proposed fee
  const hoursNeededForCurrentFee = metrics.expectedCpm > 0 && stats.streamHoursPerActivation > 0
    ? Math.round((commercials.proposedFee / ((stats.avgConcurrentViewers * 1.5 * simulatedTargetCpm) / 1000)) * 10) / 10
    : stats.streamHoursPerActivation;
  
  const additionalHoursNeeded = Math.max(0, Number((hoursNeededForCurrentFee - (stats.streamHoursPerActivation * stats.numberOfStreams)).toFixed(1)));

  // Ready-to-send negotiation email text
  const negotiationEmailText = `Hi ${profile.name} team,

Thank you for sending over the proposed rate of $${commercials.proposedFee.toLocaleString()} for the upcoming ${profile.platform.toUpperCase()} activation (${stats.streamHoursPerActivation}h sponsored broadcast).

We evaluated channel performance (${stats.avgConcurrentViewers.toLocaleString()} ACV, ~${metrics.projectedUniqueReach.toLocaleString()} projected reach) against our media efficiency mandate ($${simulatedTargetCpm.toFixed(2)} CPM ceiling).

At the current rate, effective CPM is $${metrics.expectedCpm.toFixed(2)}, which is above our campaign target.

To lock this partnership in, we have two clean paths:

Option 1 (Rate Calibration):
We can greenlight immediately at $${simulatedTargetFee.toLocaleString()} for the current scope.

Option 2 (Deliverables Expansion):
If $${commercials.proposedFee.toLocaleString()} is firm, we can approve if we include value-adds:
• +${additionalHoursNeeded > 0 ? `${additionalHoursNeeded} hours of gameplay broadcast` : '1 additional sponsored segment'}
• Dedicated Discord community ping & pinned chat bot command
• 30-day permanent VOD rights inclusion

Let us know what works best for your production schedule.

Best regards,
Campaign Media Lead`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(negotiationEmailText);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="bg-[#140e28] border border-[#312154] rounded-sm p-5 sm:p-6 space-y-6 cyber-panel" id="counter-offer-section">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a1b47] pb-4">
        <div className="space-y-1">
          <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#00FFF0]" />
            NEGOTIATION HUD & COUNTER-OFFER SIMULATOR
          </h3>
          <p className="text-xs text-[#a59ac0] font-sans">
            Simulate fee reductions or bonus deliverables required to hit your target ROI ceiling.
          </p>
        </div>

        <div className="text-xs font-mono px-3 py-1.5 rounded-xs bg-[#0c0817] text-[#e2d9f3] border border-[#312154]">
          Current Effective CPM: <span className="text-[#FFB800] font-bold">${metrics.expectedCpm.toFixed(2)}</span>
        </div>
      </div>

      {/* Interactive CPM Target Slider */}
      <div className="bg-[#0c0817] p-4 rounded-xs border border-[#312154] space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono text-[#a59ac0] uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-[#00FFF0]" />
            Calibrate Target CPM Threshold
          </label>
          <span className="text-base font-black font-mono text-[#00FFF0] bg-[#181033] px-2.5 py-0.5 rounded-xs border border-[#00FFF0]/40">
            ${simulatedTargetCpm.toFixed(2)} CPM
          </span>
        </div>

        <input
          type="range"
          min="8"
          max="60"
          step="1"
          value={simulatedTargetCpm}
          onChange={(e) => setSimulatedTargetCpm(Number(e.target.value))}
          className="w-full h-2 bg-[#1e1338] rounded-xs cursor-pointer"
        />

        {/* Mini gamer health bar blocks */}
        <div className="flex gap-0.5">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-[1px] ${
                i < Math.round((simulatedTargetCpm / 60) * 20)
                  ? 'bg-[#00FFF0]'
                  : 'bg-[#1b1233]'
              }`}
            />
          ))}
        </div>

        <div className="flex justify-between text-[10px] text-[#8d7ea8] font-mono">
          <span>Aggressive ($12 CPM)</span>
          <span>Category Baseline (${metrics.benchmarkCategoryCpm.toFixed(2)})</span>
          <span>High Ceiling ($45 CPM)</span>
        </div>
      </div>

      {/* 3 Strategy Paths */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs font-mono">
        
        {/* Path 1: Cash Counter-Offer */}
        <div className="bg-[#0c0817] border border-[#00FFF0]/40 rounded-xs p-4 space-y-3 flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#00FFF0] uppercase tracking-wider text-[11px]">
                Path A • Cash Counter
              </span>
              <span className="text-[10px] bg-[#0f242e] text-[#00FFF0] px-1.5 py-0.2 rounded-xs border border-[#00FFF0]/50 font-bold">
                DIRECT
              </span>
            </div>

            <p className="text-[#a59ac0] text-[11px] font-sans">
              Reduce base fee to directly hit the ${simulatedTargetCpm} CPM benchmark with current scope.
            </p>

            <div className="pt-2 border-t border-[#241740] space-y-1">
              <span className="text-[10px] text-[#8d7ea8] uppercase">Recommended Offer</span>
              <div className="text-2xl font-black text-[#00FFF0]">
                ${simulatedTargetFee.toLocaleString()}
              </div>
              <div className="text-[10px] text-[#FFB800]">
                -${feeDiscountRequired.toLocaleString()} (-{discountPercent}%) from ask
              </div>
            </div>
          </div>

          {onApplyFeeUpdate && (
            <button
              onClick={() => onApplyFeeUpdate(simulatedTargetFee)}
              className="w-full mt-3 py-1.5 rounded-xs bg-[#00FFF0] hover:bg-[#66fffa] text-[#0c0817] text-xs font-black uppercase tracking-wider transition-all"
            >
              Apply ${simulatedTargetFee.toLocaleString()} to Studio
            </button>
          )}
        </div>

        {/* Path 2: Value-Add Scope Expansion */}
        <div className="bg-[#0c0817] border border-[#E01EBD]/40 rounded-xs p-4 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#E01EBD] uppercase tracking-wider text-[11px]">
                Path B • Scope Expansion
              </span>
              <span className="text-[10px] bg-[#280f2e] text-[#E01EBD] px-1.5 py-0.2 rounded-xs border border-[#E01EBD]/50 font-bold">
                WIN-WIN
              </span>
            </div>

            <p className="text-[#a59ac0] text-[11px] font-sans">
              Accept the creator's ${commercials.proposedFee.toLocaleString()} fee, but request additional broadcast deliverables.
            </p>

            <div className="pt-2 border-t border-[#241740] space-y-1">
              <span className="text-[10px] text-[#8d7ea8] uppercase">Required Value-Adds</span>
              <div className="text-lg font-black text-white">
                +{additionalHoursNeeded > 0 ? `${additionalHoursNeeded} Stream Hours` : '1 Bonus Segment'}
              </div>
              <div className="text-[10px] text-[#a59ac0]">
                + Discord ping & permanent VOD rights
              </div>
            </div>
          </div>

          <div className="p-2 rounded-xs bg-[#18122B] text-[10px] text-[#00FFF0] border border-[#312154] font-sans">
            Preserves creator quote while fulfilling brand CPM goals.
          </div>
        </div>

        {/* Path 3: Performance Milestone Hybrid */}
        <div className="bg-[#0c0817] border border-[#312154] rounded-xs p-4 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#FFB800] uppercase tracking-wider text-[11px]">
                Path C • Hybrid Bonus
              </span>
              <span className="text-[10px] bg-[#28200f] text-[#FFB800] px-1.5 py-0.2 rounded-xs border border-[#FFB800]/50 font-bold">
                PERFORMANCE
              </span>
            </div>

            <p className="text-[#a59ac0] text-[11px] font-sans">
              Split the fee into a guaranteed base plus a concurrent viewership performance kicker.
            </p>

            <div className="pt-2 border-t border-[#241740] space-y-1">
              <span className="text-[10px] text-[#8d7ea8] uppercase">Split Structure</span>
              <div className="text-sm font-black text-white">
                ${Math.round(simulatedTargetFee * 0.85).toLocaleString()} Base + ${Math.round(feeDiscountRequired * 0.7).toLocaleString()} Bonus
              </div>
              <div className="text-[10px] text-[#a59ac0]">
                Triggered if peak exceeds {Math.round(stats.avgConcurrentViewers * 1.3).toLocaleString()} CCV
              </div>
            </div>
          </div>

          <div className="p-2 rounded-xs bg-[#18122B] text-[10px] text-[#a59ac0] border border-[#312154] font-sans">
            De-risks sponsor spend for new talent.
          </div>
        </div>

      </div>

      {/* Copy Ready-to-Send Negotiation Script */}
      <div className="bg-[#0c0817] p-4 rounded-xs border border-[#312154] space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#00FFF0]" />
            Agent & Agency Pitch Negotiation Script
          </span>

          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#00FFF0] border border-[#312154] text-xs font-mono transition-all"
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#00FFF0]" />
                <span className="font-bold">Script Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#00FFF0]" />
                <span>Copy Script</span>
              </>
            )}
          </button>
        </div>

        <pre className="p-3 bg-[#080510] rounded-xs border border-[#241740] text-[11px] font-mono text-[#c5badb] whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
          {negotiationEmailText}
        </pre>
      </div>

    </div>
  );
};
