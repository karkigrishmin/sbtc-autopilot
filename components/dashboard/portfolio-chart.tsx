'use client';

import { useTheme } from 'next-themes';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import type { Portfolio, ProtocolId } from '@/lib/types/portfolio';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatUSD, formatAPY, formatPercentage } from '@/lib/utils/portfolio';

interface PortfolioChartProps {
  portfolio: Portfolio;
}

const PROTOCOL_COLORS_LIGHT: Record<ProtocolId, string> = {
  zest: '#8B5CF6',
  alex: '#F97316',
  bitflow: '#3B82F6',
  velar: '#EC4899',
  hermetica: '#10B981',
};

const PROTOCOL_COLORS_DARK: Record<ProtocolId, string> = {
  zest: '#A78BFA',
  alex: '#FB923C',
  bitflow: '#60A5FA',
  velar: '#F0ABFC',
  hermetica: '#34D399',
};

const PROTOCOL_NAMES: Record<ProtocolId, string> = {
  zest: 'Zest',
  alex: 'ALEX',
  bitflow: 'Bitflow',
  velar: 'Velar',
  hermetica: 'Hermetica',
};

export function PortfolioChart({ portfolio }: PortfolioChartProps) {
  const { theme } = useTheme();

  // Get protocol colors based on theme
  const PROTOCOL_COLORS =
    theme === 'dark' ? PROTOCOL_COLORS_DARK : PROTOCOL_COLORS_LIGHT;

  // Prepare chart data
  const chartData = Object.entries(portfolio.breakdown.byProtocol).map(
    ([protocol, value]) => ({
      name: PROTOCOL_NAMES[protocol as ProtocolId],
      value,
      percentage: (value / portfolio.totalValueUSD) * 100,
      protocol: protocol as ProtocolId,
    })
  );

  // Custom label renderer
  const renderLabel = (entry: { percentage: number; name: string }): string => {
    if (entry.percentage < 5) return ''; // Hide labels for small slices
    return `${entry.percentage.toFixed(0)}%`;
  };

  // Custom tooltip
  const CustomTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{
      payload: { name: string; value: number; percentage: number };
    }>;
  }) => {
    if (active && payload && Array.isArray(payload) && payload.length > 0) {
      const data = payload[0].payload;
      return (
        <div className="rounded-lg border bg-background p-3 shadow-lg">
          <p className="font-semibold">{data.name}</p>
          <p className="text-sm text-muted-foreground">
            {formatUSD(data.value)}
          </p>
          <p className="text-sm text-muted-foreground">
            {formatPercentage(data.percentage)}
          </p>
        </div>
      );
    }
    return null;
  };

  // Calculate stats
  const protocolCount = portfolio.summary.protocolsUsed.length;
  const avgAPY = portfolio.summary.weightedAverageAPY;
  const riskScore = portfolio.summary.riskScore;
  const yearlyEarnings = portfolio.summary.yearlyEarnings;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Allocation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Chart */}
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderLabel}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry) => (
                  <Cell
                    key={`cell-${entry.protocol}`}
                    fill={PROTOCOL_COLORS[entry.protocol]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                formatter={(value: string) => (
                  <span className="text-sm">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground">Protocols</div>
              <div className="text-2xl font-bold">{protocolCount}</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground">Avg APY</div>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {formatAPY(avgAPY)}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground">Risk Score</div>
              <div className="text-2xl font-bold">{riskScore}/100</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground">Yearly</div>
              <div className="text-2xl font-bold">
                {formatUSD(yearlyEarnings)}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
