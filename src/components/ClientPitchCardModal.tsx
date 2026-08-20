import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Users, 
  Eye, 
  Clock, 
  Target, 
  Tv, 
  FileText, 
  Lock, 
  Globe,
  DollarSign,
  Zap,
  Activity
} from 'lucide-react';
import { StreamerEvaluation } from '../types/streamer';

interface ClientPitchCardModalProps {
  evaluation: StreamerEvaluation;
  onClose: () => void;
}

export const ClientPitchCardModal: React.FC<ClientPitchCardModalProps> = ({
  evaluation,
  onClose,
}) => {
  const [viewMode, setViewMode] = useState<'client' | 'agency'>('client');
  const [copied, setCopied] = useState(false);

  const { profile, stats, commercials, metrics } = evaluation;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPitchBrief = () => {
    const pitchText = `[STREAMVAL SPONSORSHIP PROPOSAL ONE-SHEET: ${profile.name.toUpperCase()}]
Platform: ${profile.platform.toUpperCase()} | Category: ${profile.category.replace('_', ' ').toUpperCase()}
Audience Geo: ${profile.geoTier.toUpperCase()}

CAMPAIGN OVERVIEW & DELIVERABLES:
• Creator Investment: $${commercials.proposedFee.toLocaleString()}
• Guaranteed Air-Time: ${stats.streamHoursPerActivation} hrs × ${stats.numberOfStreams} streams (${stats.streamHoursPerActivation * stats.numberOfStreams}h total)
• Average Concurrent Viewers (ACV): ${stats.avgConcurrentViewers.toLocaleString()}
• Peak Concurrency: ${stats.peakViewers.toLocaleString()}

PROJECTED AUDIENCE REACH & IMPACT:
• Deduplicated Unique Reach: ~${metrics.projectedUniqueReach.toLocaleString()} viewers
• Total Gross Impressions: ${metrics.totalGrossImpressions.toLocaleString()} (Live + VOD residual)
• Cost Per Mille (CPM): $${metrics.expectedCpm.toFixed(2)}
• Total Viewer Attention: ${metrics.viewerHours.toLocaleString()} hours watched
• Active Engaged Chatters: ~${metrics.estimatedEngagedViewers.toLocaleString()} (${stats.chatActivityRatePercent}% participation rate)

INCLUDED ASSETS:
${commercials.deliverables.filter(d => d.included).map(d => `• ${d.name}`).join('\n')}

COMPLIANCE & BRAND SAFETY:
• Verified live broadcast disclosure (#ad / #sponsored)
• 30-Day VOD archive retention
• Dedicated tracking link via pinned bot & overlay integration`;

    navigator.clipboard.writeText(pitchText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080512]/90 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#140e28] border border-[#312154] rounded-sm w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col my-auto cyber-panel">
        
        {/* Modal Top Action Bar */}
        <div className="p-4 border-b border-[#2a1b47] flex items-center justify-between gap-3 bg-[#0f0920] sticky top-0 z-20">
          
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00FFF0] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#00FFF0]" />
              TALENT ONE-SHEET PITCH CARD
            </span>

            {/* Toggle Mode: Client-Facing vs Internal Agency */}
            <div className="flex items-center bg-[#0c0817] rounded-xs p-0.5 border border-[#312154]">
              <button
                type="button"
                onClick={() => setViewMode('client')}
                className={`px-2.5 py-1 rounded-xs text-xs font-mono font-bold transition-all uppercase ${
                  viewMode === 'client'
                    ? 'bg-[#00FFF0] text-[#0c0817] shadow-sm'
                    : 'text-[#a59ac0] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-1">
                  <Globe className="w-3 h-3" />
                  Client Mode
                </span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('agency')}
                className={`px-2.5 py-1 rounded-xs text-xs font-mono font-bold transition-all uppercase ${
                  viewMode === 'agency'
                    ? 'bg-[#E01EBD] text-white shadow-sm'
                    : 'text-[#a59ac0] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Agency Mode
                </span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyPitchBrief}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#e2d9f3] border border-[#312154] text-xs font-mono transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00FFF0]" />
                  <span className="text-[#00FFF0] font-bold">Copied HUD</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#a59ac0]" />
                  <span>Copy Brief</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#00FFF0] border border-[#312154] text-xs font-mono transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-[#00FFF0]" />
              <span>Print PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xs text-[#8d7ea8] hover:text-[#E01EBD] hover:bg-[#18122B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Printable Pitch Sheet Content */}
        <div className="p-6 space-y-6 bg-[#0c0817] text-white" id="pitch-sheet-printable">
          
          {/* Header Card */}
          <div className="bg-[#140e28] border border-[#312154] rounded-xs p-6 space-y-4 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#241744] text-[#00FFF0] border border-[#00FFF0]/40">
                    {profile.platform} Broadcast Partner
                  </span>
                  <span className="text-[10px] font-mono text-[#a59ac0] bg-[#0c0817] px-2 py-0.5 rounded-xs border border-[#312154] uppercase">
                    Tier 1 {profile.category.replace('_', ' ')}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">
                  {profile.name}
                </h1>
                <p className="text-xs font-mono text-[#a59ac0]">
                  Official Media Kit & Sponsorship Efficiency Dossier • {profile.handle}
                </p>
              </div>

              <div className="text-left sm:text-right font-mono bg-[#0c0817] p-3 rounded-xs border border-[#312154] shrink-0">
                <span className="text-[10px] text-[#8d7ea8] uppercase block">Total Package Investment</span>
                <span className="text-2xl font-black text-[#00FFF0] block">
                  ${commercials.proposedFee.toLocaleString()}
                </span>
                <span className="text-[10px] text-[#a59ac0] block">
                  {stats.numberOfStreams} Sponsored Broadcasts ({stats.streamHoursPerActivation * stats.numberOfStreams} Total Hours)
                </span>
              </div>
            </div>

            {/* Agency Mode Margin Banner */}
            {viewMode === 'agency' && (
              <div className="p-3 bg-[#280f2e] border border-[#E01EBD]/50 rounded-xs text-xs font-mono flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#E01EBD]" />
                  <span className="text-white font-bold">INTERNAL AGENCY AUDIT:</span>
                  <span className="text-[#a59ac0]">Efficiency Score: {metrics.efficiencyScore}/100</span>
                </div>
                <span className="font-bold text-[#00FFF0]">
                  Fair Market Target: ${metrics.fairMarketValueTarget.toLocaleString()}
                </span>
              </div>
            )}
          </div>

          {/* 4 Core Hero Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-1">
              <span className="text-[10px] font-mono uppercase text-[#a59ac0]">Deduplicated Unique Reach</span>
              <div className="text-2xl font-black font-mono text-[#00FFF0]">
                ~{metrics.projectedUniqueReach.toLocaleString()}
              </div>
              <div className="text-[10px] font-mono text-[#8d7ea8]">
                Unique targeted viewers
              </div>
            </div>

            <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-1">
              <span className="text-[10px] font-mono uppercase text-[#a59ac0]">Effective Campaign CPM</span>
              <div className="text-2xl font-black font-mono text-white">
                ${metrics.expectedCpm.toFixed(2)}
              </div>
              <div className="text-[10px] font-mono text-[#8d7ea8]">
                {metrics.totalGrossImpressions.toLocaleString()} Gross Impressions
              </div>
            </div>

            <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-1">
              <span className="text-[10px] font-mono uppercase text-[#a59ac0]">Average Concurrency</span>
              <div className="text-2xl font-black font-mono text-white">
                {stats.avgConcurrentViewers.toLocaleString()}
              </div>
              <div className="text-[10px] font-mono text-[#8d7ea8]">
                Peak {stats.peakViewers.toLocaleString()} CCV
              </div>
            </div>

            <div className="bg-[#140e28] p-4 rounded-xs border border-[#312154] space-y-1">
              <span className="text-[10px] font-mono uppercase text-[#a59ac0]">Total Attention Consumed</span>
              <div className="text-2xl font-black font-mono text-[#E01EBD]">
                {metrics.viewerHours.toLocaleString()} hrs
              </div>
              <div className="text-[10px] font-mono text-[#8d7ea8]">
                ~{metrics.estimatedEngagedViewers.toLocaleString()} active chatters
              </div>
            </div>

          </div>

          {/* Included Campaign Deliverables */}
          <div className="bg-[#140e28] border border-[#312154] rounded-xs p-5 space-y-3">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#00FFF0]" />
              Contracted Campaign Deliverables & Media Package
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {commercials.deliverables
                .filter((d) => d.included)
                .map((d) => (
                  <div
                    key={d.id}
                    className="p-3 bg-[#0c0817] border border-[#312154] rounded-xs flex items-start gap-2.5 font-mono"
                  >
                    <Check className="w-4 h-4 text-[#00FFF0] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-white">{d.name}</div>
                      <div className="text-[10px] text-[#8d7ea8] font-sans mt-0.5">{d.description}</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Compliance & Safety Guarantee */}
          <div className="bg-[#140e28] border border-[#312154] rounded-xs p-5 space-y-2">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00FFF0]" />
              Verification, Brand Safety & Reporting Protocols
            </h3>
            <ul className="text-xs text-[#a59ac0] space-y-1 list-disc list-inside font-sans">
              <li>100% Guaranteed broadcast duration with verified VOD post-stream archiving for 30 days.</li>
              <li>FTC-compliant live verbal and visual sponsorship disclosures.</li>
              <li>Comprehensive post-campaign analytics report including minute-by-minute concurrent audience retention graphs and link-click telemetry.</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};
