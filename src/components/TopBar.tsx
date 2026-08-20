import React from 'react';
import { 
  BarChart3, 
  Layers, 
  SlidersHorizontal, 
  FileText, 
  Sparkles,
  PlusCircle,
  HelpCircle,
  Trophy,
  Radio
} from 'lucide-react';

interface TopBarProps {
  activeTab: 'evaluator' | 'comparison' | 'roster' | 'pitch_cards' | 'benchmarks';
  setActiveTab: (tab: 'evaluator' | 'comparison' | 'roster' | 'pitch_cards' | 'benchmarks') => void;
  onNewEvaluation: () => void;
  onOpenAiAdvisor: () => void;
  rosterCount: number;
  comparisonCount?: number;
  onOpenHelp: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  setActiveTab,
  onNewEvaluation,
  onOpenAiAdvisor,
  rosterCount,
  comparisonCount = 0,
  onOpenHelp,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#120d24]/95 backdrop-blur-md border-b border-[#312154] text-[#e2d9f3]">
      {/* Top Stream Status Ticker Bar */}
      <div className="bg-[#0b0716] px-4 py-1 border-b border-[#241740] text-[10px] font-mono flex items-center justify-between text-[#8d7ea8]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[#00FFF0]">
            <span className="w-2 h-2 rounded-full bg-[#00FFF0] live-dot shadow-[0_0_8px_#00FFF0]" />
            <span className="font-bold tracking-widest uppercase">STREAMVAL ENGINE HUD</span>
          </div>
          <span className="hidden md:inline text-[#4a3a68]">|</span>
          <span className="hidden md:inline text-[#a59ac0]">BROADCAST MEDIA CPM VALUATION & REACH MATRIX</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-[#00FFF0] bg-[#1a1236] px-1.5 py-0.5 rounded-xs border border-[#37265f]">
            1080p60 • 6000kbps
          </span>
          <span className="text-[#E01EBD] font-bold">SYSTEM ACTIVE</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-15 gap-4">
          
          {/* Zone 1: Brand title (one line text element with cyber edge) */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#E01EBD] to-[#2A1A4A] border border-[#00FFF0]/60 flex items-center justify-center text-white font-black text-sm tracking-tighter shadow-[0_0_12px_rgba(224,30,189,0.4)]">
              SV
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-black tracking-tight text-white whitespace-nowrap">
                Stream<span className="text-[#00FFF0]">Val</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#22153e] text-[#00FFF0] border border-[#00FFF0]/30 whitespace-nowrap">
                ROI Matrix
              </span>
            </div>
          </div>

          {/* Zone 2: Navigation links (single line, no wrapping) */}
          <nav className="flex items-center gap-1.5 overflow-x-auto py-1">
            <button
              onClick={() => setActiveTab('evaluator')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                activeTab === 'evaluator'
                  ? 'bg-[#2A1A4A] text-[#00FFF0] border-[#00FFF0] shadow-[0_0_10px_rgba(0,255,240,0.2)]'
                  : 'bg-[#18122B] text-[#a59ac0] border-[#312154] hover:text-white hover:border-[#4c357d]'
              }`}
            >
              <BarChart3 className={`w-3.5 h-3.5 ${activeTab === 'evaluator' ? 'text-[#00FFF0]' : 'text-[#8d7ea8]'}`} />
              <span>Valuation Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('comparison')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                activeTab === 'comparison'
                  ? 'bg-[#2A1A4A] text-[#00FFF0] border-[#00FFF0] shadow-[0_0_10px_rgba(0,255,240,0.2)]'
                  : 'bg-[#18122B] text-[#a59ac0] border-[#312154] hover:text-white hover:border-[#4c357d]'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-[#E01EBD]" />
              <span>Compare Talent</span>
              <span className="ml-1 text-[10px] font-mono px-1.5 py-0.2 rounded-xs bg-[#E01EBD]/20 text-[#E01EBD] font-bold border border-[#E01EBD]/40">
                {comparisonCount}/5
              </span>
            </button>

            <button
              onClick={() => setActiveTab('roster')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                activeTab === 'roster'
                  ? 'bg-[#2A1A4A] text-[#00FFF0] border-[#00FFF0] shadow-[0_0_10px_rgba(0,255,240,0.2)]'
                  : 'bg-[#18122B] text-[#a59ac0] border-[#312154] hover:text-white hover:border-[#4c357d]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-[#00FFF0]" />
              <span>Campaign Roster</span>
              {rosterCount > 0 && (
                <span className="ml-1 text-[10px] font-mono px-1.5 py-0.2 rounded-xs bg-[#00FFF0]/20 text-[#00FFF0] font-bold border border-[#00FFF0]/40">
                  {rosterCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('pitch_cards')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                activeTab === 'pitch_cards'
                  ? 'bg-[#2A1A4A] text-[#00FFF0] border-[#00FFF0] shadow-[0_0_10px_rgba(0,255,240,0.2)]'
                  : 'bg-[#18122B] text-[#a59ac0] border-[#312154] hover:text-white hover:border-[#4c357d]'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#E01EBD]" />
              <span>Pitch Cards</span>
            </button>

            <button
              onClick={() => setActiveTab('benchmarks')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                activeTab === 'benchmarks'
                  ? 'bg-[#2A1A4A] text-[#00FFF0] border-[#00FFF0] shadow-[0_0_10px_rgba(0,255,240,0.2)]'
                  : 'bg-[#18122B] text-[#a59ac0] border-[#312154] hover:text-white hover:border-[#4c357d]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#FFB800]" />
              <span className="hidden md:inline">CPM Benchmarks</span>
              <span className="md:hidden">Benchmarks</span>
            </button>
          </nav>

          {/* Zone 3: Primary Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenAiAdvisor}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#241442] text-[#E01EBD] border border-[#E01EBD]/50 hover:bg-[#321a5c] hover:border-[#E01EBD] text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 shadow-[0_0_10px_rgba(224,30,189,0.2)]"
              title="AI Pitch & Negotiation Strategist"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E01EBD]" />
              <span className="hidden sm:inline">AI Advisor</span>
              <span className="sm:hidden">AI</span>
            </button>

            <button
              onClick={onNewEvaluation}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs bg-[#00FFF0] text-[#0c0817] hover:bg-[#66fffa] font-black text-xs uppercase tracking-wider transition-all shadow-[0_0_12px_rgba(0,255,240,0.4)] whitespace-nowrap shrink-0"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#0c0817]" />
              <span className="hidden sm:inline">New Audit</span>
              <span className="sm:hidden">Audit</span>
            </button>

            <button
              onClick={onOpenHelp}
              className="p-1.5 text-[#a59ac0] hover:text-[#00FFF0] hover:bg-[#22153e] rounded-xs border border-transparent hover:border-[#312154] transition-colors"
              title="Valuation Formula Documentation & Formulas"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
