'use client';

import { Activity, DollarSign, TrendingUp, Users, Package } from 'lucide-react';

import { Header } from '@/components/layout/header';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { H1, H2, H3, P, Lead, Muted } from '@/components/ui/typography';
import { StatCard } from '@/components/ui/stat-card';
import { GradientCard } from '@/components/ui/gradient-card';
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { StatusBadge } from '@/components/ui/status-badge';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { CopyButton } from '@/components/ui/copy-button';
import { InfoTooltip } from '@/components/ui/info-tooltip';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Section spacing="lg">
        <Container>
          <div className="mb-12 space-y-4">
            <H1>sBTC Autopilot Design System</H1>
            <Lead>
              A comprehensive design system showcasing all custom components and
              UI elements.
            </Lead>
          </div>

          {/* Typography */}
          <div className="mb-16 space-y-8">
            <H2>Typography</H2>
            <div className="space-y-4">
              <H1>Heading 1</H1>
              <H2>Heading 2</H2>
              <H3>Heading 3</H3>
              <P>
                This is a paragraph component with proper spacing and
                typography. It supports multiple lines and maintains
                readability.
              </P>
              <Lead>This is a lead paragraph for introductory text.</Lead>
              <Muted>This is muted text for secondary information.</Muted>
            </div>
          </div>

          <Separator className="my-12" />

          {/* Stat Cards */}
          <div className="mb-16 space-y-8">
            <H2>Stat Cards</H2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Value"
                value="$45,231.89"
                change={20.1}
                trend="up"
                icon={DollarSign}
                variant="primary"
              />
              <StatCard
                title="Active Users"
                value="2,350"
                change={180.5}
                trend="up"
                icon={Users}
                variant="success"
              />
              <StatCard
                title="Transactions"
                value="12,234"
                change={-12.5}
                trend="down"
                icon={Activity}
                variant="warning"
              />
              <StatCard
                title="Growth"
                value="+573"
                change={15.3}
                trend="up"
                icon={TrendingUp}
                variant="info"
              />
            </div>
          </div>

          <Separator className="my-12" />

          {/* Gradient Cards */}
          <div className="mb-16 space-y-8">
            <H2>Gradient Cards</H2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <GradientCard variant="orange">
                <H3 className="mb-2">Orange Gradient</H3>
                <P>Bitcoin-themed gradient card with glass morphism effect.</P>
              </GradientCard>
              <GradientCard variant="purple">
                <H3 className="mb-2">Purple Gradient</H3>
                <P>Purple-themed gradient card for variety.</P>
              </GradientCard>
              <GradientCard variant="gradient">
                <H3 className="mb-2">Multi Gradient</H3>
                <P>Multi-color gradient for special highlights.</P>
              </GradientCard>
            </div>
          </div>

          <Separator className="my-12" />

          {/* Status Badges */}
          <div className="mb-16 space-y-8">
            <H2>Status Badges</H2>
            <div className="flex flex-wrap gap-4">
              <StatusBadge status="success" label="Completed" pulse />
              <StatusBadge status="pending" label="Processing" pulse />
              <StatusBadge status="failed" label="Failed" />
              <StatusBadge status="warning" label="Warning" />
              <StatusBadge status="info" label="Information" />
            </div>
            <div className="flex flex-wrap gap-4">
              <StatusBadge status="success" size="sm" />
              <StatusBadge status="pending" size="md" />
              <StatusBadge status="failed" size="lg" />
            </div>
          </div>

          <Separator className="my-12" />

          {/* Animated Counter */}
          <div className="mb-16 space-y-8">
            <H2>Animated Counter</H2>
            <Card>
              <CardHeader>
                <CardTitle>Number Animations</CardTitle>
                <CardDescription>
                  Smooth animated counters with various formats
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Muted>Currency</Muted>
                  <div className="text-3xl font-bold">
                    <AnimatedCounter value={45231.89} format="currency" />
                  </div>
                </div>
                <div>
                  <Muted>Percentage</Muted>
                  <div className="text-3xl font-bold">
                    <AnimatedCounter value={23.45} format="percentage" />
                  </div>
                </div>
                <div>
                  <Muted>Number</Muted>
                  <div className="text-3xl font-bold">
                    <AnimatedCounter value={12345} format="number" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator className="my-12" />

          {/* Utility Components */}
          <div className="mb-16 space-y-8">
            <H2>Utility Components</H2>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    Copy Button
                    <InfoTooltip content="Click the copy button to copy text to clipboard" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 rounded bg-muted p-2 text-sm">
                      SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7
                    </code>
                    <CopyButton value="SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Separator className="my-12" />

          {/* Empty States */}
          <div className="mb-16 space-y-8">
            <H2>Empty States</H2>
            <Card>
              <CardContent className="pt-6">
                <EmptyState
                  icon={Package}
                  title="No transactions yet"
                  description="Start by connecting your wallet and making your first transaction."
                  action={{
                    label: 'Connect Wallet',
                    onClick: () => alert('Connect wallet clicked'),
                  }}
                />
              </CardContent>
            </Card>
          </div>

          <Separator className="my-12" />

          {/* Loading Skeletons */}
          <div className="mb-16 space-y-8">
            <H2>Loading Skeletons</H2>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <H3 className="mb-4">Card Skeleton</H3>
                <LoadingSkeleton variant="card" />
              </div>
              <div>
                <H3 className="mb-4">Stat Skeleton</H3>
                <LoadingSkeleton variant="stat" />
              </div>
            </div>
          </div>

          <Separator className="my-12" />

          {/* Buttons */}
          <div className="mb-16 space-y-8">
            <H2>Buttons</H2>
            <div className="flex flex-wrap gap-4">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
