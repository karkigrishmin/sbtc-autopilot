import type { Portfolio, ProtocolAPY } from './portfolio';
import type { Network } from './stacks';

// AI Decision types
export type AIActionType = 'rebalance' | 'hold' | 'alert' | 'exit' | 'enter';

export interface AIDecision {
  id: string;
  timestamp: number;
  action: AIActionType;
  confidence: number; // 0-1
  reasoning: string;
  recommendation: string;

  // If action is 'rebalance'
  rebalance?: {
    from: {
      protocol: string;
      amount: string;
      valueUSD: number;
    };
    to: {
      protocol: string;
      estimatedAPY: number;
    };
    expectedImprovement: {
      apyIncrease: number; // percentage points
      dailyEarningsIncrease: number; // USD
      yearlyEarningsIncrease: number; // USD
    };
  };

  // Risks identified
  risks: {
    level: 'low' | 'medium' | 'high';
    description: string;
  }[];

  // Alternative actions
  alternatives: {
    action: string;
    pros: string[];
    cons: string[];
  }[];

  // Next review time
  reviewAt: number;
}

// User goals
export interface UserGoals {
  targetAPY: number; // Desired APY
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  investmentHorizon: 'short' | 'medium' | 'long'; // <3mo, 3-12mo, >12mo
  rebalanceThreshold: number; // Minimum APY improvement to trigger (e.g., 0.5%)
  autoExecute: boolean; // Allow AI to execute without approval
  maxGasCost: number; // Maximum gas willing to pay for rebalance
}

// Market context
export interface MarketContext {
  protocols: ProtocolAPY[];
  sbtcPrice: number;
  stxPrice: number;
  marketTrend: 'bullish' | 'bearish' | 'neutral';
  volatility: 'low' | 'medium' | 'high';
}

// AI Chat message
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

// AI Analysis context
export interface AnalysisContext {
  portfolio: Portfolio;
  goals: UserGoals;
  market: MarketContext;
  network: Network;
  recentDecisions: AIDecision[];
}
