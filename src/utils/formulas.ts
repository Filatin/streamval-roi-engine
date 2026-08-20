import { 
  CalculatedEfficiencyMetrics, 
  CampaignCommercials, 
  PerformanceStats, 
  StreamerProfile, 
  TrafficLightVerdict 
} from '../types/streamer';
import { CATEGORY_BENCHMARKS, GEO_TIER_MULTIPLIERS, PLATFORM_CONFIG } from '../data/benchmarks';

/**
 * Calculates deterministic media metrics and valuation indicators
 * for a live streamer campaign proposal.
 */
export function calculateCampaignEfficiency(
  profile: StreamerProfile,
  stats: PerformanceStats,
  commercials: CampaignCommercials
): CalculatedEfficiencyMetrics {
  const avgCCV = Math.max(1, stats.avgConcurrentViewers || 0);
  const peakViewers = Math.max(avgCCV, stats.peakViewers || avgCCV);
  const hoursPerStream = Math.max(0.25, stats.streamHoursPerActivation || 1);
  const streamCount = Math.max(1, stats.numberOfStreams || 1);
  const proposedFee = Math.max(0, commercials.proposedFee || 0);
  const sessionMinutes = Math.max(10, Math.min(180, stats.averageSessionDurationMinutes || 30));
  const chatRate = Math.max(1, Math.min(30, stats.chatActivityRatePercent || 7)) / 100;
  const vodMultiplier = Math.max(0, Math.min(150, stats.vodViewershipMultiplierPercent || 20)) / 100;

  const categoryMeta = CATEGORY_BENCHMARKS[profile.category] || CATEGORY_BENCHMARKS.fps_shooter;
  const geoMeta = GEO_TIER_MULTIPLIERS[profile.geoTier] || GEO_TIER_MULTIPLIERS.tier_1;
  const platformMeta = PLATFORM_CONFIG[profile.platform] || PLATFORM_CONFIG.twitch;

  // 1. Viewer Hours (Total Hours Watched)
  // Total broadcast duration = hoursPerStream * streamCount
  const totalBroadcastHours = hoursPerStream * streamCount;
  const viewerHours = Math.round(avgCCV * totalBroadcastHours);

  // 2. Audience Turnover Rate
  // Turnover rate represents how many distinct batches of viewers cycle through the stream per hour.
  // Standard formula: 60 / sessionMinutes adjusted by platform multiplier
  const baseTurnover = (60 / sessionMinutes) * 0.75; // 0.75 accounts for concurrency retention overlap
  const platformTurnover = baseTurnover * (platformMeta.defaultTurnoverRate / 1.8);

  // 3. Projected Unique Reach
  // Single stream reach = Peak CCV + (Avg CCV * (hours - 1) * turnover_per_hour * unique_ratio)
  const singleStreamAdditionalReach = Math.max(0, (hoursPerStream - 1)) * (avgCCV * platformTurnover * 0.45);
  const singleStreamUniqueReach = Math.round(peakViewers + singleStreamAdditionalReach);

  // Multi-stream deduplication:
  // For multiple streams, viewers return at ~55% rate (45% new deduplicated reach per subsequent stream)
  const subsequentStreamNewReachRatio = 0.45;
  const totalProjectedUniqueReach = streamCount === 1 
    ? singleStreamUniqueReach 
    : Math.round(singleStreamUniqueReach * (1 + (streamCount - 1) * subsequentStreamNewReachRatio));

  // 4. Gross Impressions
  // Live Gross Impressions = exposures during live stream.
  // Viewers stay on average ~sessionMinutes. In a sponsored stream with persistent banner/overlay and bot shoutouts every 15m,
  // an average session experiences approx (sessionMinutes / 15) impressions, with at least 1.8 per unique viewer.
  const exposuresPerViewer = Math.max(1.8, Math.round((sessionMinutes / 15) * 10) / 10);
  const liveGrossImpressions = Math.round(totalProjectedUniqueReach * exposuresPerViewer);
  const vodGrossImpressions = Math.round(liveGrossImpressions * vodMultiplier);
  const totalGrossImpressions = liveGrossImpressions + vodGrossImpressions;

  // 5. Estimated Engaged Viewers (Chatters, Pinned clickers, Link interaction)
  const estimatedEngagedViewers = Math.round(totalProjectedUniqueReach * chatRate);

  // 6. Campaign Unit Costs
  // CPM = (Fee / Gross Impressions) * 1000
  const expectedCpm = totalGrossImpressions > 0 
    ? Number(((proposedFee / totalGrossImpressions) * 1000).toFixed(2))
    : 0;

  // CPUV = Fee / Unique Reach
  const costPerUniqueViewer = totalProjectedUniqueReach > 0 
    ? Number((proposedFee / totalProjectedUniqueReach).toFixed(2))
    : 0;

  // CPEV = Fee / Engaged Viewers
  const costPerEngagedViewer = estimatedEngagedViewers > 0 
    ? Number((proposedFee / estimatedEngagedViewers).toFixed(2))
    : 0;

  // Cost per Viewer Hour
  const costPerViewerHour = viewerHours > 0 
    ? Number((proposedFee / viewerHours).toFixed(3))
    : 0;

  // 7. Fair Market Valuation Benchmark
  // Base category CPM adjusted by Geo Tier and Platform modifiers
  const benchmarkCategoryCpm = Number((categoryMeta.baseCpmTier1.target * geoMeta.multiplier * platformMeta.cpmModifier).toFixed(2));
  const minCpmBenchmark = Number((categoryMeta.baseCpmTier1.min * geoMeta.multiplier * platformMeta.cpmModifier).toFixed(2));
  const maxCpmBenchmark = Number((categoryMeta.baseCpmTier1.max * geoMeta.multiplier * platformMeta.cpmModifier).toFixed(2));

  // Add-on value from included deliverables
  const deliverableAddOnValue = (commercials.deliverables || [])
    .filter(d => d.included && d.id !== 'stream_segment')
    .reduce((sum, d) => sum + (d.baseEstimatedValue || 0), 0);

  // Exclusivity surcharge
  const exclusivitySurchargeRatio = commercials.exclusivityDays > 0 ? (commercials.exclusivityDays >= 14 ? 0.25 : 0.15) : 0;

  // Fair Market Value Range
  const baseMarketValueTarget = (totalGrossImpressions / 1000) * benchmarkCategoryCpm;
  const baseMarketValueMin = (totalGrossImpressions / 1000) * minCpmBenchmark;
  const baseMarketValueMax = (totalGrossImpressions / 1000) * maxCpmBenchmark;

  const fairMarketValueTarget = Math.round((baseMarketValueTarget + deliverableAddOnValue) * (1 + exclusivitySurchargeRatio));
  const fairMarketValueMin = Math.round(baseMarketValueMin + (deliverableAddOnValue * 0.7));
  const fairMarketValueMax = Math.round((baseMarketValueMax + (deliverableAddOnValue * 1.3)) * (1 + exclusivitySurchargeRatio));

  // 8. Delta vs Target / Benchmark
  const targetMaxCpm = commercials.targetMaxCpm > 0 ? commercials.targetMaxCpm : benchmarkCategoryCpm;
  const recommendedCounterOffer = Math.round((totalGrossImpressions / 1000) * targetMaxCpm);
  const feeDifferenceToTarget = proposedFee - recommendedCounterOffer;
  
  // Delta % vs Fair Market Target
  const deltaVsBenchmarkPercent = fairMarketValueTarget > 0 
    ? Math.round(((proposedFee - fairMarketValueTarget) / fairMarketValueTarget) * 100)
    : 0;

  // 9. Traffic Light Indicators & Verdict
  let verdict: TrafficLightVerdict = 'GREEN';
  let verdictReason = '';
  let efficiencyScore = 50;
  const keyStrengths: string[] = [];
  const keyRisks: string[] = [];

  // CPM comparison against market benchmark threshold
  const cpmRatio = targetMaxCpm > 0 ? (expectedCpm / targetMaxCpm) : 1;

  if (proposedFee === 0) {
    verdict = 'GREEN';
    verdictReason = 'Free / Barter activation. Outstanding ROI.';
    efficiencyScore = 100;
  } else if (expectedCpm <= targetMaxCpm * 0.95 && expectedCpm <= maxCpmBenchmark) {
    verdict = 'GREEN';
    verdictReason = `Under target budget (${Math.abs(deltaVsBenchmarkPercent)}% under FMV). High media efficiency.`;
    efficiencyScore = Math.min(98, Math.max(78, Math.round(100 - (cpmRatio * 25))));
  } else if (expectedCpm <= targetMaxCpm * 1.25 && expectedCpm <= maxCpmBenchmark * 1.2) {
    verdict = 'YELLOW';
    verdictReason = `Fair market rate (+${deltaVsBenchmarkPercent}% vs target baseline). Negotiable or justify with extra deliverables.`;
    efficiencyScore = Math.min(74, Math.max(50, Math.round(75 - ((cpmRatio - 0.95) * 60))));
  } else {
    verdict = 'RED';
    verdictReason = `Overpriced (${deltaVsBenchmarkPercent}% above FMV benchmark). Exceeds target CPM limit ($${expectedCpm.toFixed(2)} vs $${targetMaxCpm.toFixed(2)} target).`;
    efficiencyScore = Math.max(12, Math.round(50 - ((cpmRatio - 1.25) * 40)));
  }

  // Generate actionable analytical insights
  if (expectedCpm <= benchmarkCategoryCpm) {
    keyStrengths.push(`Competitive CPM of $${expectedCpm.toFixed(2)} (Category benchmark: $${benchmarkCategoryCpm.toFixed(2)})`);
  }
  if (costPerViewerHour < 0.25) {
    keyStrengths.push(`High viewer attention density: $${costPerViewerHour.toFixed(2)} per viewer hour watched`);
  }
  if (costPerEngagedViewer <= 2.20) {
    keyStrengths.push(`Favorable cost per engaged viewer ($${costPerEngagedViewer.toFixed(2)} per chatter/clicker)`);
  }
  if (stats.vodViewershipMultiplierPercent >= 25) {
    keyStrengths.push(`Strong residual VOD value adds ~${stats.vodViewershipMultiplierPercent}% extra post-stream impressions`);
  }
  if (commercials.deliverables.some(d => d.id === 'discord_announcement' && d.included)) {
    keyStrengths.push('Direct community Discord ping boosts off-platform conversion');
  }

  if (expectedCpm > targetMaxCpm * 1.25) {
    keyRisks.push(`Advertiser is paying a $${feeDifferenceToTarget.toLocaleString()} premium over target efficiency ceiling`);
  }
  if (hoursPerStream < 2) {
    keyRisks.push(`Short stream duration (${hoursPerStream}h) limits audience turnover and impression accumulation`);
  }
  if (stats.chatActivityRatePercent < 4) {
    keyRisks.push('Lower than average chat responsiveness; may require pinned bot incentives');
  }
  if (commercials.exclusivityDays > 14) {
    keyRisks.push(`${commercials.exclusivityDays}-day exclusivity locked without heavy sponsorship volume`);
  }
  if (keyRisks.length === 0 && verdict === 'RED') {
    keyRisks.push('Creator fee is disconnected from current verified concurrent viewership metrics');
  }

  return {
    viewerHours,
    projectedUniqueReach: totalProjectedUniqueReach,
    liveGrossImpressions,
    vodGrossImpressions,
    totalGrossImpressions,
    estimatedEngagedViewers,
    expectedCpm,
    costPerUniqueViewer,
    costPerEngagedViewer,
    costPerViewerHour,
    benchmarkCategoryCpm,
    fairMarketValueMin,
    fairMarketValueTarget,
    fairMarketValueMax,
    deltaVsBenchmarkPercent,
    recommendedCounterOffer,
    feeDifferenceToTarget,
    verdict,
    verdictReason,
    efficiencyScore,
    keyStrengths,
    keyRisks,
  };
}

/**
 * Aggregates multiple streamer evaluations into a unified campaign roster
 */
export function aggregateCampaignRoster(evaluations: Array<{
  id: string;
  name: string;
  fee: number;
  stats: PerformanceStats;
  metrics: CalculatedEfficiencyMetrics;
}>) {
  if (evaluations.length === 0) {
    return {
      totalBudget: 0,
      totalViewerHours: 0,
      totalGrossImpressions: 0,
      estimatedDeduplicatedReach: 0,
      totalEngagedViewers: 0,
      blendedCpm: 0,
      blendedCostPerUnique: 0,
      blendedCostPerEngaged: 0,
      greenCount: 0,
      yellowCount: 0,
      redCount: 0,
      overallVerdict: 'GREEN' as TrafficLightVerdict,
    };
  }

  const totalBudget = evaluations.reduce((sum, e) => sum + e.fee, 0);
  const totalViewerHours = evaluations.reduce((sum, e) => sum + e.metrics.viewerHours, 0);
  const totalGrossImpressions = evaluations.reduce((sum, e) => sum + e.metrics.totalGrossImpressions, 0);
  const totalEngagedViewers = evaluations.reduce((sum, e) => sum + e.metrics.estimatedEngagedViewers, 0);
  
  // Cross-streamer overlap deduction (~18% shared audience between streamers in a campaign)
  const sumUniqueReach = evaluations.reduce((sum, e) => sum + e.metrics.projectedUniqueReach, 0);
  const overlapDeductionFactor = evaluations.length > 1 ? (1 - ((evaluations.length - 1) * 0.08)) : 1;
  const estimatedDeduplicatedReach = Math.round(sumUniqueReach * Math.max(0.65, overlapDeductionFactor));

  const blendedCpm = totalGrossImpressions > 0 
    ? Number(((totalBudget / totalGrossImpressions) * 1000).toFixed(2)) 
    : 0;

  const blendedCostPerUnique = estimatedDeduplicatedReach > 0 
    ? Number((totalBudget / estimatedDeduplicatedReach).toFixed(2)) 
    : 0;

  const blendedCostPerEngaged = totalEngagedViewers > 0 
    ? Number((totalBudget / totalEngagedViewers).toFixed(2)) 
    : 0;

  const greenCount = evaluations.filter(e => e.metrics.verdict === 'GREEN').length;
  const yellowCount = evaluations.filter(e => e.metrics.verdict === 'YELLOW').length;
  const redCount = evaluations.filter(e => e.metrics.verdict === 'RED').length;

  let overallVerdict: TrafficLightVerdict = 'GREEN';
  if (redCount > evaluations.length / 2) {
    overallVerdict = 'RED';
  } else if (redCount > 0 || yellowCount > evaluations.length / 2) {
    overallVerdict = 'YELLOW';
  }

  return {
    totalBudget,
    totalViewerHours,
    totalGrossImpressions,
    estimatedDeduplicatedReach,
    totalEngagedViewers,
    blendedCpm,
    blendedCostPerUnique,
    blendedCostPerEngaged,
    greenCount,
    yellowCount,
    redCount,
    overallVerdict,
  };
}
