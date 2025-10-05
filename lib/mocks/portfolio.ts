/**
 * Mock data for portfolio-related tests (for future use)
 */

/**
 * Mock portfolio position
 */
export interface MockPosition {
  id: string;
  protocol: string;
  type: 'lending' | 'liquidity' | 'staking';
  amount: string;
  value: string;
  apy: number;
}

/**
 * Mock portfolio positions
 */
export const mockPositions: MockPosition[] = [
  {
    id: '1',
    protocol: 'StackingDAO',
    type: 'staking',
    amount: '1000.00',
    value: '1250.00',
    apy: 12.5,
  },
  {
    id: '2',
    protocol: 'ALEX',
    type: 'liquidity',
    amount: '500.00',
    value: '525.00',
    apy: 8.3,
  },
  {
    id: '3',
    protocol: 'Arkadiko',
    type: 'lending',
    amount: '2000.00',
    value: '2100.00',
    apy: 5.2,
  },
];

/**
 * Mock protocol data
 */
export interface MockProtocol {
  id: string;
  name: string;
  tvl: string;
  apy: number;
  category: string;
}

/**
 * Mock DeFi protocols
 */
export const mockProtocols: MockProtocol[] = [
  {
    id: 'stackingdao',
    name: 'StackingDAO',
    tvl: '15000000',
    apy: 12.5,
    category: 'Staking',
  },
  {
    id: 'alex',
    name: 'ALEX',
    tvl: '8000000',
    apy: 8.3,
    category: 'DEX',
  },
  {
    id: 'arkadiko',
    name: 'Arkadiko',
    tvl: '12000000',
    apy: 5.2,
    category: 'Lending',
  },
  {
    id: 'velar',
    name: 'Velar',
    tvl: '6000000',
    apy: 10.1,
    category: 'DEX',
  },
];

/**
 * Mock portfolio summary
 */
export const mockPortfolioSummary = {
  totalValue: '3875.00',
  totalPositions: 3,
  averageApy: 8.67,
  change24h: 125.5,
  changePercent24h: 3.35,
};
