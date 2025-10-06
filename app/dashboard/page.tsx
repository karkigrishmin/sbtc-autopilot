'use client';

import { motion } from 'framer-motion';
import {
  Wallet,
  TrendingUp,
  DollarSign,
  Target,
  Activity,
  RefreshCw,
} from 'lucide-react';
import { useWalletStore } from '@/stores/wallet-store';
import { useAIStore } from '@/stores/ai-store';
import {
  usePortfolio,
  useProtocolAPYs,
  useRefreshPortfolio,
} from '@/lib/hooks/use-portfolio';
import {
  useAutoRefresh,
  useRefreshOnFocus,
} from '@/lib/hooks/use-auto-refresh';
import { StatCard } from '@/components/ui/stat-card';
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { PositionsTable } from '@/components/dashboard/positions-table';
import { PortfolioChart } from '@/components/dashboard/portfolio-chart';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { ProtocolsOverview } from '@/components/dashboard/protocols-overview';
import { AIAgentPanel } from '@/components/dashboard/ai-agent-panel';
import { DemoModeToggle } from '@/components/dashboard/demo-mode-toggle';
import { formatUSD, formatAPY } from '@/lib/utils/portfolio';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  const address = useWalletStore((state) => state.address);
  const connect = useWalletStore((state) => state.connect);
  const latestDecision = useAIStore((state) => state.latestDecision);

  const {
    data: portfolio,
    isLoading: isLoadingPortfolio,
    error: portfolioError,
    refetch: refetchPortfolio,
  } = usePortfolio(address);

  const { data: protocols, isLoading: isLoadingProtocols } = useProtocolAPYs();

  const refreshPortfolio = useRefreshPortfolio();

  // Auto-refresh every 60 seconds
  useAutoRefresh(
    () => {
      refetchPortfolio();
    },
    60000,
    !!address
  );

  // Refresh on window focus
  useRefreshOnFocus(() => {
    if (address) {
      refetchPortfolio();
    }
  });

  // Handle manual refresh
  const handleRefresh = (): void => {
    refreshPortfolio();
  };

  // Not connected state
  if (!address) {
    return (
      <div className="container mx-auto p-6">
        <EmptyState
          icon={Wallet}
          title="Connect Your Wallet"
          description="Connect your wallet to view your sBTC portfolio and get AI-powered recommendations."
          action={{
            label: 'Connect Wallet',
            onClick: connect,
          }}
        />
      </div>
    );
  }

  // Loading state
  if (isLoadingPortfolio || isLoadingProtocols) {
    return (
      <div className="container mx-auto space-y-6 p-6">
        {/* Stats Skeleton */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <LoadingSkeleton variant="stat" count={4} />
        </div>

        {/* Chart Skeleton */}
        <LoadingSkeleton variant="card" className="h-96" />

        {/* Table Skeleton */}
        <LoadingSkeleton variant="table" />
      </div>
    );
  }

  // Error state
  if (portfolioError || !portfolio) {
    return (
      <div className="container mx-auto p-6">
        <EmptyState
          icon={Activity}
          title="Failed to Load Portfolio"
          description="We couldn't load your portfolio data. Please try again."
          action={{
            label: 'Retry',
            onClick: handleRefresh,
          }}
        />
      </div>
    );
  }

  // Calculate stats
  const totalValue = portfolio.totalValueUSD;
  const totalPositions = portfolio.summary.totalPositions;
  const avgAPY = portfolio.summary.weightedAverageAPY;
  const monthlyEarnings = portfolio.summary.monthlyEarnings;

  return (
    <div className="container mx-auto space-y-6 p-6">
      <DemoModeToggle />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your sBTC portfolio with AI-powered insights
          </p>
        </div>
        <Button onClick={handleRefresh} variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>

      {/* Stats Grid */}
      <motion.div
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Value"
            value={formatUSD(totalValue)}
            icon={DollarSign}
            variant="primary"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Active Positions"
            value={totalPositions.toString()}
            icon={Wallet}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Average APY"
            value={formatAPY(avgAPY)}
            icon={TrendingUp}
            variant="success"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Monthly Earnings"
            value={formatUSD(monthlyEarnings)}
            icon={Target}
            variant="info"
          />
        </motion.div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - 2/3 width */}
        <div className="space-y-6 lg:col-span-2">
          {/* Portfolio Chart */}
          <PortfolioChart portfolio={portfolio} />

          {/* Positions Table */}
          <div>
            <h2 className="mb-4 text-xl font-semibold">Your Positions</h2>
            <PositionsTable positions={portfolio.positions} />
          </div>

          {/* Protocols Overview */}
          {protocols && (
            <ProtocolsOverview
              protocols={protocols}
              currentPositions={portfolio.positions}
            />
          )}
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-6">
          {/* AI Agent Panel */}
          <AIAgentPanel portfolio={portfolio} />

          {/* Quick Actions */}
          <QuickActions portfolio={portfolio} latestDecision={latestDecision} />
        </div>
      </div>
    </div>
  );
}
