'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useWallet } from '@/lib/hooks/use-wallet';

interface WalletModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface WalletOption {
  id: string;
  name: string;
  description: string;
  icon: string;
  installUrl: string;
  detectFunction: () => boolean;
}

const walletOptions: WalletOption[] = [
  {
    id: 'xverse',
    name: 'Xverse',
    description: 'Bitcoin & Stacks wallet for Web3',
    icon: '🦊', // Replace with actual icon/image
    installUrl: 'https://www.xverse.app/download',
    detectFunction: () =>
      typeof window !== 'undefined' && 'XverseProviders' in window,
  },
  {
    id: 'leather',
    name: 'Leather',
    description: 'Open-source Stacks wallet',
    icon: '🔐', // Replace with actual icon/image
    installUrl: 'https://leather.io/install-extension',
    detectFunction: () =>
      typeof window !== 'undefined' && 'LeatherProvider' in window,
  },
];

export function WalletModal({ open, onOpenChange }: WalletModalProps) {
  const { connect, isConnecting } = useWallet();
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);

  const handleWalletSelect = async (walletId: string): Promise<void> => {
    setSelectedWallet(walletId);

    try {
      await connect();
      onOpenChange(false);
      toast.success('Wallet connected successfully!');
    } catch (error) {
      if (error instanceof Error && !error.message.includes('rejected')) {
        toast.error('Failed to connect wallet');
      }
    } finally {
      setSelectedWallet(null);
    }
  };

  const handleInstallWallet = (installUrl: string): void => {
    window.open(installUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect Wallet</DialogTitle>
          <DialogDescription>
            Choose a wallet to connect to sBTC Autopilot
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-4">
          <AnimatePresence mode="wait">
            {walletOptions.map((wallet, index) => {
              const isDetected = wallet.detectFunction();
              const isLoading = isConnecting && selectedWallet === wallet.id;

              return (
                <motion.div
                  key={wallet.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Button
                    variant="outline"
                    className="h-auto w-full justify-start gap-4 p-4 text-left"
                    onClick={() =>
                      isDetected
                        ? handleWalletSelect(wallet.id)
                        : handleInstallWallet(wallet.installUrl)
                    }
                    disabled={isLoading}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-2xl">
                      {isLoading ? (
                        <Loader2 className="h-6 w-6 animate-spin" />
                      ) : (
                        wallet.icon
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{wallet.name}</span>
                        {!isDetected && (
                          <span className="rounded bg-yellow-500/10 px-2 py-0.5 text-xs text-yellow-600 dark:text-yellow-400">
                            Not Installed
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {wallet.description}
                      </p>
                    </div>

                    {!isDetected && (
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="rounded-lg border border-border bg-muted/50 p-4">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">New to Stacks?</strong>
            <br />
            Install one of the wallets above to get started. Both Xverse and
            Leather are secure, open-source wallets that support Stacks and
            Bitcoin.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
