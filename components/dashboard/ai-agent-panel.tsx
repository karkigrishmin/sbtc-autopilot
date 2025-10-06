'use client';

import React from 'react';
import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { Portfolio } from '@/lib/types/portfolio';
import { useAIStore } from '@/stores/ai-store';
import { useAIAnalysis } from '@/lib/hooks/use-ai-agent';
import { formatUSD, formatAPY } from '@/lib/utils/portfolio';
import {
  Bot,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Info,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

interface AIAgentPanelProps {
  portfolio: Portfolio;
}

export function AIAgentPanel({}: AIAgentPanelProps) {
  const [expanded, setExpanded] = useState(true);
  const latestDecision = useAIStore((state) => state.latestDecision);
  const isAnalyzing = useAIStore((state) => state.isAnalyzing);
  const { mutate: analyze } = useAIAnalysis();

  const handleAnalyze = () => {
    analyze(undefined, {
      onSuccess: () => {
        toast.success('AI analysis complete!');
      },
      onError: (error) => {
        toast.error(`Analysis failed: ${error.message}`);
      },
    });
  };

  // Get status based on latest decision
  const getStatus = () => {
    if (isAnalyzing) return 'analyzing';
    if (!latestDecision) return 'idle';

    const timeSinceDecision = Date.now() - latestDecision.timestamp;
    const hoursAgo = timeSinceDecision / (1000 * 60 * 60);

    if (hoursAgo > 24) return 'stale';
    return 'active';
  };

  const status = getStatus();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="relative overflow-hidden border-2">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 opacity-10" />

        {/* Animated Sparkles Effect */}
        {status === 'analyzing' && (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-purple-500/20 blur-3xl" />
          </div>
        )}

        <CardHeader className="relative">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-full',
                  status === 'analyzing'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600'
                )}
                animate={
                  status === 'analyzing'
                    ? { scale: [1, 1.1, 1], rotate: [0, 180, 360] }
                    : {}
                }
                transition={{
                  duration: 2,
                  repeat: status === 'analyzing' ? Infinity : 0,
                }}
              >
                <Bot className="h-6 w-6 text-white" />
              </motion.div>

              <div>
                <h3 className="flex items-center gap-2 text-xl font-bold">
                  AI Autopilot
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                </h3>
                <p className="text-sm text-muted-foreground">
                  {status === 'analyzing'
                    ? 'Analyzing your portfolio...'
                    : status === 'idle'
                      ? 'Ready to analyze'
                      : latestDecision
                        ? `Last analysis: ${new Date(latestDecision.timestamp).toLocaleTimeString()}`
                        : 'No recent analysis'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge
                variant={
                  status === 'analyzing'
                    ? 'default'
                    : status === 'active'
                      ? 'default'
                      : 'secondary'
                }
                className={cn(status === 'analyzing' && 'animate-pulse')}
              >
                {status === 'analyzing' ? (
                  <>
                    <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                    Analyzing
                  </>
                ) : status === 'active' ? (
                  <>
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                    Active
                  </>
                ) : status === 'stale' ? (
                  <>
                    <RefreshCw className="mr-1 h-3 w-3" />
                    Update Needed
                  </>
                ) : (
                  'Idle'
                )}
              </Badge>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? '−' : '+'}
              </Button>
            </div>
          </div>
        </CardHeader>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="relative space-y-6">
                {/* If analyzing, show loading state */}
                {status === 'analyzing' && (
                  <div className="space-y-4 py-8 text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="inline-block"
                    >
                      <Sparkles className="h-12 w-12 text-purple-500" />
                    </motion.div>
                    <div>
                      <p className="font-medium">Analyzing your portfolio...</p>
                      <p className="text-sm text-muted-foreground">
                        AI is evaluating opportunities across all protocols
                      </p>
                    </div>
                    <Progress value={75} className="mx-auto w-64" />
                  </div>
                )}

                {/* If no decision yet, show call to action */}
                {!latestDecision && status !== 'analyzing' && (
                  <div className="space-y-4 py-8 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                      <Sparkles className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <p className="text-lg font-medium">
                        Let AI optimize your portfolio
                      </p>
                      <p className="mx-auto max-w-md text-sm text-muted-foreground">
                        Get personalized recommendations to improve your returns
                        while managing risk
                      </p>
                    </div>
                    <Button
                      size="lg"
                      onClick={handleAnalyze}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      <Sparkles className="mr-2 h-4 w-4" />
                      Start AI Analysis
                    </Button>
                  </div>
                )}

                {/* If we have a decision, show recommendation */}
                {latestDecision && status !== 'analyzing' && (
                  <div className="space-y-6">
                    {/* Action Header */}
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full',
                          latestDecision.action === 'rebalance'
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                            : latestDecision.action === 'hold'
                              ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                              : 'bg-gradient-to-r from-yellow-500 to-amber-500'
                        )}
                      >
                        {latestDecision.action === 'rebalance' ? (
                          <TrendingUp className="h-6 w-6 text-white" />
                        ) : latestDecision.action === 'hold' ? (
                          <CheckCircle2 className="h-6 w-6 text-white" />
                        ) : (
                          <AlertTriangle className="h-6 w-6 text-white" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <h4 className="text-lg font-semibold capitalize">
                            {latestDecision.action}
                          </h4>
                          <Badge variant="secondary">
                            {(latestDecision.confidence * 100).toFixed(0)}%
                            confidence
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {latestDecision.recommendation}
                        </p>
                      </div>
                    </div>

                    {/* Reasoning */}
                    <div className="rounded-lg bg-accent/50 p-4">
                      <div className="flex items-start gap-2">
                        <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" />
                        <div>
                          <p className="mb-1 text-sm font-medium">
                            AI Reasoning
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {latestDecision.reasoning}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Rebalance Details */}
                    {latestDecision.action === 'rebalance' &&
                      latestDecision.rebalance && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {/* Expected APY */}
                            <div className="rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 p-4 dark:from-green-950/20 dark:to-emerald-950/20">
                              <p className="mb-1 text-sm text-muted-foreground">
                                Expected APY
                              </p>
                              <p className="text-2xl font-bold text-green-600">
                                {formatAPY(
                                  latestDecision.rebalance.to.estimatedAPY
                                )}
                              </p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                +
                                {latestDecision.rebalance.expectedImprovement.apyIncrease.toFixed(
                                  2
                                )}
                                % improvement
                              </p>
                            </div>

                            {/* Daily Increase */}
                            <div className="rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 p-4 dark:from-purple-950/20 dark:to-pink-950/20">
                              <p className="mb-1 text-sm text-muted-foreground">
                                Daily Increase
                              </p>
                              <p className="text-2xl font-bold text-purple-600">
                                {formatUSD(
                                  latestDecision.rebalance.expectedImprovement
                                    .dailyEarningsIncrease
                                )}
                              </p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                per day
                              </p>
                            </div>

                            {/* Yearly Increase */}
                            <div className="rounded-lg bg-gradient-to-br from-orange-50 to-amber-50 p-4 dark:from-orange-950/20 dark:to-amber-950/20">
                              <p className="mb-1 text-sm text-muted-foreground">
                                Yearly Increase
                              </p>
                              <p className="text-2xl font-bold text-orange-600">
                                {formatUSD(
                                  latestDecision.rebalance.expectedImprovement
                                    .yearlyEarningsIncrease
                                )}
                              </p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                per year
                              </p>
                            </div>
                          </div>

                          {/* Move Details */}
                          <div className="flex items-center gap-4 rounded-lg bg-accent/30 p-4">
                            <div className="flex-1">
                              <p className="text-sm text-muted-foreground">
                                From
                              </p>
                              <p className="font-medium capitalize">
                                {latestDecision.rebalance.from.protocol}
                              </p>
                              <p className="text-sm">
                                {latestDecision.rebalance.from.amount} sBTC
                              </p>
                            </div>

                            <ArrowRight className="h-6 w-6 text-muted-foreground" />

                            <div className="flex-1">
                              <p className="text-sm text-muted-foreground">
                                To
                              </p>
                              <p className="font-medium capitalize">
                                {latestDecision.rebalance.to.protocol}
                              </p>
                              <p className="text-sm text-green-600">
                                {formatAPY(
                                  latestDecision.rebalance.to.estimatedAPY
                                )}{' '}
                                APY
                              </p>
                            </div>
                          </div>

                          {/* Execute Button */}
                          <Button
                            size="lg"
                            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                            onClick={() => {
                              toast.info(
                                'Transaction execution will be implemented in Phase 3!'
                              );
                            }}
                          >
                            <TrendingUp className="mr-2 h-4 w-4" />
                            Execute Recommendation
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      )}

                    {/* Risks */}
                    {latestDecision.risks &&
                      latestDecision.risks.length > 0 && (
                        <div className="space-y-2">
                          <p className="flex items-center gap-2 text-sm font-medium">
                            <AlertTriangle className="h-4 w-4" />
                            Risks to Consider
                          </p>
                          {latestDecision.risks.map((risk, index) => (
                            <div
                              key={index}
                              className="flex items-start gap-2 rounded-lg border border-yellow-200 bg-yellow-50 p-3 dark:border-yellow-900 dark:bg-yellow-950/20"
                            >
                              <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-yellow-600" />
                              <div className="flex-1">
                                <p className="text-sm font-medium text-yellow-900 dark:text-yellow-100">
                                  {risk.level.toUpperCase()} Risk
                                </p>
                                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                  {risk.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                    {/* Alternatives */}
                    {latestDecision.alternatives &&
                      latestDecision.alternatives.length > 0 && (
                        <details className="group">
                          <summary className="flex cursor-pointer items-center gap-2 text-sm font-medium transition-colors hover:text-purple-600">
                            <span>Alternative Actions</span>
                            <span className="text-xs text-muted-foreground">
                              ({latestDecision.alternatives.length})
                            </span>
                          </summary>
                          <div className="mt-3 space-y-3">
                            {latestDecision.alternatives.map((alt, index) => (
                              <div
                                key={index}
                                className="rounded-lg border bg-accent/30 p-3"
                              >
                                <p className="mb-2 text-sm font-medium">
                                  {alt.action}
                                </p>
                                <div className="grid grid-cols-2 gap-4 text-xs">
                                  <div>
                                    <p className="mb-1 font-medium text-green-600">
                                      Pros:
                                    </p>
                                    <ul className="space-y-1">
                                      {alt.pros.map((pro, i) => (
                                        <li
                                          key={i}
                                          className="flex items-start gap-1"
                                        >
                                          <CheckCircle2 className="mt-0.5 h-3 w-3 flex-shrink-0" />
                                          {pro}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <p className="mb-1 font-medium text-red-600">
                                      Cons:
                                    </p>
                                    <ul className="space-y-1">
                                      {alt.cons.map((con, i) => (
                                        <li
                                          key={i}
                                          className="flex items-start gap-1"
                                        >
                                          <AlertTriangle className="mt-0.5 h-3 w-3 flex-shrink-0" />
                                          {con}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </details>
                      )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 border-t pt-4">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={handleAnalyze}
                      >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Re-analyze
                      </Button>

                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          useAIStore.getState().setIsChatOpen(true);
                        }}
                      >
                        <Sparkles className="mr-2 h-4 w-4" />
                        Ask AI
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}
