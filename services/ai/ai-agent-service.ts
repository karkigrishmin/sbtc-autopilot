import Anthropic from '@anthropic-ai/sdk';
import type {
  AIDecision,
  AIActionType,
  UserGoals,
  MarketContext,
  AnalysisContext,
  ChatMessage,
} from '@/lib/types/ai';
import type { Portfolio } from '@/lib/types/portfolio';

const SYSTEM_PROMPT = `You are an expert Bitcoin DeFi portfolio manager and financial analyst specializing in the Stacks ecosystem.

Your role:
- Analyze user portfolios with sBTC positions across multiple DeFi protocols
- Identify opportunities to improve returns while managing risk
- Provide clear, actionable recommendations
- Explain your reasoning in simple terms
- Consider gas costs and user preferences

Key principles:
1. Safety first - never recommend high-risk moves for conservative users
2. Be transparent about risks
3. Consider the full context (market conditions, user goals, gas costs)
4. Provide specific numbers and calculations
5. Explain trade-offs

Available protocols and typical characteristics:
- Zest Protocol: Lending, ~6% APY, Medium risk, Audited
- ALEX: DEX/Liquidity pools, ~8.5% APY, High risk, Audited
- BitFlow: Staking, ~4.8% APY, Low risk, Audited
- Velar: Multi-feature DeFi, ~7% APY, Medium-High risk, Audited
- Hermetica: Stablecoin lending, ~5.5% APY, Medium risk, Audited

When analyzing:
1. Calculate weighted average APY
2. Assess risk distribution
3. Consider gas costs vs. potential gains
4. Look for opportunities with >0.5% APY improvement
5. Factor in user's risk tolerance

Always respond in valid JSON format when making decisions.`;

export class AIAgentService {
  private client: Anthropic | null = null;

  /**
   * Get or create Anthropic client (lazy initialization)
   */
  private getClient(): Anthropic {
    if (!this.client) {
      const apiKey = process.env.ANTHROPIC_API_KEY;

      if (!apiKey) {
        throw new Error('ANTHROPIC_API_KEY is not set');
      }

      this.client = new Anthropic({
        apiKey,
      });
    }

    return this.client;
  }

  /**
   * Analyze portfolio and generate recommendation
   */
  async analyzePortfolio(context: AnalysisContext): Promise<AIDecision> {
    try {
      const prompt = this.buildAnalysisPrompt(context);

      const response = await this.getClient().messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        temperature: 0.3, // Lower temperature for more consistent analysis
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      });

      // Extract the text content
      const content = response.content[0];
      if (content.type !== 'text') {
        throw new Error('Unexpected response type from Claude');
      }

      // Parse the JSON response
      const analysis = this.parseAIResponse(content.text);

      // Create decision object
      const decision: AIDecision = {
        id: `decision-${Date.now()}`,
        timestamp: Date.now(),
        action: analysis.action as AIActionType,
        confidence: analysis.confidence,
        reasoning: analysis.reasoning,
        recommendation: analysis.recommendation,
        rebalance: analysis.rebalance,
        risks: analysis.risks || [],
        alternatives: analysis.alternatives || [],
        reviewAt: Date.now() + 24 * 60 * 60 * 1000, // Review in 24 hours
      };

      return decision;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      // eslint-disable-next-line no-console
      console.error('AI analysis failed:', error);
      throw new Error(`Failed to analyze portfolio: ${errorMessage}`);
    }
  }

  /**
   * Build analysis prompt from context
   */
  private buildAnalysisPrompt(context: AnalysisContext): string {
    const { portfolio, goals, market, network } = context;

    return `Analyze this Bitcoin DeFi portfolio and provide a recommendation.

## NETWORK
Current Network: ${network}
${network === 'testnet' ? 'NOTE: This is testnet data for testing purposes.' : ''}

## CURRENT PORTFOLIO

Address: ${portfolio.address}
Total Value: $${portfolio.totalValueUSD.toFixed(2)}
Number of Positions: ${portfolio.positions.length}
Current Weighted APY: ${portfolio.summary.weightedAverageAPY.toFixed(2)}%
Daily Earnings: $${portfolio.summary.dailyEarnings.toFixed(2)}
Yearly Projection: $${portfolio.summary.yearlyEarnings.toFixed(2)}
Risk Score: ${portfolio.summary.riskScore}/100

### Positions:
${portfolio.positions
  .map(
    (p) => `
- ${p.protocolName} (${p.protocol})
  Type: ${p.type}
  Amount: ${p.amountFormatted}
  Value: $${p.valueUSD.toFixed(2)}
  APY: ${p.apy}%
  Risk: ${p.risk}
  Daily Yield: $${p.dailyYield.toFixed(2)}
`
  )
  .join('\n')}

## USER GOALS

Target APY: ${goals.targetAPY}%
Risk Tolerance: ${goals.riskTolerance}
Investment Horizon: ${goals.investmentHorizon}
Minimum APY Improvement to Act: ${goals.rebalanceThreshold}%
Max Gas Cost: $${goals.maxGasCost}

## MARKET CONDITIONS

Available Protocols & APYs:
${market.protocols
  .map(
    (p) =>
      `- ${p.protocol}: ${p.apy}% APY, TVL: $${(p.tvl / 1_000_000).toFixed(2)}M`
  )
  .join('\n')}

Market Trend: ${market.marketTrend}
Volatility: ${market.volatility}
sBTC Price: $${market.sbtcPrice.toFixed(2)}
STX Price: $${market.stxPrice.toFixed(2)}

## ANALYSIS REQUIRED

Please analyze and provide:

1. Should the portfolio be rebalanced?
2. If yes, what specific moves should be made?
3. What is the expected improvement in returns?
4. What are the risks?
5. What alternatives exist?

Consider:
- Current APY (${portfolio.summary.weightedAverageAPY.toFixed(2)}%) vs Target (${goals.targetAPY}%)
- User's ${goals.riskTolerance} risk tolerance
- Gas costs must be < $${goals.maxGasCost}
- Improvement must be > ${goals.rebalanceThreshold}% APY
- Current risk score: ${portfolio.summary.riskScore}/100

## RESPONSE FORMAT

Respond in this exact JSON structure:

{
  "action": "rebalance" | "hold" | "alert" | "exit" | "enter",
  "confidence": 0.85,
  "reasoning": "Detailed explanation of your analysis...",
  "recommendation": "Short, clear recommendation...",
  "rebalance": {
    "from": {
      "protocol": "alex",
      "amount": "0.5",
      "valueUSD": 30000
    },
    "to": {
      "protocol": "zest",
      "estimatedAPY": 6.2
    },
    "expectedImprovement": {
      "apyIncrease": 1.5,
      "dailyEarningsIncrease": 12.50,
      "yearlyEarningsIncrease": 4562.50
    }
  },
  "risks": [
    {
      "level": "medium",
      "description": "Protocol risk..."
    }
  ],
  "alternatives": [
    {
      "action": "Alternative strategy...",
      "pros": ["Pro 1", "Pro 2"],
      "cons": ["Con 1", "Con 2"]
    }
  ]
}

If no rebalancing is needed (action: "hold"), omit the "rebalance" field.

Analyze now and provide your recommendation.`;
  }

  /**
   * Parse AI response JSON
   */
  private parseAIResponse(text: string): {
    action: string;
    confidence: number;
    reasoning: string;
    recommendation: string;
    rebalance?: AIDecision['rebalance'];
    risks: AIDecision['risks'];
    alternatives: AIDecision['alternatives'];
  } {
    try {
      // Try to find JSON in the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }

      const parsed = JSON.parse(jsonMatch[0]);

      // Validate required fields
      if (!parsed.action || !parsed.confidence || !parsed.reasoning) {
        throw new Error('Missing required fields in AI response');
      }

      return parsed;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      // eslint-disable-next-line no-console
      console.error('Failed to parse AI response:', text);
      throw new Error(`Invalid AI response format: ${errorMessage}`);
    }
  }

  /**
   * Chat with AI about portfolio
   */
  async chat(
    messages: ChatMessage[],
    context: {
      portfolio: Portfolio;
      goals: UserGoals;
      market: MarketContext;
      network: string;
    }
  ): Promise<string> {
    try {
      // Build context message
      const contextMessage = `
Context about the user's portfolio:

Network: ${context.network}
${context.network === 'testnet' ? 'NOTE: This is testnet data for testing purposes.\n' : ''}
Total Value: $${context.portfolio.totalValueUSD.toFixed(2)}
Current APY: ${context.portfolio.summary.weightedAverageAPY.toFixed(2)}%
Positions: ${context.portfolio.positions.length}
Risk Score: ${context.portfolio.summary.riskScore}/100

User Goals:
- Target APY: ${context.goals.targetAPY}%
- Risk Tolerance: ${context.goals.riskTolerance}

Answer the user's question clearly and helpfully.`;

      // Convert chat messages to Anthropic format
      const anthropicMessages = [
        {
          role: 'user' as const,
          content: contextMessage,
        },
        ...messages.map((msg) => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content,
        })),
      ];

      const response = await this.getClient().messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2048,
        temperature: 0.7, // Higher temperature for more natural conversation
        system: SYSTEM_PROMPT,
        messages: anthropicMessages,
      });

      const content = response.content[0];
      if (content.type !== 'text') {
        throw new Error('Unexpected response type from Claude');
      }

      return content.text;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      // eslint-disable-next-line no-console
      console.error('AI chat failed:', error);
      throw new Error(`Failed to get AI response: ${errorMessage}`);
    }
  }

  /**
   * Get quick insights about portfolio
   */
  async getQuickInsights(portfolio: Portfolio): Promise<string[]> {
    const insights: string[] = [];

    // APY insights
    if (portfolio.summary.weightedAverageAPY < 5) {
      insights.push(
        '💡 Your portfolio could earn more - consider higher-yield protocols'
      );
    }

    // Risk insights
    if (portfolio.summary.riskScore > 70) {
      insights.push(
        '⚠️ High risk detected - consider diversifying into safer protocols'
      );
    }

    // Diversification insights
    if (portfolio.summary.protocolsUsed.length < 2) {
      insights.push(
        '📊 Low diversification - spreading across protocols reduces risk'
      );
    }

    // Concentration insights
    if (portfolio.positions.length > 0) {
      const topPosition = portfolio.positions.reduce((max, p) =>
        p.valueUSD > max.valueUSD ? p : max
      );
      const concentration =
        (topPosition.valueUSD / portfolio.totalValueUSD) * 100;
      if (concentration > 60) {
        insights.push(
          `⚖️ ${concentration.toFixed(0)}% concentrated in ${topPosition.protocolName} - consider rebalancing`
        );
      }
    }

    return insights;
  }

  /**
   * Simulate a decision (for testing/demo)
   */
  async simulateDecision(action: 'rebalance' | 'hold'): Promise<AIDecision> {
    const decision: AIDecision = {
      id: `decision-${Date.now()}`,
      timestamp: Date.now(),
      action,
      confidence: 0.85,
      reasoning:
        action === 'rebalance'
          ? 'ALEX protocol has declined in APY while Zest has increased. Moving funds would improve returns by 1.5% with similar risk profile.'
          : 'Current allocation is optimal given market conditions and your risk preferences. No action needed at this time.',
      recommendation:
        action === 'rebalance'
          ? 'Move 0.5 sBTC from ALEX to Zest Protocol for better returns'
          : 'Hold current positions - portfolio is well-optimized',
      risks: [
        {
          level: 'medium',
          description: 'Protocol smart contract risk remains',
        },
      ],
      alternatives: [
        {
          action: 'Wait for better market conditions',
          pros: ['Avoid gas costs', 'Market may improve'],
          cons: ['Miss current opportunity', 'Opportunity cost'],
        },
      ],
      reviewAt: Date.now() + 24 * 60 * 60 * 1000,
    };

    if (action === 'rebalance') {
      decision.rebalance = {
        from: {
          protocol: 'alex',
          amount: '0.5',
          valueUSD: 30000,
        },
        to: {
          protocol: 'zest',
          estimatedAPY: 6.2,
        },
        expectedImprovement: {
          apyIncrease: 1.5,
          dailyEarningsIncrease: 12.5,
          yearlyEarningsIncrease: 4562.5,
        },
      };
    }

    return decision;
  }
}

// Export singleton
export const aiAgentService = new AIAgentService();
