import { NextRequest, NextResponse } from 'next/server';
import { aiAgentService } from '@/services/ai/ai-agent-service';
import { portfolioService } from '@/services/portfolio/portfolio-service';
import type { UserGoals } from '@/lib/types/ai';

export const runtime = 'edge'; // Use edge runtime for faster responses

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { address, goals, network = 'mainnet' } = body;

    if (!address) {
      return NextResponse.json(
        { error: 'Address is required' },
        { status: 400 }
      );
    }

    // Fetch portfolio
    const portfolio = await portfolioService.getPortfolio(address, network);

    // Get market data
    const protocols = await portfolioService.getAllProtocolAPYs(network);

    // Default goals if not provided
    const userGoals: UserGoals = goals || {
      targetAPY: 7,
      riskTolerance: 'moderate',
      investmentHorizon: 'medium',
      rebalanceThreshold: 0.5,
      autoExecute: false,
      maxGasCost: 10,
    };

    // Analyze with AI
    const decision = await aiAgentService.analyzePortfolio({
      portfolio,
      goals: userGoals,
      market: {
        protocols,
        sbtcPrice: 60000,
        stxPrice: 0.5,
        marketTrend: 'neutral',
        volatility: 'medium',
      },
      network,
      recentDecisions: [],
    });

    return NextResponse.json({
      success: true,
      data: decision,
      timestamp: Date.now(),
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';
    // eslint-disable-next-line no-console
    console.error('Analysis failed:', error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'ANALYSIS_FAILED',
          message: errorMessage,
        },
      },
      { status: 500 }
    );
  }
}
