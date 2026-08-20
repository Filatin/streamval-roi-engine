import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize server-side Gemini SDK
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// AI Campaign Pitch Rationalization & Counter-Offer Strategy Endpoint
app.post('/api/ai/pitch-analysis', async (req: Request, res: Response): Promise<void> => {
  try {
    const { profile, stats, commercials, metrics, mode } = req.body;

    if (!profile || !metrics) {
      res.status(400).json({ error: 'Missing evaluation data payload' });
      return;
    }

    const systemInstruction = `You are a Principal Media Buyer & Esports Agency Strategist specializing in live streamer sponsorships (Twitch, YouTube Gaming, Kick).
Your goal is to provide concise, data-backed, executive-level negotiation scripts, client pitch rationales, and deliverable trade-off solutions.
Tone: Direct, analytical, commercially savvy, no fluff, no generic buzzwords.`;

    const prompt = `Analyze this streamer sponsorship valuation and generate a structured ${mode === 'client_pitch' ? 'Client Pitch Deck Executive Summary' : 'Agency Negotiation & Counter-Offer Strategy'}:

Streamer: ${profile.name} (${profile.handle})
Platform: ${profile.platform.toUpperCase()}
Category: ${profile.category} | Geo Tier: ${profile.geoTier}
Performance:
- Avg Concurrent Viewers (ACV): ${stats.avgConcurrentViewers?.toLocaleString()}
- Peak Viewers: ${stats.peakViewers?.toLocaleString()}
- Stream Hours: ${stats.streamHoursPerActivation} hrs × ${stats.numberOfStreams} streams (${stats.streamHoursPerActivation * stats.numberOfStreams}h total)
- Chat Activity Rate: ${stats.chatActivityRatePercent}%
- VOD Multiplier: ${stats.vodViewershipMultiplierPercent}%

Commercials & Valuation:
- Proposed Fee: $${commercials.proposedFee?.toLocaleString()}
- Target Max CPM: $${commercials.targetMaxCpm}
- Total Gross Impressions: ${metrics.totalGrossImpressions?.toLocaleString()}
- Projected Unique Reach: ${metrics.projectedUniqueReach?.toLocaleString()}
- Calculated CPM: $${metrics.expectedCpm} (Category Target: $${metrics.benchmarkCategoryCpm})
- Cost Per Unique Viewer: $${metrics.costPerUniqueViewer}
- Cost Per Engaged Viewer: $${metrics.costPerEngagedViewer}
- Fair Market Value Range: $${metrics.fairMarketValueMin?.toLocaleString()} - $${metrics.fairMarketValueMax?.toLocaleString()} (Target: $${metrics.fairMarketValueTarget?.toLocaleString()})
- Verdict: ${metrics.verdict} (${metrics.verdictReason})

Mode: ${mode || 'counter_offer'}

Output format:
1. Executive Verdict (2 sentences summary on whether to greenlight, negotiate, or walk away).
2. Key Value Drivers & Audience Quality (3 crisp bullet points).
3. Negotiation Leverage & Counter-Offer Action Plan (Exact dollar recommendation + what bonus deliverables to ask for if creator insists on their rate).
4. Ready-to-Send Email Snippet (Professional draft for either the client pitch or the creator agent).`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      success: true,
      analysis: response.text || 'Analysis generated.',
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error('Gemini API Error:', err.message);
    res.status(500).json({ 
      error: 'Failed to generate AI strategic analysis.',
      details: err.message,
    });
  }
});

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`StreamVal valuation server running on port ${PORT}`);
});
