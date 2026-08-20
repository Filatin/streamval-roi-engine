import React from 'react';
import { X, SlidersHorizontal, ShieldCheck, Globe, DollarSign, Tv, Zap } from 'lucide-react';
import { CATEGORY_BENCHMARKS, GEO_TIER_MULTIPLIERS, PLATFORM_CONFIG } from '../data/benchmarks';

interface BenchmarkSettingsModalProps {
  onClose: () => void;
}

export const BenchmarkSettingsModal: React.FC<BenchmarkSettingsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080512]/90 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#140e28] border border-[#312154] rounded-sm w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col my-auto text-white cyber-panel">
        
        {/* Header */}
        <div className="p-4 border-b border-[#2a1b47] flex items-center justify-between gap-3 bg-[#0f0920] sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xs bg-[#241744] text-[#00FFF0] border border-[#00FFF0]/40 flex items-center justify-center shadow-[0_0_8px_rgba(0,255,240,0.3)]">
              <SlidersHorizontal className="w-4 h-4 text-[#00FFF0]" />
            </div>
            <div>
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                INDUSTRY CPM BENCHMARKS & REFERENCE MULTIPLIERS
              </h3>
              <p className="text-[10px] font-mono text-[#a59ac0]">
                Verified fair market value CPM rates across livestream verticals and geo tiers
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

        {/* Content */}
        <div className="p-6 space-y-6 text-xs bg-[#0c0817]">
          
          {/* Category Benchmarks Table */}
          <div className="space-y-3">
            <h4 className="font-mono font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
              <Tv className="w-4 h-4 text-[#00FFF0]" />
              Category CPM Benchmarks (Tier 1 Baseline)
            </h4>

            <div className="border border-[#312154] rounded-xs overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#0f0920] text-[#a59ac0] border-b border-[#312154] font-mono text-[10px] uppercase">
                    <th className="p-3">Category / Genre</th>
                    <th className="p-3 text-right">Floor CPM</th>
                    <th className="p-3 text-right">Target CPM</th>
                    <th className="p-3 text-right">Ceiling CPM</th>
                    <th className="p-3 text-right">Chat Rate</th>
                    <th className="p-3">Audience Dynamics</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#241740] bg-[#0c0817] font-mono">
                  {Object.entries(CATEGORY_BENCHMARKS).map(([key, item]) => (
                    <tr key={key} className="hover:bg-[#181230]/60">
                      <td className="p-3 font-bold text-white">
                        {item.label}
                      </td>
                      <td className="p-3 text-right font-mono text-[#8d7ea8]">
                        ${item.baseCpmTier1.min}
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-[#00FFF0]">
                        ${item.baseCpmTier1.target}
                      </td>
                      <td className="p-3 text-right font-mono text-[#8d7ea8]">
                        ${item.baseCpmTier1.max}
                      </td>
                      <td className="p-3 text-right font-mono text-[#E01EBD]">
                        {(item.typicalEngagementRate * 100).toFixed(1)}%
                      </td>
                      <td className="p-3 text-[#a59ac0] text-[11px] font-sans">
                        {item.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Geo Tier Multipliers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-3">
              <h4 className="font-mono font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#00FFF0]" />
                Geographic Market Multipliers
              </h4>

              <div className="space-y-2">
                {Object.entries(GEO_TIER_MULTIPLIERS).map(([key, item]) => (
                  <div key={key} className="p-2.5 rounded-xs bg-[#0c0817] border border-[#2a1b47] flex items-center justify-between font-mono">
                    <div>
                      <div className="font-bold text-white text-xs">{item.label}</div>
                      <div className="text-[10px] text-[#8d7ea8] font-sans">{item.description}</div>
                    </div>
                    <span className="font-bold text-[#00FFF0] text-sm ml-2">
                      {item.multiplier}x
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Multipliers */}
            <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-3">
              <h4 className="font-mono font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
                <Tv className="w-4 h-4 text-[#E01EBD]" />
                Platform Turnover & CPM Modifiers
              </h4>

              <div className="space-y-2">
                {Object.entries(PLATFORM_CONFIG).map(([key, item]) => (
                  <div key={key} className="p-2.5 rounded-xs bg-[#0c0817] border border-[#2a1b47] flex items-center justify-between font-mono">
                    <div>
                      <div className="font-bold text-white text-xs">{item.label}</div>
                      <div className="text-[10px] text-[#8d7ea8] font-sans">
                        Turnover: {item.defaultTurnoverRate}x/hr • Rate modifier: {item.cpmModifier}x
                      </div>
                    </div>
                    <span className="font-bold text-[#E01EBD] text-sm ml-2">
                      {item.cpmModifier}x
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
