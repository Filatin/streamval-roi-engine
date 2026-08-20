import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

function geminiApiPlugin(): Plugin {
  return {
    name: 'gemini-api-dev-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/ai/pitch-analysis' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', async () => {
            try {
              const data = JSON.parse(body || '{}');
              const { profile, stats, commercials, metrics, mode } = data;

              if (!profile || !metrics) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Missing evaluation data' }));
                return;
              }

              const ai = new GoogleGenAI({
                apiKey: process.env.GEMINI_API_KEY,
                httpOptions: {
                  headers: {
                    'User-Agent': 'aistudio-build',
                  },
                },
              });

              const systemInstruction = `You are a Principal Media Buyer & Esports Agency Strategist specializing in live streamer sponsorships (Twitch, YouTube Gaming, Kick).
Provide concise, data-backed, executive-level negotiation scripts, client pitch rationales, and deliverable trade-off solutions.
Tone: Direct, analytical, commercially savvy, no fluff, no generic buzzwords.`;

              const prompt = `Analyze this streamer sponsorship valuation and generate a structured ${mode === 'client_pitch' ? 'Client Pitch Deck Executive Summary' : 'Agency Negotiation & Counter-Offer Strategy'}:

Streamer: ${profile.name} (${profile.handle})
Platform: ${profile.platform?.toUpperCase?.() || 'TWITCH'}
Category: ${profile.category} | Geo Tier: ${profile.geoTier}
Performance:
- Avg Concurrent Viewers (ACV): ${stats.avgConcurrentViewers?.toLocaleString()}
- Peak Viewers: ${stats.peakViewers?.toLocaleString()}
- Stream Hours: ${stats.streamHoursPerActivation} hrs × ${stats.numberOfStreams} streams (${(stats.streamHoursPerActivation || 1) * (stats.numberOfStreams || 1)}h total)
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

              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                success: true,
                analysis: response.text || 'Analysis generated.',
              }));
            } catch (err: unknown) {
              const e = err as Error;
              console.error('API Error in dev middleware:', e);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                error: 'Failed to generate AI analysis',
                details: e.message,
              }));
            }
          });
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), geminiApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
