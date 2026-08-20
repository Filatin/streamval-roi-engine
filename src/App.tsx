import React, { useState, useEffect } from 'react';
import { 
  CampaignCommercials, 
  PerformanceStats, 
  StreamerEvaluation, 
  StreamerProfile 
} from './types/streamer';
import { 
  DEFAULT_DELIVERABLES, 
  PRESET_STREAMERS 
} from './data/benchmarks';
import { calculateCampaignEfficiency } from './utils/formulas';
import { TopBar } from './components/TopBar';
import { StreamerForm } from './components/StreamerForm';
import { EfficiencySummaryCard } from './components/EfficiencySummaryCard';
import { CounterOfferCalculator } from './components/CounterOfferCalculator';
import { SideBySideComparisonTable } from './components/SideBySideComparisonTable';
import { MultiStreamerComparison } from './components/MultiStreamerComparison';
import { ClientPitchCardModal } from './components/ClientPitchCardModal';
import { AIPitchAdvisor } from './components/AIPitchAdvisor';
import { FormulaExplainerModal } from './components/FormulaExplainerModal';
import { BenchmarkSettingsModal } from './components/BenchmarkSettingsModal';
import { 
  Plus, 
  Sparkles, 
  FileText, 
  Layers, 
  BarChart3, 
  SlidersHorizontal,
  Zap,
  Trophy,
  ArrowRight,
  CheckCircle2,
  Radio,
  Target
} from 'lucide-react';

const STORAGE_KEY_ROSTER = 'streamval_campaign_roster_v1';
const STORAGE_KEY_COMPARISON = 'streamval_comparison_list_v1';
const STORAGE_KEY_CURRENT = 'streamval_current_eval_v1';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'evaluator' | 'comparison' | 'roster' | 'pitch_cards' | 'benchmarks'>('evaluator');

  // Modals
  const [showPitchModal, setShowPitchModal] = useState(false);
  const [showAiAdvisorModal, setShowAiAdvisorModal] = useState(false);
  const [showFormulaModal, setShowFormulaModal] = useState(false);
  const [showBenchmarkModal, setShowBenchmarkModal] = useState(false);
  const [activeModalEvaluation, setActiveModalEvaluation] = useState<StreamerEvaluation | null>(null);

  // Active Streamer Profile State
  const [profile, setProfile] = useState<StreamerProfile>(() => {
    const defaultPreset = PRESET_STREAMERS[0];
    return {
      id: 'current',
      name: defaultPreset.profile.name,
      handle: defaultPreset.profile.handle,
      platform: defaultPreset.profile.platform,
      category: defaultPreset.profile.category,
      geoTier: defaultPreset.profile.geoTier,
    };
  });

  // Performance Stats State
  const [stats, setStats] = useState<PerformanceStats>(() => {
    const defaultPreset = PRESET_STREAMERS[0];
    return {
      avgConcurrentViewers: defaultPreset.stats.avgConcurrentViewers,
      peakViewers: defaultPreset.stats.peakViewers,
      streamHoursPerActivation: defaultPreset.stats.streamHoursPerActivation,
      numberOfStreams: defaultPreset.stats.numberOfStreams,
      averageSessionDurationMinutes: defaultPreset.stats.averageSessionDurationMinutes,
      chatActivityRatePercent: defaultPreset.stats.chatActivityRatePercent,
      vodViewershipMultiplierPercent: defaultPreset.stats.vodViewershipMultiplierPercent,
    };
  });

  // Commercials State
  const [commercials, setCommercials] = useState<CampaignCommercials>(() => {
    const defaultPreset = PRESET_STREAMERS[0];
    const deliverables = DEFAULT_DELIVERABLES.map(d => ({
      ...d,
      included: defaultPreset.commercials.deliverableIds.includes(d.id),
    }));
    return {
      proposedFee: defaultPreset.commercials.proposedFee,
      targetMaxCpm: defaultPreset.commercials.targetMaxCpm,
      currency: 'USD',
      deliverables,
      exclusivityDays: defaultPreset.commercials.exclusivityDays,
    };
  });

  // Saved Campaign Roster
  const [roster, setRoster] = useState<StreamerEvaluation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ROSTER);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    // Seed initial roster with 2 presets for instant discovery
    const initialRoster: StreamerEvaluation[] = [0, 1].map(idx => {
      const p = PRESET_STREAMERS[idx];
      const pProfile: StreamerProfile = {
        id: `preset-${idx}`,
        name: p.profile.name,
        handle: p.profile.handle,
        platform: p.profile.platform,
        category: p.profile.category,
        geoTier: p.profile.geoTier,
      };
      const pStats: PerformanceStats = { ...p.stats };
      const pComm: CampaignCommercials = {
        proposedFee: p.commercials.proposedFee,
        targetMaxCpm: p.commercials.targetMaxCpm,
        currency: 'USD',
        deliverables: DEFAULT_DELIVERABLES.map(d => ({
          ...d,
          included: p.commercials.deliverableIds.includes(d.id),
        })),
        exclusivityDays: p.commercials.exclusivityDays,
      };
      const pMetrics = calculateCampaignEfficiency(pProfile, pStats, pComm);
      return {
        id: `eval-${Date.now()}-${idx}`,
        profile: pProfile,
        stats: pStats,
        commercials: pComm,
        metrics: pMetrics,
        createdAt: new Date().toISOString(),
      };
    });
    return initialRoster;
  });

  // Comparison List State (Up to 5 creators side-by-side)
  const [comparisonList, setComparisonList] = useState<StreamerEvaluation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COMPARISON);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    // Seed initial comparison list with 3 diverse preset creators
    const initialComparison: StreamerEvaluation[] = [0, 1, 2].map((idx) => {
      const p = PRESET_STREAMERS[idx];
      const pProfile: StreamerProfile = {
        id: `comp-seed-${idx}`,
        name: p.profile.name,
        handle: p.profile.handle,
        platform: p.profile.platform,
        category: p.profile.category,
        geoTier: p.profile.geoTier,
      };
      const pStats: PerformanceStats = { ...p.stats };
      const pComm: CampaignCommercials = {
        proposedFee: p.commercials.proposedFee,
        targetMaxCpm: p.commercials.targetMaxCpm,
        currency: 'USD',
        deliverables: DEFAULT_DELIVERABLES.map(d => ({
          ...d,
          included: p.commercials.deliverableIds.includes(d.id),
        })),
        exclusivityDays: p.commercials.exclusivityDays,
      };
      const pMetrics = calculateCampaignEfficiency(pProfile, pStats, pComm);
      return {
        id: `comp-init-${idx}`,
        profile: pProfile,
        stats: pStats,
        commercials: pComm,
        metrics: pMetrics,
        createdAt: new Date().toISOString(),
      };
    });
    return initialComparison;
  });

  // Persist Roster
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ROSTER, JSON.stringify(roster));
    } catch {
      // ignore
    }
  }, [roster]);

  // Persist Comparison List
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COMPARISON, JSON.stringify(comparisonList));
    } catch {
      // ignore
    }
  }, [comparisonList]);

  // Reactive Calculations on active input changes
  const currentMetrics = calculateCampaignEfficiency(profile, stats, commercials);
  const currentEvaluation: StreamerEvaluation = {
    id: profile.id || 'current',
    profile,
    stats,
    commercials,
    metrics: currentMetrics,
    createdAt: new Date().toISOString(),
  };

  // Form Handlers
  const handleProfileChange = (updates: Partial<StreamerProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const handleStatsChange = (updates: Partial<PerformanceStats>) => {
    setStats(prev => ({ ...prev, ...updates }));
  };

  const handleCommercialsChange = (updates: Partial<CampaignCommercials>) => {
    setCommercials(prev => ({ ...prev, ...updates }));
  };

  const handleLoadPreset = (presetIndex: number) => {
    const preset = PRESET_STREAMERS[presetIndex];
    if (!preset) return;

    setProfile({
      id: `eval-${Date.now()}`,
      name: preset.profile.name,
      handle: preset.profile.handle,
      platform: preset.profile.platform,
      category: preset.profile.category,
      geoTier: preset.profile.geoTier,
    });

    setStats({
      avgConcurrentViewers: preset.stats.avgConcurrentViewers,
      peakViewers: preset.stats.peakViewers,
      streamHoursPerActivation: preset.stats.streamHoursPerActivation,
      numberOfStreams: preset.stats.numberOfStreams,
      averageSessionDurationMinutes: preset.stats.averageSessionDurationMinutes,
      chatActivityRatePercent: preset.stats.chatActivityRatePercent,
      vodViewershipMultiplierPercent: preset.stats.vodViewershipMultiplierPercent,
    });

    const deliverables = DEFAULT_DELIVERABLES.map(d => ({
      ...d,
      included: preset.commercials.deliverableIds.includes(d.id),
    }));

    setCommercials({
      proposedFee: preset.commercials.proposedFee,
      targetMaxCpm: preset.commercials.targetMaxCpm,
      currency: 'USD',
      deliverables,
      exclusivityDays: preset.commercials.exclusivityDays,
    });
  };

  const handleNewEvaluation = () => {
    setProfile({
      id: `eval-${Date.now()}`,
      name: '',
      handle: '',
      platform: 'twitch',
      category: 'fps_shooter',
      geoTier: 'tier_1',
    });

    setStats({
      avgConcurrentViewers: 1500,
      peakViewers: 2800,
      streamHoursPerActivation: 2,
      numberOfStreams: 1,
      averageSessionDurationMinutes: 30,
      chatActivityRatePercent: 7,
      vodViewershipMultiplierPercent: 20,
    });

    setCommercials({
      proposedFee: 1500,
      targetMaxCpm: 25,
      currency: 'USD',
      deliverables: DEFAULT_DELIVERABLES.map(d => ({
        ...d,
        included: ['stream_segment', 'overlay_logo', 'bot_commands', 'stream_title', 'vod_archive_30d'].includes(d.id),
      })),
      exclusivityDays: 0,
    });

    setActiveTab('evaluator');
  };

  const handleAddToRoster = () => {
    const newEval: StreamerEvaluation = {
      ...currentEvaluation,
      id: `eval-${Date.now()}`,
    };
    setRoster(prev => [newEval, ...prev]);
  };

  const handleRemoveFromRoster = (id: string) => {
    setRoster(prev => prev.filter(item => item.id !== id));
  };

  // Add Current Evaluated Streamer to Comparison List (Up to 5 creators)
  const handleAddCurrentToComparison = () => {
    if (comparisonList.length >= 5) {
      alert('Comparison table has reached the maximum of 5 creators. Please remove a creator to add a new one.');
      return;
    }

    const alreadyExistsIndex = comparisonList.findIndex(
      e => e.profile.name === profile.name && e.commercials.proposedFee === commercials.proposedFee
    );

    const newEval: StreamerEvaluation = {
      ...currentEvaluation,
      id: `comp-${Date.now()}`,
    };

    if (alreadyExistsIndex >= 0) {
      // Update existing item with latest reactive state
      const updated = [...comparisonList];
      updated[alreadyExistsIndex] = newEval;
      setComparisonList(updated);
    } else {
      setComparisonList(prev => [...prev, newEval]);
    }
  };

  const handleRemoveFromComparison = (id: string) => {
    setComparisonList(prev => prev.filter(c => c.id !== id));
  };

  const handleClearComparison = () => {
    setComparisonList([]);
  };

  const handleAddPresetToComparison = (presetIndex: number) => {
    if (comparisonList.length >= 5) return;
    const p = PRESET_STREAMERS[presetIndex % PRESET_STREAMERS.length];
    if (!p) return;

    const pProfile: StreamerProfile = {
      id: `preset-comp-${Date.now()}-${presetIndex}`,
      name: p.profile.name,
      handle: p.profile.handle,
      platform: p.profile.platform,
      category: p.profile.category,
      geoTier: p.profile.geoTier,
    };
    const pStats: PerformanceStats = { ...p.stats };
    const pComm: CampaignCommercials = {
      proposedFee: p.commercials.proposedFee,
      targetMaxCpm: p.commercials.targetMaxCpm,
      currency: 'USD',
      deliverables: DEFAULT_DELIVERABLES.map(d => ({
        ...d,
        included: p.commercials.deliverableIds.includes(d.id),
      })),
      exclusivityDays: p.commercials.exclusivityDays,
    };
    const pMetrics = calculateCampaignEfficiency(pProfile, pStats, pComm);
    const newEval: StreamerEvaluation = {
      id: `comp-${Date.now()}-${presetIndex}`,
      profile: pProfile,
      stats: pStats,
      commercials: pComm,
      metrics: pMetrics,
      createdAt: new Date().toISOString(),
    };

    setComparisonList(prev => [...prev, newEval]);
  };

  const handleSelectForEdit = (evaluation: StreamerEvaluation) => {
    setProfile(evaluation.profile);
    setStats(evaluation.stats);
    setCommercials(evaluation.commercials);
    setActiveTab('evaluator');
  };

  const handleOpenPitchModal = (evalItem?: StreamerEvaluation) => {
    setActiveModalEvaluation(evalItem || currentEvaluation);
    setShowPitchModal(true);
  };

  const handleOpenAiAdvisor = (evalItem?: StreamerEvaluation) => {
    setActiveModalEvaluation(evalItem || currentEvaluation);
    setShowAiAdvisorModal(true);
  };

  const isCurrentInRoster = roster.some(
    e => e.profile.name === profile.name && e.commercials.proposedFee === commercials.proposedFee
  );

  const isCurrentInComparison = comparisonList.some(
    e => e.profile.name === profile.name && e.commercials.proposedFee === commercials.proposedFee
  );

  return (
    <div className="min-h-screen bg-[#0c0817] text-[#e2d9f3] flex flex-col font-sans selection:bg-[#00FFF0] selection:text-[#0c0817]">
      
      {/* Top Bar Navigation */}
      <TopBar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === 'benchmarks') {
            setShowBenchmarkModal(true);
          } else {
            setActiveTab(tab);
          }
        }}
        onNewEvaluation={handleNewEvaluation}
        onOpenAiAdvisor={() => handleOpenAiAdvisor()}
        rosterCount={roster.length}
        comparisonCount={comparisonList.length}
        onOpenHelp={() => setShowFormulaModal(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        
        {/* VIEW 1: Valuation Studio (Primary) */}
        {activeTab === 'evaluator' && (
          <div className="space-y-8">
            
            {/* Title & Quick Context */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight flex items-center gap-2">
                  <Target className="w-6 h-6 text-[#00FFF0]" />
                  Campaign ROI & Media Valuation Studio
                </h1>
                <p className="text-xs sm:text-sm text-[#a59ac0] mt-0.5 font-sans">
                  Standardized formulaic reach calculations, benchmark CPM analysis, and traffic light fair market ROI verdict.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('comparison')}
                  className="px-3.5 py-1.5 rounded-xs bg-[#18122B] text-[#00FFF0] border border-[#00FFF0]/40 text-xs font-mono font-bold hover:bg-[#241740] transition-colors flex items-center gap-1.5 shadow-[0_0_8px_rgba(0,255,240,0.2)] uppercase"
                >
                  <Trophy className="w-3.5 h-3.5 text-[#00FFF0]" />
                  <span>Compare Talent ({comparisonList.length}/5)</span>
                </button>

                <button
                  onClick={() => setShowFormulaModal(true)}
                  className="px-3 py-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#a59ac0] hover:text-white border border-[#312154] text-xs font-mono transition-colors"
                >
                  Formula Math
                </button>
              </div>
            </div>

            {/* 2-Column Responsive Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Reactive Performance & Commercial Inputs (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <StreamerForm
                  profile={profile}
                  stats={stats}
                  commercials={commercials}
                  onProfileChange={handleProfileChange}
                  onStatsChange={handleStatsChange}
                  onCommercialsChange={handleCommercialsChange}
                  onLoadPreset={handleLoadPreset}
                />
              </div>

              {/* Right Column: Standardized Efficiency Summary Card (5 cols sticky) */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-20">
                <EfficiencySummaryCard
                  evaluation={currentEvaluation}
                  onOpenPitchCard={() => handleOpenPitchModal(currentEvaluation)}
                  onOpenAiAdvisor={() => handleOpenAiAdvisor(currentEvaluation)}
                  onOpenCounterOfferTool={() => {
                    const el = document.getElementById('counter-offer-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  onAddToRoster={handleAddToRoster}
                  isSavedInRoster={isCurrentInRoster}
                  onAddToComparison={handleAddCurrentToComparison}
                  isInComparison={isCurrentInComparison}
                  comparisonCount={comparisonList.length}
                  onViewComparison={() => setActiveTab('comparison')}
                />
              </div>

            </div>

            {/* Counter-Offer Modeler Section */}
            <div id="counter-offer-section" className="pt-4">
              <CounterOfferCalculator
                evaluation={currentEvaluation}
                onApplyFeeUpdate={(newFee) => {
                  setCommercials(prev => ({ ...prev, proposedFee: newFee }));
                }}
              />
            </div>

            {/* In-Page Summary Comparison Table Preview (Integrated for fast evaluation) */}
            <div className="pt-4">
              <SideBySideComparisonTable
                comparisonList={comparisonList}
                currentEvaluation={currentEvaluation}
                onAddCurrentToComparison={handleAddCurrentToComparison}
                onRemoveFromComparison={handleRemoveFromComparison}
                onClearComparison={handleClearComparison}
                onSelectForEdit={handleSelectForEdit}
                onOpenPitchCard={(e) => handleOpenPitchModal(e)}
                onOpenCounterOffer={(e) => {
                  handleSelectForEdit(e);
                  setTimeout(() => {
                    const el = document.getElementById('counter-offer-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }, 50);
                }}
                onAddPresetToComparison={handleAddPresetToComparison}
              />
            </div>

          </div>
        )}

        {/* VIEW 2: Dedicated Side-by-Side Talent Comparison Table */}
        {activeTab === 'comparison' && (
          <div className="space-y-6">
            <SideBySideComparisonTable
              comparisonList={comparisonList}
              currentEvaluation={currentEvaluation}
              onAddCurrentToComparison={handleAddCurrentToComparison}
              onRemoveFromComparison={handleRemoveFromComparison}
              onClearComparison={handleClearComparison}
              onSelectForEdit={handleSelectForEdit}
              onOpenPitchCard={(e) => handleOpenPitchModal(e)}
              onOpenCounterOffer={(e) => {
                handleSelectForEdit(e);
                setActiveTab('evaluator');
                setTimeout(() => {
                  const el = document.getElementById('counter-offer-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }, 50);
              }}
              onAddPresetToComparison={handleAddPresetToComparison}
            />
          </div>
        )}

        {/* VIEW 3: Campaign Roster & Comparison Matrix */}
        {activeTab === 'roster' && (
          <MultiStreamerComparison
            roster={roster}
            onRemoveFromRoster={handleRemoveFromRoster}
            onSelectForEdit={handleSelectForEdit}
            onAddNewToRoster={handleNewEvaluation}
            onOpenPitchCard={(e) => handleOpenPitchModal(e)}
          />
        )}

        {/* VIEW 4: Pitch Cards Catalog View */}
        {activeTab === 'pitch_cards' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white font-mono tracking-tight">
                  Client-Ready Pitch Cards & Media Summaries
                </h2>
                <p className="text-xs text-[#a59ac0]">
                  Standardized sponsor one-sheets ready for agency presentations and client decks.
                </p>
              </div>

              <button
                onClick={handleNewEvaluation}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs bg-[#00FFF0] hover:bg-[#66fffa] text-[#0c0817] text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-[0_0_10px_rgba(0,255,240,0.4)]"
              >
                <Plus className="w-3.5 h-3.5 text-[#0c0817]" />
                <span>New Evaluation</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              
              {/* Active Current Card */}
              <div className="bg-[#140e28] border border-[#00FFF0]/40 rounded-xs p-5 space-y-4 transition-all flex flex-col justify-between cyber-panel">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-[#0f242e] text-[#00FFF0] border border-[#00FFF0]/50">
                      Active In Studio
                    </span>
                    <span className="font-mono font-black text-white text-base">
                      ${commercials.proposedFee.toLocaleString()}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-mono truncate">
                    {profile.name || 'Current Streamer'}
                  </h3>
                  <div className="text-xs text-[#a59ac0] font-mono">
                    {profile.handle || '@handle'} • <span className="text-[#00FFF0] uppercase">{profile.platform}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-mono">
                    <div className="bg-[#0c0817] p-2 rounded-xs border border-[#312154]">
                      <span className="text-[10px] text-[#8d7ea8] block uppercase">Unique Reach</span>
                      <span className="font-bold text-[#00FFF0]">
                        {currentMetrics.projectedUniqueReach.toLocaleString()}
                      </span>
                    </div>
                    <div className="bg-[#0c0817] p-2 rounded-xs border border-[#312154]">
                      <span className="text-[10px] text-[#8d7ea8] block uppercase">Expected CPM</span>
                      <span className="font-bold text-white">
                        ${currentMetrics.expectedCpm.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#2a1b47] flex items-center justify-between gap-2 font-mono">
                  <button
                    onClick={() => handleOpenPitchModal(currentEvaluation)}
                    className="flex-1 py-1.5 px-3 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#00FFF0] text-xs font-bold uppercase tracking-wider transition-colors text-center border border-[#312154]"
                  >
                    View One-Sheet
                  </button>
                  <button
                    onClick={() => handleOpenAiAdvisor(currentEvaluation)}
                    className="p-1.5 rounded-xs bg-[#241442] hover:bg-[#341a5f] text-[#E01EBD] border border-[#E01EBD]/40 transition-colors"
                    title="AI Pitch Advisor"
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Roster Cards */}
              {roster.map((evalItem) => (
                <div 
                  key={evalItem.id} 
                  className="bg-[#140e28] border border-[#312154] rounded-xs p-5 space-y-4 transition-all flex flex-col justify-between cyber-panel"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs border ${
                        evalItem.metrics.verdict === 'GREEN'
                          ? 'bg-[#0f242e] text-[#00FFF0] border-[#00FFF0]/50'
                          : evalItem.metrics.verdict === 'YELLOW'
                          ? 'bg-[#28200f] text-[#FFB800] border-[#FFB800]/50'
                          : 'bg-[#280f2e] text-[#E01EBD] border-[#E01EBD]/50'
                      }`}>
                        {evalItem.metrics.verdict} ({evalItem.metrics.efficiencyScore}/100)
                      </span>
                      <span className="font-mono font-black text-white text-base">
                        ${evalItem.commercials.proposedFee.toLocaleString()}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white font-mono truncate">
                      {evalItem.profile.name}
                    </h3>
                    <div className="text-xs text-[#a59ac0] font-mono">
                      {evalItem.profile.handle} • <span className="text-[#00FFF0] uppercase">{evalItem.profile.platform}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-mono">
                      <div className="bg-[#0c0817] p-2 rounded-xs border border-[#312154]">
                        <span className="text-[10px] text-[#8d7ea8] block uppercase">Unique Reach</span>
                        <span className="font-bold text-[#00FFF0]">
                          {evalItem.metrics.projectedUniqueReach.toLocaleString()}
                        </span>
                      </div>
                      <div className="bg-[#0c0817] p-2 rounded-xs border border-[#312154]">
                        <span className="text-[10px] text-[#8d7ea8] block uppercase">Expected CPM</span>
                        <span className="font-bold text-white">
                          ${evalItem.metrics.expectedCpm.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#2a1b47] flex items-center justify-between gap-2 font-mono">
                    <button
                      onClick={() => handleOpenPitchModal(evalItem)}
                      className="flex-1 py-1.5 px-3 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#e2d9f3] text-xs font-bold uppercase tracking-wider transition-colors text-center border border-[#312154]"
                    >
                      One-Sheet
                    </button>
                    <button
                      onClick={() => handleSelectForEdit(evalItem)}
                      className="p-1.5 rounded-xs bg-[#18122B] hover:bg-[#241740] text-[#00FFF0] border border-[#312154] transition-colors"
                      title="Edit in Studio"
                    >
                      <BarChart3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleOpenAiAdvisor(evalItem)}
                      className="p-1.5 rounded-xs bg-[#241442] hover:bg-[#341a5f] text-[#E01EBD] border border-[#E01EBD]/40 transition-colors"
                      title="AI Strategy"
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-[#312154] bg-[#0c0817] py-6 text-xs text-[#8d7ea8] font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white uppercase tracking-wider">StreamVal HUD</span>
            <span>—</span>
            <span>Standardized Streamer Campaign ROI & Media Valuation Engine</span>
          </div>

          <div className="flex items-center gap-4 text-[#a59ac0]">
            <button 
              onClick={() => setShowFormulaModal(true)}
              className="hover:text-[#00FFF0] transition-colors uppercase"
            >
              Formulaic Mathematics
            </button>
            <button 
              onClick={() => setShowBenchmarkModal(true)}
              className="hover:text-[#00FFF0] transition-colors uppercase"
            >
              Category CPM Rates
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showPitchModal && activeModalEvaluation && (
        <ClientPitchCardModal
          evaluation={activeModalEvaluation}
          onClose={() => setShowPitchModal(false)}
        />
      )}

      {showAiAdvisorModal && activeModalEvaluation && (
        <AIPitchAdvisor
          evaluation={activeModalEvaluation}
          onClose={() => setShowAiAdvisorModal(false)}
        />
      )}

      {showFormulaModal && (
        <FormulaExplainerModal
          onClose={() => setShowFormulaModal(false)}
        />
      )}

      {showBenchmarkModal && (
        <BenchmarkSettingsModal
          onClose={() => setShowBenchmarkModal(false)}
        />
      )}

    </div>
  );
}
