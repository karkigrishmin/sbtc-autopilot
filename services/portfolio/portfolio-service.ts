import type {
  Portfolio,
  Position,
  ProtocolAPY,
  RiskLevel,
  ProtocolId,
  Network,
} from '@/lib/types/portfolio';
import { getProtocol, PROTOCOL_IDS } from '@/lib/constants/protocols';

export class PortfolioService {
  /**
   * Fetch complete portfolio for a user
   */
  async getPortfolio(
    address: string,
    network: Network = 'mainnet'
  ): Promise<Portfolio> {
    try {
      // Fetch positions from all protocols in parallel
      const positionsPromises = PROTOCOL_IDS.map((protocolId) =>
        this.getPositionForProtocol(address, protocolId, network)
      );

      const positionResults = await Promise.allSettled(positionsPromises);

      // Filter out failed fetches and null positions
      const positions: Position[] = positionResults
        .filter(
          (result): result is PromiseFulfilledResult<Position | null> =>
            result.status === 'fulfilled' && result.value !== null
        )
        .map((result) => result.value as Position);

      // Calculate aggregated metrics
      const totalValueUSD = positions.reduce(
        (sum, pos) => sum + pos.valueUSD,
        0
      );

      const weightedAverageAPY =
        totalValueUSD > 0
          ? positions.reduce(
              (sum, pos) => sum + (pos.apy * pos.valueUSD) / totalValueUSD,
              0
            )
          : 0;

      const dailyEarnings = positions.reduce(
        (sum, pos) => sum + pos.dailyYield,
        0
      );

      const protocolsUsed = [...new Set(positions.map((pos) => pos.protocol))];

      // Calculate breakdown by protocol
      const byProtocol = positions.reduce(
        (acc, pos) => {
          acc[pos.protocol] = (acc[pos.protocol] || 0) + pos.valueUSD;
          return acc;
        },
        {} as Record<ProtocolId, number>
      );

      // Calculate breakdown by asset
      const byAsset = positions.reduce(
        (acc, pos) => {
          acc[pos.asset] = (acc[pos.asset] || 0) + pos.valueUSD;
          return acc;
        },
        {} as Record<string, number>
      );

      // Calculate breakdown by risk
      const byRisk = positions.reduce(
        (acc, pos) => {
          acc[pos.risk] = (acc[pos.risk] || 0) + pos.valueUSD;
          return acc;
        },
        {} as Record<RiskLevel, number>
      );

      // Calculate overall risk score (0-100)
      const riskScore = this.calculateRiskScore(positions, totalValueUSD);

      const portfolio: Portfolio = {
        address,
        totalValueUSD,
        positions,
        summary: {
          totalPositions: positions.length,
          protocolsUsed,
          weightedAverageAPY,
          dailyEarnings,
          monthlyEarnings: dailyEarnings * 30,
          yearlyEarnings: dailyEarnings * 365,
          riskScore,
          lastUpdated: Date.now(),
        },
        breakdown: {
          byProtocol,
          byAsset,
          byRisk,
        },
      };

      return portfolio;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Failed to fetch portfolio:', error);
      throw error;
    }
  }

  /**
   * Get position for a specific protocol
   * Returns null if user has no position in this protocol
   */
  private async getPositionForProtocol(
    address: string,
    protocolId: ProtocolId,
    network: Network = 'mainnet'
  ): Promise<Position | null> {
    const protocol = getProtocol(protocolId, network);

    try {
      // FOR HACKATHON: Using mock data
      // In production, you'd call each protocol's smart contract

      // Check if user has a position (mock check)
      const hasPosition = Math.random() > 0.6; // 40% chance of having position

      if (!hasPosition) {
        return null;
      }

      // Mock position data
      const amount = (Math.random() * 5).toFixed(8);
      const priceUSD = 60000; // Mock BTC price
      const valueUSD = parseFloat(amount) * priceUSD;
      const apy = this.getMockAPY(protocolId);
      const dailyYield = (valueUSD * apy) / 365 / 100;

      const position: Position = {
        id: `${protocolId}-${address}-${Date.now()}`,
        protocol: protocolId,
        protocolName: protocol.name,
        type: protocol.category,
        asset: 'sBTC',
        amount,
        amountFormatted: `${amount} sBTC`,
        valueUSD,
        apy,
        dailyYield,
        risk: protocol.riskLevel,
        enteredAt: Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000, // Random date within last 30 days
        lastUpdated: Date.now(),
        metadata: {
          protocolVersion: '1.0',
        },
      };

      return position;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(`Failed to fetch position for ${protocolId}:`, error);
      return null;
    }
  }

  /**
   * Get mock APY for protocols (will be replaced with real data)
   */
  private getMockAPY(protocolId: ProtocolId): number {
    const apys: Record<ProtocolId, number> = {
      zest: 6.2,
      alex: 8.5,
      bitflow: 4.8,
      velar: 7.1,
      hermetica: 5.5,
    };
    return apys[protocolId] || 5.0;
  }

  /**
   * Calculate overall portfolio risk score (0-100)
   * 0 = very safe, 100 = very risky
   */
  private calculateRiskScore(
    positions: Position[],
    totalValue: number
  ): number {
    if (totalValue === 0) return 0;

    const riskWeights: Record<RiskLevel, number> = {
      low: 25,
      medium: 50,
      high: 75,
      'very-high': 100,
    };

    const weightedRisk = positions.reduce((sum, pos) => {
      const weight = pos.valueUSD / totalValue;
      const risk = riskWeights[pos.risk];
      return sum + risk * weight;
    }, 0);

    return Math.round(weightedRisk);
  }

  /**
   * Get current APYs for all protocols
   */
  async getAllProtocolAPYs(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _network: Network = 'mainnet'
  ): Promise<ProtocolAPY[]> {
    // FOR HACKATHON: Mock data
    // In production: Fetch from each protocol's API
    // TODO: Use _network parameter when fetching real protocol data

    return PROTOCOL_IDS.map((id) => ({
      protocol: id,
      apy: this.getMockAPY(id),
      tvl: Math.random() * 10_000_000, // Mock TVL
      volume24h: Math.random() * 1_000_000, // Mock volume
      updatedAt: Date.now(),
    }));
  }

  /**
   * Get available opportunities (protocols with better APY)
   */
  async getOpportunities(
    currentPortfolio: Portfolio,
    network: Network = 'mainnet'
  ): Promise<ProtocolAPY[]> {
    const allAPYs = await this.getAllProtocolAPYs(network);
    const currentAPY = currentPortfolio.summary.weightedAverageAPY;

    // Return protocols with higher APY than current
    return allAPYs
      .filter((p) => p.apy > currentAPY)
      .sort((a, b) => b.apy - a.apy);
  }
}

// Export singleton
export const portfolioService = new PortfolioService();
