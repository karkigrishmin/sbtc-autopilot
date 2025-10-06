import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import type { Portfolio } from '@/lib/types/portfolio';

// Mock environment variable
beforeAll(() => {
  process.env.ANTHROPIC_API_KEY = 'sk-ant-test-key';
});

// Mock Anthropic
vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = {
      create: vi.fn().mockResolvedValue({
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              action: 'hold',
              confidence: 0.8,
              reasoning: 'Portfolio is well balanced',
              recommendation: 'Hold current positions',
              risks: [],
              alternatives: [],
            }),
          },
        ],
      }),
    };
  },
}));

const mockPortfolio: Portfolio = {
  address: 'SP2ABC...',
  totalValueUSD: 50000,
  positions: [],
  summary: {
    totalPositions: 2,
    protocolsUsed: ['zest', 'alex'],
    weightedAverageAPY: 6.5,
    dailyEarnings: 8.9,
    monthlyEarnings: 267,
    yearlyEarnings: 3250,
    riskScore: 45,
    lastUpdated: Date.now(),
  },
  breakdown: {
    byProtocol: {
      zest: 25000,
      alex: 25000,
      bitflow: 0,
      velar: 0,
      hermetica: 0,
    },
    byAsset: {
      sBTC: 50000,
    },
    byRisk: {
      low: 0,
      medium: 50000,
      high: 0,
      'very-high': 0,
    },
  },
};

describe('AIAgentService', () => {
  let aiAgentService: typeof import('@/services/ai/ai-agent-service').aiAgentService;

  beforeEach(async () => {
    vi.clearAllMocks();
    // Dynamically import after mocks are set up
    const aiModule = await import('@/services/ai/ai-agent-service');
    aiAgentService = aiModule.aiAgentService;
  });

  it('should analyze portfolio successfully', async () => {
    const decision = await aiAgentService.analyzePortfolio({
      portfolio: mockPortfolio,
      goals: {
        targetAPY: 7,
        riskTolerance: 'moderate',
        investmentHorizon: 'medium',
        rebalanceThreshold: 0.5,
        autoExecute: false,
        maxGasCost: 10,
      },
      market: {
        protocols: [],
        sbtcPrice: 60000,
        stxPrice: 0.5,
        marketTrend: 'neutral',
        volatility: 'medium',
      },
      network: 'mainnet',
      recentDecisions: [],
    });

    expect(decision).toBeDefined();
    expect(decision.action).toBe('hold');
    expect(decision.confidence).toBeGreaterThan(0);
    expect(decision.reasoning).toBeTruthy();
  });

  it('should get quick insights', async () => {
    const insights = await aiAgentService.getQuickInsights(mockPortfolio);

    expect(insights).toBeInstanceOf(Array);
  });

  it('should simulate hold decision', async () => {
    const decision = await aiAgentService.simulateDecision('hold');

    expect(decision.action).toBe('hold');
    expect(decision.confidence).toBeDefined();
    expect(decision.reasoning).toBeTruthy();
  });

  it('should simulate rebalance decision', async () => {
    const decision = await aiAgentService.simulateDecision('rebalance');

    expect(decision.action).toBe('rebalance');
    expect(decision.rebalance).toBeDefined();
    expect(decision.rebalance?.from.protocol).toBe('alex');
    expect(decision.rebalance?.to.protocol).toBe('zest');
  });
});
