import { NextRequest, NextResponse } from 'next/server';
import { aiAgentService } from '@/services/ai/ai-agent-service';
import { portfolioService } from '@/services/portfolio/portfolio-service';
import type { UserGoals } from '@/lib/types/ai';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { address, messages, goals, network = 'mainnet' } = body;

    if (!address || !messages) {
      return NextResponse.json(
        { error: 'Address and messages are required' },
        { status: 400 }
      );
    }

    // Fetch portfolio
    const portfolio = await portfolioService.getPortfolio(address, network);

    // Get market data
    const protocols = await portfolioService.getAllProtocolAPYs(network);

    // Default goals
    const userGoals: UserGoals = goals || {
      targetAPY: 7,
      riskTolerance: 'moderate',
      investmentHorizon: 'medium',
      rebalanceThreshold: 0.5,
      autoExecute: false,
      maxGasCost: 10,
    };

    // Chat with AI
    const response = await aiAgentService.chat(messages, {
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
    });

    return NextResponse.json({
      success: true,
      data: {
        message: response,
        timestamp: Date.now(),
      },
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';
    // eslint-disable-next-line no-console
    console.error('Chat failed:', error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'CHAT_FAILED',
          message: errorMessage,
        },
      },
      { status: 500 }
    );
  }
}
