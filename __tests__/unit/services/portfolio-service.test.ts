import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { portfolioService } from '@/services/portfolio/portfolio-service';

describe('PortfolioService', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getPortfolio', () => {
    it('should fetch portfolio for an address', async () => {
      // Mock to ensure we get positions
      vi.spyOn(Math, 'random').mockReturnValue(0.3);

      const portfolio = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );

      expect(portfolio).toBeDefined();
      expect(portfolio.address).toBe(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7'
      );
      expect(portfolio.positions).toBeInstanceOf(Array);
      expect(portfolio.summary).toBeDefined();
      expect(portfolio.breakdown).toBeDefined();
    });

    it('should calculate weighted average APY correctly', async () => {
      // Mock to ensure we get positions
      vi.spyOn(Math, 'random').mockReturnValue(0.3);

      const portfolio = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );

      expect(portfolio.summary.weightedAverageAPY).toBeGreaterThanOrEqual(0);
      expect(portfolio.summary.weightedAverageAPY).toBeLessThanOrEqual(100);
    });

    it('should calculate daily, monthly, and yearly earnings', async () => {
      // Mock to ensure we get positions
      vi.spyOn(Math, 'random').mockReturnValue(0.3);

      const portfolio = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );

      const { dailyEarnings, monthlyEarnings, yearlyEarnings } =
        portfolio.summary;

      expect(monthlyEarnings).toBe(dailyEarnings * 30);
      expect(yearlyEarnings).toBe(dailyEarnings * 365);
    });

    it('should calculate risk score between 0 and 100', async () => {
      // Mock to ensure we get positions
      vi.spyOn(Math, 'random').mockReturnValue(0.3);

      const portfolio = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );

      expect(portfolio.summary.riskScore).toBeGreaterThanOrEqual(0);
      expect(portfolio.summary.riskScore).toBeLessThanOrEqual(100);
    });

    it('should have breakdown by protocol, asset, and risk', async () => {
      // Mock to ensure we get positions
      vi.spyOn(Math, 'random').mockReturnValue(0.3);

      const portfolio = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );

      expect(portfolio.breakdown.byProtocol).toBeDefined();
      expect(portfolio.breakdown.byAsset).toBeDefined();
      expect(portfolio.breakdown.byRisk).toBeDefined();
    });

    it('should handle portfolio with varying positions', async () => {
      // Multiple fetches will yield different results due to randomness
      const portfolio1 = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );
      const portfolio2 = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );

      // Both should have valid portfolio structure
      expect(portfolio1.positions).toBeInstanceOf(Array);
      expect(portfolio2.positions).toBeInstanceOf(Array);

      // Should have different number of positions (due to randomness)
      // Or at least different amounts
      const hasDifferentData =
        portfolio1.positions.length !== portfolio2.positions.length ||
        portfolio1.totalValueUSD !== portfolio2.totalValueUSD;

      expect(hasDifferentData).toBe(true);
    });
  });

  describe('getAllProtocolAPYs', () => {
    it('should return APYs for all protocols', async () => {
      const apys = await portfolioService.getAllProtocolAPYs('mainnet');

      expect(apys).toBeInstanceOf(Array);
      expect(apys.length).toBe(5); // 5 protocols

      apys.forEach((apy) => {
        expect(apy).toHaveProperty('protocol');
        expect(apy).toHaveProperty('apy');
        expect(apy).toHaveProperty('tvl');
        expect(apy).toHaveProperty('volume24h');
        expect(apy).toHaveProperty('updatedAt');
      });
    });

    it('should have valid APY values', async () => {
      const apys = await portfolioService.getAllProtocolAPYs('mainnet');

      apys.forEach((apy) => {
        expect(apy.apy).toBeGreaterThan(0);
        expect(apy.apy).toBeLessThan(100);
      });
    });
  });

  describe('getOpportunities', () => {
    it('should return protocols with higher APY than current portfolio', async () => {
      // Create a mock portfolio with low APY
      const mockPortfolio = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );

      // Set a low weighted average APY for testing
      mockPortfolio.summary.weightedAverageAPY = 3.0;

      const opportunities = await portfolioService.getOpportunities(
        mockPortfolio,
        'mainnet'
      );

      // All opportunities should have higher APY than 3.0
      opportunities.forEach((opp) => {
        expect(opp.apy).toBeGreaterThan(3.0);
      });
    });

    it('should return opportunities sorted by APY descending', async () => {
      const mockPortfolio = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );
      mockPortfolio.summary.weightedAverageAPY = 3.0;

      const opportunities = await portfolioService.getOpportunities(
        mockPortfolio,
        'mainnet'
      );

      // Check that opportunities are sorted by APY descending
      for (let i = 1; i < opportunities.length; i++) {
        expect(opportunities[i - 1].apy).toBeGreaterThanOrEqual(
          opportunities[i].apy
        );
      }
    });

    it('should return empty array when portfolio has highest APY', async () => {
      const mockPortfolio = await portfolioService.getPortfolio(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7',
        'mainnet'
      );

      // Set a very high weighted average APY
      mockPortfolio.summary.weightedAverageAPY = 100.0;

      const opportunities = await portfolioService.getOpportunities(
        mockPortfolio,
        'mainnet'
      );

      expect(opportunities).toHaveLength(0);
    });
  });
});
