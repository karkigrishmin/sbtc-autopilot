'use client';

import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils/cn';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { StatCardProps } from '@/lib/types/components';

const statCardVariants = cva('', {
  variants: {
    variant: {
      default: 'border-border',
      success: 'border-green-500/20 bg-green-500/5 dark:bg-green-500/10',
      warning: 'border-yellow-500/20 bg-yellow-500/5 dark:bg-yellow-500/10',
      danger: 'border-red-500/20 bg-red-500/5 dark:bg-red-500/10',
      info: 'border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10',
      primary: 'border-bitcoin-500/20 bg-bitcoin-500/5 dark:bg-bitcoin-500/10',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const trendVariants = cva(
  'inline-flex items-center gap-1 text-sm font-medium',
  {
    variants: {
      trend: {
        up: 'text-green-600 dark:text-green-400',
        down: 'text-red-600 dark:text-red-400',
        neutral: 'text-muted-foreground',
      },
    },
    defaultVariants: {
      trend: 'neutral',
    },
  }
);

export function StatCard({
  title,
  value,
  change,
  trend = 'neutral',
  icon: Icon,
  loading = false,
  variant = 'default',
  className,
}: StatCardProps & VariantProps<typeof statCardVariants>) {
  if (loading) {
    return (
      <Card className={cn(statCardVariants({ variant }), className)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <Skeleton className="h-4 w-24" />
          {Icon && <Skeleton className="h-4 w-4 rounded" />}
        </CardHeader>
        <CardContent>
          <Skeleton className="mb-2 h-8 w-32" />
          <Skeleton className="h-4 w-16" />
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={cn(statCardVariants({ variant }), className)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          {Icon && (
            <Icon
              className="h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
          )}
        </CardHeader>
        <CardContent>
          <motion.div
            className="text-2xl font-bold"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            {value}
          </motion.div>
          {change !== undefined && (
            <div className={cn(trendVariants({ trend }), 'mt-1')}>
              {trend === 'up' && <TrendingUp className="h-4 w-4" />}
              {trend === 'down' && <TrendingDown className="h-4 w-4" />}
              <span>
                {change > 0 && '+'}
                {change.toFixed(2)}%
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
