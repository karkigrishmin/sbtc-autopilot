'use client';

import { RefreshCw, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

import { cn } from '@/lib/utils/cn';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { EmptyState } from '@/components/ui/empty-state';
import { useWallet } from '@/lib/hooks/use-wallet';

interface BalanceDisplayProps {
  className?: string;
  showSTX?: boolean;
  showSBTC?: boolean;
  showRefresh?: boolean;
  compact?: boolean;
}

export function BalanceDisplay({
  className,
  showSTX = true,
  showSBTC = true,
  showRefresh = true,
  compact = false,
}: BalanceDisplayProps) {
  const { isConnected, isLoadingBalance, balance, refreshBalance } =
    useWallet();

  const handleRefresh = async (): Promise<void> => {
    try {
      await refreshBalance();
      toast.success('Balance refreshed');
    } catch {
      toast.error('Failed to refresh balance');
    }
  };

  // Not connected state
  if (!isConnected) {
    return (
      <Card className={cn('', className)}>
        <CardContent className="pt-6">
          <EmptyState
            icon={AlertCircle}
            title="Wallet Not Connected"
            description="Connect your wallet to view your balance"
          />
        </CardContent>
      </Card>
    );
  }

  // Compact view
  if (compact) {
    return (
      <div className={cn('flex items-center gap-4', className)}>
        {showSTX && (
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">STX</span>
            {isLoadingBalance ? (
              <Skeleton className="h-6 w-24" />
            ) : (
              <span className="font-mono text-lg font-semibold">
                {parseFloat(balance.stx).toFixed(2)}
              </span>
            )}
          </div>
        )}

        {showSBTC && (
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">sBTC</span>
            {isLoadingBalance ? (
              <Skeleton className="h-6 w-24" />
            ) : (
              <span className="font-mono text-lg font-semibold">
                {parseFloat(balance.sbtc).toFixed(8)}
              </span>
            )}
          </div>
        )}

        {showRefresh && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoadingBalance}
          >
            <RefreshCw
              className={cn('h-4 w-4', isLoadingBalance && 'animate-spin')}
            />
          </Button>
        )}
      </div>
    );
  }

  // Full card view
  return (
    <Card className={cn('', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Wallet Balance</CardTitle>
        {showRefresh && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoadingBalance}
            className="h-8 w-8 p-0"
          >
            <RefreshCw
              className={cn('h-4 w-4', isLoadingBalance && 'animate-spin')}
            />
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {showSTX && (
          <div>
            <p className="text-xs text-muted-foreground">Stacks (STX)</p>
            {isLoadingBalance ? (
              <Skeleton className="h-8 w-full" />
            ) : (
              <div className="mt-1 font-mono text-2xl font-bold">
                <AnimatedCounter
                  value={parseFloat(balance.stx)}
                  decimals={6}
                  format="number"
                />
                <span className="ml-2 text-base font-normal text-muted-foreground">
                  STX
                </span>
              </div>
            )}
          </div>
        )}

        {showSBTC && (
          <div>
            <p className="text-xs text-muted-foreground">sBTC</p>
            {isLoadingBalance ? (
              <Skeleton className="h-8 w-full" />
            ) : (
              <div className="mt-1 font-mono text-2xl font-bold">
                <AnimatedCounter
                  value={parseFloat(balance.sbtc)}
                  decimals={8}
                  format="number"
                />
                <span className="ml-2 text-base font-normal text-muted-foreground">
                  sBTC
                </span>
              </div>
            )}
          </div>
        )}

        {/* Optional: USD value display (mock for now) */}
        {/* <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground">Total Value (USD)</p>
          <div className="mt-1 font-mono text-xl font-semibold text-green-600 dark:text-green-400">
            ${((parseFloat(balance.stx) * 1.5) + (parseFloat(balance.sbtc) * 40000)).toFixed(2)}
          </div>
        </div> */}
      </CardContent>
    </Card>
  );
}
