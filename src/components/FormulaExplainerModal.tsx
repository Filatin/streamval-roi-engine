import React from 'react';
import { X, BookOpen, Calculator, CheckCircle2, Target, Users, Eye, HelpCircle, Zap } from 'lucide-react';

interface FormulaExplainerModalProps {
  onClose: () => void;
}

export const FormulaExplainerModal: React.FC<FormulaExplainerModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080512]/90 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#140e28] border border-[#312154] rounded-sm w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col my-auto text-white cyber-panel">
        
        {/* Header */}
        <div className="p-4 border-b border-[#2a1b47] flex items-center justify-between gap-3 bg-[#0f0920] sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xs bg-[#241744] text-[#00FFF0] border border-[#00FFF0]/40 flex items-center justify-center shadow-[0_0_8px_rgba(0,255,240,0.3)]">
              <Calculator className="w-4 h-4 text-[#00FFF0]" />
            </div>
            <div>
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                STREAMVAL MATHEMATICAL FRAMEWORK & VALUATION ENGINE
              </h3>
              <p className="text-[10px] font-mono text-[#a59ac0]">
                Industry-standard media buying formulas and deterministic modeling logic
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

        {/* Content Body */}
        <div className="p-6 space-y-5 text-xs text-[#c5badb] leading-relaxed bg-[#0c0817]">
          
          {/* Formula 1: Viewer Hours */}
          <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-2 font-mono">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-white text-xs flex items-center gap-1.5 uppercase">
                <Users className="w-4 h-4 text-[#00FFF0]" />
                1. Viewer Attention Hours (Hours Consumed)
              </h4>
              <span className="text-[#00FFF0] text-[10px]">Hours = ACV × Stream Duration × Activations</span>
            </div>
            <p className="text-[#a59ac0] text-[11px] font-sans">
              Total volume of live human attention consumed during the broadcast activation. For example, 2,500 average concurrent viewers (ACV) over 3 stream hours yields 7,500 viewer hours.
            </p>
          </div>

          {/* Formula 2: Projected Unique Reach */}
          <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-2 font-mono">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-white text-xs flex items-center gap-1.5 uppercase">
                <Users className="w-4 h-4 text-[#00FFF0]" />
                2. Projected Deduplicated Unique Reach
              </h4>
              <span className="text-[#00FFF0] text-[10px]">Reach = Peak + [ACV × (Duration - 1) × Turnover × 0.45]</span>
            </div>
            <p className="text-[#a59ac0] text-[11px] font-sans">
              Accounts for natural audience turnover as viewers enter and leave throughout a stream session. Based on average session retention (standard 25–45 minutes) and platform turnover coefficients (Twitch 1.8x, Kick 1.9x, TikTok 3.5x).
            </p>
          </div>

          {/* Formula 3: Total Gross Impressions */}
          <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-2 font-mono">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-white text-xs flex items-center gap-1.5 uppercase">
                <Eye className="w-4 h-4 text-[#E01EBD]" />
                3. Total Gross Impressions
              </h4>
              <span className="text-[#E01EBD] text-[10px]">Gross Imp = (Reach × Exposure Multiplier) + VOD Residual</span>
            </div>
            <p className="text-[#a59ac0] text-[11px] font-sans">
              Gross impressions include repeat exposures per viewer session (overlay logo visible throughout broadcast + automated chat bot calls fired every 15–20 minutes) plus 15%–40% residual VOD impressions on past broadcasts.
            </p>
          </div>

          {/* Formula 4: Expected CPM */}
          <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-2 font-mono">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-white text-xs flex items-center gap-1.5 uppercase">
                <Target className="w-4 h-4 text-[#00FFF0]" />
                4. Cost Per Mille (Expected CPM)
              </h4>
              <span className="text-[#00FFF0] text-[10px]">CPM = (Proposed Fee ÷ Gross Impressions) × 1,000</span>
            </div>
            <p className="text-[#a59ac0] text-[11px] font-sans">
              The primary media benchmark across digital advertising. Allows direct apples-to-apples comparison against YouTube pre-roll, Meta video ads, and esports broadcast sponsorships.
            </p>
          </div>

          {/* Formula 5: Cost Per Engaged Viewer */}
          <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-2 font-mono">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-white text-xs flex items-center gap-1.5 uppercase">
                <CheckCircle2 className="w-4 h-4 text-[#FFB800]" />
                5. Cost Per Engaged Chatter (CPEV)
              </h4>
              <span className="text-[#FFB800] text-[10px]">CPEV = Proposed Fee ÷ Active Chatters</span>
            </div>
            <p className="text-[#a59ac0] text-[11px] font-sans">
              Measures efficiency specifically for high-intent audience members who actively interact in chat, click pinned bot links, or participate in live community challenges (typical benchmark: 5%–12% of unique reach).
            </p>
          </div>

          {/* Verdict Thresholds with Gamer Health Bar Style */}
          <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-3 font-mono">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              TRAFFIC LIGHT VERDICT BENCHMARKS
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xs bg-[#0f242e] border border-[#00FFF0]/40 text-[#00FFF0] space-y-1">
                <div className="font-bold text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-[1px] bg-[#00FFF0] shadow-[0_0_6px_#00FFF0]"></span> GREEN (HIGH ROI)
                </div>
                <p className="text-[10px] text-[#a5e8e4] font-sans">
                  Actual CPM $\le$ Target Max CPM and within fair market valuation range. Immediate buy recommendation.
                </p>
              </div>

              <div className="p-3 rounded-xs bg-[#28200f] border border-[#FFB800]/40 text-[#FFB800] space-y-1">
                <div className="font-bold text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-[1px] bg-[#FFB800] shadow-[0_0_6px_#FFB800]"></span> YELLOW (FAIR MARKET)
                </div>
                <p className="text-[10px] text-[#ebd5a5] font-sans">
                  Actual CPM is within 100%–125% of baseline. Negotiable or require extra inventory deliverables.
                </p>
              </div>

              <div className="p-3 rounded-xs bg-[#280f2e] border border-[#E01EBD]/40 text-[#E01EBD] space-y-1">
                <div className="font-bold text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-[1px] bg-[#E01EBD] shadow-[0_0_6px_#E01EBD]"></span> RED (OVERPRICED)
                </div>
                <p className="text-[10px] text-[#e8a5db] font-sans">
                  Actual CPM &gt; 125% of target benchmark. Counter-offer required before client presentation.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
