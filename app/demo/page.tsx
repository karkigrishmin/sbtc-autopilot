'use client';

import { useState } from 'react';
import { RefreshCw, Wallet, Network, LogOut } from 'lucide-react';

import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { H1, P } from '@/components/ui/typography';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { WalletConnectButton } from '@/components/wallet/wallet-connect-button';
import { WalletModal } from '@/components/wallet/wallet-modal';
import { BalanceDisplay } from '@/components/wallet/balance-display';
import { useWallet } from '@/lib/hooks/use-wallet';

export default function DemoPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const wallet = useWallet();

  return (
    <>
      <Section spacing="lg">
        <Container maxWidth="4xl">
          <div className="space-y-8">
            {/* Page Header */}
            <div>
              <H1>Wallet Integration Demo</H1>
              <P className="text-muted-foreground">
                Test all wallet functionality and view current state
              </P>
            </div>

            {/* Wallet Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Wallet Actions</CardTitle>
                <CardDescription>
                  Connect, disconnect, and manage your wallet
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-4">
                  <WalletConnectButton variant="default" size="default" />
                  <Button variant="outline" onClick={() => setModalOpen(true)}>
                    <Wallet className="mr-2 h-4 w-4" />
                    Open Wallet Modal
                  </Button>
                  {wallet.isConnected && (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => wallet.refreshBalance()}
                        disabled={wallet.isLoadingBalance}
                      >
                        <RefreshCw
                          className={`mr-2 h-4 w-4 ${wallet.isLoadingBalance ? 'animate-spin' : ''}`}
                        />
                        Refresh Balance
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => wallet.disconnect()}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Disconnect
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Balance Display */}
            <div className="grid gap-4 md:grid-cols-2">
              <BalanceDisplay showSTX showSBTC showRefresh />
              <BalanceDisplay showSTX showSBTC showRefresh compact />
            </div>

            {/* Wallet State */}
            <Card>
              <CardHeader>
                <CardTitle>Wallet State</CardTitle>
                <CardDescription>
                  Current wallet connection and configuration
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium">Connection Status</p>
                    <Badge
                      variant={wallet.isConnected ? 'default' : 'secondary'}
                      className="mt-1"
                    >
                      {wallet.isConnected ? 'Connected' : 'Disconnected'}
                    </Badge>
                  </div>

                  <div>
                    <p className="text-sm font-medium">Network</p>
                    <div className="mt-1 flex items-center gap-2">
                      <Network className="h-4 w-4" />
                      <span className="font-mono text-sm capitalize">
                        {wallet.network}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium">Address</p>
                    <code className="mt-1 block rounded bg-muted px-2 py-1 font-mono text-xs">
                      {wallet.address || 'Not connected'}
                    </code>
                  </div>

                  <div>
                    <p className="text-sm font-medium">Short Address</p>
                    <code className="mt-1 block rounded bg-muted px-2 py-1 font-mono text-xs">
                      {wallet.shortAddress || 'Not connected'}
                    </code>
                  </div>
                </div>

                <Separator />

                <div>
                  <p className="text-sm font-medium">Loading States</p>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center gap-2 text-sm">
                      <Badge
                        variant={wallet.isConnecting ? 'default' : 'outline'}
                      >
                        isConnecting: {wallet.isConnecting.toString()}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Badge
                        variant={
                          wallet.isLoadingBalance ? 'default' : 'outline'
                        }
                      >
                        isLoadingBalance: {wallet.isLoadingBalance.toString()}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Badge variant={wallet.isLoading ? 'default' : 'outline'}>
                        isLoading: {wallet.isLoading.toString()}
                      </Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <p className="text-sm font-medium">Balance</p>
                  <div className="mt-2 space-y-1">
                    <div className="text-sm">
                      <span className="text-muted-foreground">STX:</span>{' '}
                      <span className="font-mono">{wallet.balance.stx}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">sBTC:</span>{' '}
                      <span className="font-mono">{wallet.balance.sbtc}</span>
                    </div>
                  </div>
                </div>

                {wallet.error && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-sm font-medium text-red-600">Error</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {wallet.error}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2"
                        onClick={() => wallet.clearError()}
                      >
                        Clear Error
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Network Switcher */}
            {wallet.isConnected && (
              <Card>
                <CardHeader>
                  <CardTitle>Network Switcher</CardTitle>
                  <CardDescription>
                    Switch between mainnet and testnet
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4">
                    <Button
                      variant={
                        wallet.network === 'mainnet' ? 'default' : 'outline'
                      }
                      onClick={() => wallet.switchNetwork('mainnet')}
                    >
                      Mainnet
                    </Button>
                    <Button
                      variant={
                        wallet.network === 'testnet' ? 'default' : 'outline'
                      }
                      onClick={() => wallet.switchNetwork('testnet')}
                    >
                      Testnet
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Raw State JSON */}
            <Card>
              <CardHeader>
                <CardTitle>Raw State (JSON)</CardTitle>
                <CardDescription>
                  Complete wallet state object for debugging
                </CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs">
                  {JSON.stringify(
                    {
                      isConnected: wallet.isConnected,
                      isConnecting: wallet.isConnecting,
                      isLoadingBalance: wallet.isLoadingBalance,
                      isLoading: wallet.isLoading,
                      address: wallet.address,
                      shortAddress: wallet.shortAddress,
                      network: wallet.network,
                      balance: wallet.balance,
                      error: wallet.error,
                      userData: wallet.userData
                        ? {
                            ...wallet.userData,
                            appPrivateKey: '[REDACTED]',
                          }
                        : null,
                    },
                    null,
                    2
                  )}
                </pre>
              </CardContent>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Wallet Modal */}
      <WalletModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  );
}
