'use client';

import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, ShieldCheck } from 'lucide-react';
import type { ProtocolAPY, Position, ProtocolId } from '@/lib/types/portfolio';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  formatAPY,
  formatCompactNumber,
  getRiskLabel,
  getRiskBadgeVariant,
} from '@/lib/utils/portfolio';

interface ProtocolsOverviewProps {
  protocols: ProtocolAPY[];
  currentPositions: Position[];
}

const PROTOCOL_COLORS: Record<string, string> = {
  zest: 'from-purple-500 to-purple-600',
  alex: 'from-orange-500 to-orange-600',
  bitflow: 'from-blue-500 to-blue-600',
  velar: 'from-pink-500 to-pink-600',
  hermetica: 'from-green-500 to-green-600',
};

const PROTOCOL_INFO: Record<
  string,
  {
    description: string;
    category: string;
    isAudited: boolean;
    risk: 'low' | 'medium' | 'high' | 'very-high';
  }
> = {
  zest: {
    description: 'Bitcoin-backed lending protocol',
    category: 'Lending',
    isAudited: true,
    risk: 'low',
  },
  alex: {
    description: 'Automated market maker and DEX',
    category: 'Liquidity Pool',
    isAudited: true,
    risk: 'medium',
  },
  bitflow: {
    description: 'Decentralized exchange on Stacks',
    category: 'Liquidity Pool',
    isAudited: true,
    risk: 'medium',
  },
  velar: {
    description: 'DeFi protocol for trading',
    category: 'Trading',
    isAudited: true,
    risk: 'medium',
  },
  hermetica: {
    description: 'Synthetic Bitcoin derivatives',
    category: 'Perpetuals',
    isAudited: true,
    risk: 'high',
  },
};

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

export function ProtocolsOverview({
  protocols,
  currentPositions,
}: ProtocolsOverviewProps) {
  // Sort by APY descending
  const sortedProtocols = [...protocols].sort((a, b) => b.apy - a.apy);

  // Check if user has position in protocol
  const hasPosition = (protocolId: ProtocolId): boolean => {
    return currentPositions.some((pos) => pos.protocol === protocolId);
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Available Protocols</h3>
        <p className="text-sm text-muted-foreground">
          {sortedProtocols.length} protocols
        </p>
      </div>

      <motion.div
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {sortedProtocols.map((protocol) => {
          const protocolId = protocol.protocol;
          const info = PROTOCOL_INFO[protocolId];
          const gradient =
            PROTOCOL_COLORS[protocolId] || 'from-gray-500 to-gray-600';
          const isActive = hasPosition(protocolId);

          return (
            <motion.div key={protocolId} variants={itemVariants}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader className="space-y-3">
                  {/* Logo and Name */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-lg font-bold text-white shadow-sm`}
                      >
                        {protocolId[0].toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-semibold capitalize">
                          {protocolId}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {info?.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2">
                    {isActive && (
                      <Badge variant="default" className="text-xs">
                        Active
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-xs">
                      {info?.category}
                    </Badge>
                    {info?.isAudited && (
                      <Badge variant="secondary" className="text-xs">
                        <ShieldCheck className="mr-1 h-3 w-3" />
                        Audited
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-muted-foreground">APY</div>
                      <div className="flex items-center gap-1 font-semibold text-green-600">
                        <TrendingUp className="h-3 w-3" />
                        {formatAPY(protocol.apy)}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">TVL</div>
                      <div className="font-semibold">
                        {formatCompactNumber(protocol.tvl)}
                      </div>
                    </div>
                  </div>

                  {/* Risk */}
                  <div>
                    <Badge
                      variant={getRiskBadgeVariant(info?.risk || 'medium')}
                    >
                      {getRiskLabel(info?.risk || 'medium')}
                    </Badge>
                  </div>

                  {/* Action */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    asChild
                  >
                    <a
                      href={`https://${protocolId}.finance`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-3 w-3" />
                      Visit Protocol
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
