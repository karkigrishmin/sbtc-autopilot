'use client';

import React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePortfolio } from '@/lib/hooks/use-portfolio';
import { useWalletStore } from '@/stores/wallet-store';
import { useAIAnalysis } from '@/lib/hooks/use-ai-agent';
import { Zap } from 'lucide-react';
import { toast } from 'sonner';

export function DemoModeToggle() {
  const [isDemoMode, setIsDemoMode] = useState(false);
  const address = useWalletStore((state) => state.address);
  const { data: portfolio } = usePortfolio(address);
  const { mutate: analyze, isPending } = useAIAnalysis();

  const triggerDemoAnalysis = () => {
    if (!portfolio) {
      toast.error('No portfolio data available');
      return;
    }

    setIsDemoMode(true);
    toast.info('Running demo analysis...');

    // Trigger real analysis
    analyze(undefined, {
      onSuccess: () => {
        setIsDemoMode(false);
        toast.success('Demo analysis complete!');
      },
      onError: (error) => {
        setIsDemoMode(false);
        toast.error(`Demo analysis failed: ${error.message}`);
      },
    });
  };

  return (
    <div className="fixed right-4 top-20 z-40">
      <Button
        variant="outline"
        size="sm"
        onClick={triggerDemoAnalysis}
        disabled={isDemoMode || isPending || !portfolio}
        className="gap-2"
      >
        <Zap className="h-4 w-4" />
        Demo Analysis
        <Badge variant="secondary" className="ml-1">
          For Testing
        </Badge>
      </Button>
    </div>
  );
}
