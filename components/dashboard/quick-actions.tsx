'use client';

import {
  Brain,
  MessageSquare,
  Zap,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type { Portfolio } from '@/lib/types/portfolio';
import type { AIDecision } from '@/lib/types/ai';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAIAnalysis } from '@/lib/hooks/use-ai-agent';
import { useAIStore } from '@/stores/ai-store';
import { toast } from '@/lib/hooks/use-toast';

interface QuickActionsProps {
  portfolio: Portfolio;
  latestDecision: AIDecision | null;
}

export function QuickActions({ portfolio, latestDecision }: QuickActionsProps) {
  const { mutate: analyzePortfolio, isPending: isAnalyzing } = useAIAnalysis();
  const { setIsChatOpen, goals } = useAIStore();

  const handleAnalyze = (): void => {
    analyzePortfolio(undefined, {
      onSuccess: () => {
        toast({
          title: 'Analysis Complete',
          description:
            'AI has analyzed your portfolio and generated recommendations.',
        });
      },
      onError: (error) => {
        toast({
          title: 'Analysis Failed',
          description: error.message,
          variant: 'destructive',
        });
      },
    });
  };

  const handleChat = (): void => {
    setIsChatOpen(true);
  };

  const handleExecute = (): void => {
    toast({
      title: 'Execution Not Implemented',
      description: 'This feature will be available in Phase 3.',
    });
  };

  // Portfolio health checks
  const avgAPY = portfolio.summary.weightedAverageAPY;
  const targetAPY = goals.targetAPY;
  const apyMeetsTarget = avgAPY >= targetAPY;

  const riskScore = portfolio.summary.riskScore;
  const riskLevel = riskScore < 30 ? 'low' : riskScore < 60 ? 'medium' : 'high';

  const protocolCount = portfolio.summary.protocolsUsed.length;
  const isDiversified = protocolCount >= 3;

  const canExecute =
    latestDecision?.action === 'rebalance' && latestDecision.confidence > 0.7;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Action Buttons */}
        <div className="grid gap-2">
          <Button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full justify-start"
            variant="default"
          >
            <Brain className="mr-2 h-4 w-4" />
            {isAnalyzing ? 'Analyzing...' : 'Analyze Portfolio'}
          </Button>

          <Button
            onClick={handleChat}
            variant="outline"
            className="w-full justify-start"
          >
            <MessageSquare className="mr-2 h-4 w-4" />
            Chat with AI
          </Button>

          {canExecute && (
            <Button
              onClick={handleExecute}
              variant="secondary"
              className="w-full justify-start"
            >
              <Zap className="mr-2 h-4 w-4" />
              Execute Recommendation
            </Button>
          )}
        </div>

        {/* Portfolio Health */}
        <div className="space-y-3 border-t pt-4">
          <h4 className="text-sm font-semibold">Portfolio Health</h4>

          <div className="space-y-2">
            {/* APY Target */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">APY Target</span>
              <div className="flex items-center gap-2">
                <span>
                  {avgAPY.toFixed(2)}% / {targetAPY.toFixed(2)}%
                </span>
                {apyMeetsTarget ? (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                )}
              </div>
            </div>

            {/* Risk Level */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Risk Level</span>
              <div className="flex items-center gap-2">
                <span className="capitalize">{riskLevel}</span>
                <div
                  className={`h-2 w-2 rounded-full ${
                    riskLevel === 'low'
                      ? 'bg-green-600'
                      : riskLevel === 'medium'
                        ? 'bg-yellow-600'
                        : 'bg-red-600'
                  }`}
                />
              </div>
            </div>

            {/* Diversification */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Diversification</span>
              <div className="flex items-center gap-2">
                <span>{protocolCount} protocols</span>
                {isDiversified ? (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
