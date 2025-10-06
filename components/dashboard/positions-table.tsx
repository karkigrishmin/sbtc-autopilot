'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, ShieldCheck } from 'lucide-react';
import type { Position } from '@/lib/types/portfolio';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import {
  formatUSD,
  formatAPY,
  formatSBTC,
  getRiskLabel,
  getRiskBadgeVariant,
} from '@/lib/utils/portfolio';

interface PositionsTableProps {
  positions: Position[];
}

type SortField = 'value' | 'apy' | 'risk';

const PROTOCOL_COLORS: Record<string, string> = {
  zest: 'bg-purple-500',
  alex: 'bg-orange-500',
  bitflow: 'bg-blue-500',
  velar: 'bg-pink-500',
  hermetica: 'bg-green-500',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export function PositionsTable({ positions }: PositionsTableProps) {
  const [sortField, setSortField] = useState<SortField>('value');

  const sortedPositions = useMemo(() => {
    const sorted = [...positions];
    switch (sortField) {
      case 'value':
        return sorted.sort((a, b) => b.valueUSD - a.valueUSD);
      case 'apy':
        return sorted.sort((a, b) => b.apy - a.apy);
      case 'risk':
        const riskOrder = { low: 0, medium: 1, high: 2, 'very-high': 3 };
        return sorted.sort((a, b) => riskOrder[a.risk] - riskOrder[b.risk]);
      default:
        return sorted;
    }
  }, [positions, sortField]);

  if (positions.length === 0) {
    return (
      <EmptyState
        title="No Positions"
        description="You don't have any active positions yet. Connect your wallet to start earning yield on your sBTC."
      />
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-lg border md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Protocol</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead
                className="cursor-pointer hover:text-foreground"
                onClick={() => setSortField('value')}
              >
                Value {sortField === 'value' && '↓'}
              </TableHead>
              <TableHead
                className="cursor-pointer hover:text-foreground"
                onClick={() => setSortField('apy')}
              >
                APY {sortField === 'apy' && '↓'}
              </TableHead>
              <TableHead>Daily Yield</TableHead>
              <TableHead
                className="cursor-pointer hover:text-foreground"
                onClick={() => setSortField('risk')}
              >
                Risk {sortField === 'risk' && '↓'}
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedPositions.map((position) => {
              const protocolColor =
                PROTOCOL_COLORS[position.protocol] || 'bg-gray-500';
              return (
                <TableRow key={position.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${protocolColor} text-sm font-bold text-white`}
                      >
                        {position.protocolName[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {position.protocolName}
                          </span>
                          <ShieldCheck className="h-3 w-3 text-green-600" />
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {position.type.replace('-', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono">
                    {formatSBTC(position.amount)}
                  </TableCell>
                  <TableCell className="font-semibold">
                    {formatUSD(position.valueUSD)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-green-600">
                      <TrendingUp className="h-4 w-4" />
                      <span className="font-medium">
                        {formatAPY(position.apy)}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatUSD(position.dailyYield)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getRiskBadgeVariant(position.risk)}>
                      {getRiskLabel(position.risk)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <a
                        href={`https://${position.protocol}.finance`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards */}
      <motion.div
        className="grid gap-4 md:hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {sortedPositions.map((position) => {
          const protocolColor =
            PROTOCOL_COLORS[position.protocol] || 'bg-gray-500';
          return (
            <motion.div key={position.id} variants={itemVariants}>
              <Card>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full ${protocolColor} text-sm font-bold text-white`}
                        >
                          {position.protocolName[0]}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">
                              {position.protocolName}
                            </span>
                            <ShieldCheck className="h-3 w-3 text-green-600" />
                          </div>
                          <Badge variant="outline" className="mt-1 capitalize">
                            {position.type.replace('-', ' ')}
                          </Badge>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <a
                          href={`https://${position.protocol}.finance`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <div className="text-muted-foreground">Amount</div>
                        <div className="font-mono font-medium">
                          {formatSBTC(position.amount)}
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Value</div>
                        <div className="font-semibold">
                          {formatUSD(position.valueUSD)}
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">APY</div>
                        <div className="flex items-center gap-1 font-medium text-green-600">
                          <TrendingUp className="h-3 w-3" />
                          {formatAPY(position.apy)}
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Daily Yield</div>
                        <div className="font-medium">
                          {formatUSD(position.dailyYield)}
                        </div>
                      </div>
                    </div>

                    {/* Risk Badge */}
                    <div>
                      <Badge variant={getRiskBadgeVariant(position.risk)}>
                        {getRiskLabel(position.risk)}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </>
  );
}
