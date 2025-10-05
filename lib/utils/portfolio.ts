import type { Position, RiskLevel } from '@/lib/types/portfolio';

/**
 * Format USD value
 */
export function formatUSD(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format APY percentage
 */
export function formatAPY(apy: number): string {
  return `${apy.toFixed(2)}%`;
}

/**
 * Format large numbers with K, M, B suffixes
 */
export function formatCompactNumber(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)}B`;
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(2)}K`;
  }
  return formatUSD(value);
}

/**
 * Get risk color (Tailwind class)
 */
export function getRiskColor(risk: RiskLevel): string {
  const colors: Record<RiskLevel, string> = {
    low: 'text-green-600',
    medium: 'text-yellow-600',
    high: 'text-orange-600',
    'very-high': 'text-red-600',
  };
  return colors[risk];
}

/**
 * Get risk badge variant
 */
export function getRiskBadgeVariant(
  risk: RiskLevel
): 'default' | 'secondary' | 'destructive' | 'outline' {
  const variants: Record<
    RiskLevel,
    'default' | 'secondary' | 'destructive' | 'outline'
  > = {
    low: 'default',
    medium: 'secondary',
    high: 'outline',
    'very-high': 'destructive',
  };
  return variants[risk];
}

/**
 * Get risk label
 */
export function getRiskLabel(risk: RiskLevel): string {
  const labels: Record<RiskLevel, string> = {
    low: 'Low Risk',
    medium: 'Medium Risk',
    high: 'High Risk',
    'very-high': 'Very High Risk',
  };
  return labels[risk];
}

/**
 * Sort positions by value (descending)
 */
export function sortPositionsByValue(positions: Position[]): Position[] {
  return [...positions].sort((a, b) => b.valueUSD - a.valueUSD);
}

/**
 * Sort positions by APY (descending)
 */
export function sortPositionsByAPY(positions: Position[]): Position[] {
  return [...positions].sort((a, b) => b.apy - a.apy);
}

/**
 * Get top positions by value
 */
export function getTopPositions(
  positions: Position[],
  count: number = 5
): Position[] {
  return sortPositionsByValue(positions).slice(0, count);
}

/**
 * Filter positions by protocol
 */
export function filterPositionsByProtocol(
  positions: Position[],
  protocolId: string
): Position[] {
  return positions.filter((pos) => pos.protocol === protocolId);
}

/**
 * Filter positions by risk level
 */
export function filterPositionsByRisk(
  positions: Position[],
  riskLevel: RiskLevel
): Position[] {
  return positions.filter((pos) => pos.risk === riskLevel);
}

/**
 * Calculate percentage of total
 */
export function calculatePercentage(part: number, total: number): number {
  if (total === 0) return 0;
  return (part / total) * 100;
}

/**
 * Format percentage
 */
export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

/**
 * Format sBTC amount
 */
export function formatSBTC(amount: string | number): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return `${num.toFixed(8)} sBTC`;
}

/**
 * Format time ago
 */
export function formatTimeAgo(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);

  if (months > 0) return `${months} month${months > 1 ? 's' : ''} ago`;
  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  return 'Just now';
}
