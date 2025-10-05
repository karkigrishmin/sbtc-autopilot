export const APP_NAME = 'sBTC Autopilot';
export const APP_DESCRIPTION =
  'AI-powered Bitcoin DeFi portfolio manager for Stacks blockchain';

export const STACKS_NETWORK =
  process.env.NEXT_PUBLIC_NETWORK || 'mainnet';
export const STACKS_API_URL =
  process.env.NEXT_PUBLIC_STACKS_API_URL || 'https://api.mainnet.hiro.so';

export const DEFAULT_SLIPPAGE = 0.5; // 0.5%
export const MAX_SLIPPAGE = 5; // 5%

export const REFRESH_INTERVAL = 30000; // 30 seconds

export const SUPPORTED_TOKENS = [
  { symbol: 'sBTC', name: 'Stacked Bitcoin', decimals: 8 },
  { symbol: 'STX', name: 'Stacks', decimals: 6 },
] as const;
