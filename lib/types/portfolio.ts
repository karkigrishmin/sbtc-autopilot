// Portfolio data types for sBTC Autopilot

// Network types
export type Network = 'mainnet' | 'testnet';

// Protocol types
export type ProtocolId = 'zest' | 'alex' | 'bitflow' | 'velar' | 'hermetica';

export type PositionType =
  | 'lending'
  | 'liquidity-pool'
  | 'staking'
  | 'perpetuals';

export type RiskLevel = 'low' | 'medium' | 'high' | 'very-high';

// Protocol information
export interface Protocol {
  id: ProtocolId;
  name: string;
  description: string;
  contractAddress: string;
  contractName: string;
  website: string;
  docs: string;
  logo: string;
  riskLevel: RiskLevel;
  isAudited: boolean;
  auditedBy: string[];
  category: PositionType;
}

// User position in a protocol
export interface Position {
  id: string;
  protocol: ProtocolId;
  protocolName: string;
  type: PositionType;
  asset: string; // 'sBTC', 'STX', etc.
  amount: string; // Raw amount as string
  amountFormatted: string; // "1.234 sBTC"
  valueUSD: number;
  apy: number; // Annual percentage yield
  dailyYield: number; // Daily earnings in USD
  risk: RiskLevel;
  enteredAt: number; // Timestamp
  lastUpdated: number;
  metadata: Record<string, unknown>; // Protocol-specific data
}

// Aggregated portfolio
export interface Portfolio {
  address: string;
  totalValueUSD: number;
  positions: Position[];
  summary: {
    totalPositions: number;
    protocolsUsed: ProtocolId[];
    weightedAverageAPY: number;
    dailyEarnings: number;
    monthlyEarnings: number;
    yearlyEarnings: number;
    riskScore: number; // 0-100
    lastUpdated: number;
  };
  breakdown: {
    byProtocol: Record<ProtocolId, number>; // Value per protocol
    byAsset: Record<string, number>; // Value per asset
    byRisk: Record<RiskLevel, number>; // Value per risk level
  };
}

// Historical portfolio snapshot
export interface PortfolioSnapshot {
  timestamp: number;
  totalValueUSD: number;
  apy: number;
  positions: number;
}

// Protocol APY information
export interface ProtocolAPY {
  protocol: ProtocolId;
  apy: number;
  tvl: number; // Total Value Locked
  volume24h: number;
  updatedAt: number;
}

// Price information
export interface PriceData {
  asset: string;
  priceUSD: number;
  change24h: number;
  updatedAt: number;
}

// API response types
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  timestamp: number;
}
