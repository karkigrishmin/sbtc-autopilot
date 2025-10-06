'use client';

import { Brain, ArrowRight, AlertTriangle, Lightbulb } from 'lucide-react';
import type { Portfolio } from '@/lib/types/portfolio';
import type { AIDecision } from '@/lib/types/ai';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatUSD, formatAPY } from '@/lib/utils/portfolio';
import { formatTimeAgo } from '@/lib/utils/portfolio';

interface AIAgentPanelProps {
  portfolio: Portfolio;
  latestDecision: AIDecision | null;
}

const ACTION_LABELS: Record<string, string> = {
  rebalance: 'Rebalance',
  hold: 'Hold',
  alert: 'Alert',
  exit: 'Exit',
  enter: 'Enter',
};

const ACTION_VARIANTS: Record<
  string,
  'default' | 'secondary' | 'destructive' | 'outline'
> = {
  rebalance: 'default',
  hold: 'secondary',
  alert: 'outline',
  exit: 'destructive',
  enter: 'default',
};

export function AIAgentPanel({ latestDecision }: AIAgentPanelProps) {
  if (!latestDecision) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Agent
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center space-y-3 py-8 text-center">
            <Brain className="h-12 w-12 text-muted-foreground" />
            <div>
              <p className="font-medium">No Analysis Yet</p>
              <p className="text-sm text-muted-foreground">
                Click &ldquo;Analyze Portfolio&rdquo; to get AI-powered
                recommendations
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const decision = latestDecision;
  const confidencePercent = Math.round(decision.confidence * 100);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Agent
          </CardTitle>
          <span className="text-xs text-muted-foreground">
            {formatTimeAgo(decision.timestamp)}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Action and Confidence */}
        <div className="flex items-center justify-between">
          <Badge variant={ACTION_VARIANTS[decision.action]}>
            {ACTION_LABELS[decision.action]}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {confidencePercent}% confidence
          </span>
        </div>

        {/* Recommendation */}
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-sm font-medium">{decision.recommendation}</p>
        </div>

        {/* Reasoning */}
        <div>
          <h4 className="mb-2 text-sm font-semibold">Reasoning</h4>
          <p className="text-sm text-muted-foreground">{decision.reasoning}</p>
        </div>

        {/* Rebalance Details */}
        {decision.rebalance && (
          <div className="space-y-3 rounded-lg border p-3">
            <h4 className="text-sm font-semibold">Rebalance Plan</h4>
            <div className="flex items-center gap-2 text-sm">
              <div className="flex-1">
                <div className="text-muted-foreground">From</div>
                <div className="font-medium capitalize">
                  {decision.rebalance.from.protocol}
                </div>
                <div className="text-xs text-muted-foreground">
                  {formatUSD(decision.rebalance.from.valueUSD)}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <div className="flex-1">
                <div className="text-muted-foreground">To</div>
                <div className="font-medium capitalize">
                  {decision.rebalance.to.protocol}
                </div>
                <div className="text-xs text-green-600">
                  {formatAPY(decision.rebalance.to.estimatedAPY)} APY
                </div>
              </div>
            </div>
            <div className="border-t pt-2">
              <div className="text-xs text-muted-foreground">
                Expected Improvement
              </div>
              <div className="mt-1 flex items-center gap-4 text-sm">
                <div>
                  <span className="text-green-600">
                    +
                    {decision.rebalance.expectedImprovement.apyIncrease.toFixed(
                      2
                    )}
                    %
                  </span>{' '}
                  APY
                </div>
                <div>
                  <span className="text-green-600">
                    +
                    {formatUSD(
                      decision.rebalance.expectedImprovement
                        .yearlyEarningsIncrease
                    )}
                  </span>{' '}
                  /year
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Risks */}
        {decision.risks && decision.risks.length > 0 && (
          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              Risks
            </h4>
            <ul className="space-y-1">
              {decision.risks.map((risk, index) => (
                <li key={index} className="text-sm text-muted-foreground">
                  • {risk.description}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Alternatives */}
        {decision.alternatives && decision.alternatives.length > 0 && (
          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Lightbulb className="h-4 w-4 text-blue-600" />
              Alternatives
            </h4>
            <div className="space-y-2">
              {decision.alternatives.slice(0, 2).map((alt, index) => (
                <div key={index} className="rounded-lg border p-2 text-xs">
                  <div className="font-medium">{alt.action}</div>
                  <div className="mt-1 text-muted-foreground">
                    Pros: {alt.pros.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View Details Button */}
        <Button variant="outline" size="sm" className="w-full">
          View Full Analysis
        </Button>
      </CardContent>
    </Card>
  );
}
