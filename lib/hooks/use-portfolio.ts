import { useQuery, useQueryClient } from '@tanstack/react-query';
import { portfolioService } from '@/services/portfolio/portfolio-service';

const PORTFOLIO_QUERY_KEY = 'portfolio';
const APYS_QUERY_KEY = 'protocol-apys';
const OPPORTUNITIES_QUERY_KEY = 'opportunities';

/**
 * Hook to fetch user portfolio
 */
export function usePortfolio(address: string | null) {
  return useQuery({
    queryKey: [PORTFOLIO_QUERY_KEY, address],
    queryFn: () => {
      if (!address) {
        throw new Error('No address provided');
      }
      return portfolioService.getPortfolio(address);
    },
    enabled: !!address,
    staleTime: 30 * 1000, // 30 seconds
    refetchInterval: 60 * 1000, // Refetch every minute
    retry: 3,
  });
}

/**
 * Hook to fetch protocol APYs
 */
export function useProtocolAPYs() {
  return useQuery({
    queryKey: [APYS_QUERY_KEY],
    queryFn: () => portfolioService.getAllProtocolAPYs(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 5 * 60 * 1000,
  });
}

/**
 * Hook to manually refetch portfolio
 */
export function useRefreshPortfolio() {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({ queryKey: [PORTFOLIO_QUERY_KEY] });
  };
}

/**
 * Hook to get opportunities
 */
export function useOpportunities(address: string | null) {
  const { data: portfolio } = usePortfolio(address);

  return useQuery({
    queryKey: [OPPORTUNITIES_QUERY_KEY, address],
    queryFn: () => {
      if (!portfolio) {
        throw new Error('No portfolio data');
      }
      return portfolioService.getOpportunities(portfolio);
    },
    enabled: !!portfolio,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Hook to get portfolio summary metrics
 */
export function usePortfolioSummary(address: string | null) {
  const { data: portfolio, isLoading, error } = usePortfolio(address);

  return {
    totalValueUSD: portfolio?.totalValueUSD ?? 0,
    totalPositions: portfolio?.summary.totalPositions ?? 0,
    weightedAverageAPY: portfolio?.summary.weightedAverageAPY ?? 0,
    dailyEarnings: portfolio?.summary.dailyEarnings ?? 0,
    monthlyEarnings: portfolio?.summary.monthlyEarnings ?? 0,
    yearlyEarnings: portfolio?.summary.yearlyEarnings ?? 0,
    riskScore: portfolio?.summary.riskScore ?? 0,
    isLoading,
    error,
  };
}
