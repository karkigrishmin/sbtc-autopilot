'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Wallet,
  LogOut,
  Copy,
  ExternalLink,
  Network,
  Check,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';

import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu';
import { useWallet } from '@/lib/hooks/use-wallet';
import { getExplorerUrl, getNetworkDisplayName } from '@/lib/utils/stacks';
import type { Network as NetworkType } from '@/lib/types/stacks';

interface WalletConnectButtonProps {
  className?: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'lg' | 'default';
}

export function WalletConnectButton({
  className,
  variant = 'outline',
  size = 'sm',
}: WalletConnectButtonProps) {
  const {
    isConnected,
    isConnecting,
    shortAddress,
    address,
    network,
    connect,
    disconnect,
    switchNetwork,
  } = useWallet();

  const [copied, setCopied] = useState(false);

  // Handle wallet connection
  const handleConnect = async (): Promise<void> => {
    try {
      await connect();
      toast.success('Wallet connected successfully!');
    } catch {
      // Error toast is handled by the error in store
      // Silently fail since user is already notified
    }
  };

  // Handle wallet disconnection
  const handleDisconnect = (): void => {
    disconnect();
    toast.success('Wallet disconnected');
  };

  // Handle copy address
  const handleCopyAddress = async (): Promise<void> => {
    if (!address) return;

    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      toast.success('Address copied to clipboard');

      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy address');
    }
  };

  // Handle view on explorer
  const handleViewExplorer = (): void => {
    if (!address) return;

    const explorerUrl = getExplorerUrl(address, network);
    window.open(explorerUrl, '_blank', 'noopener,noreferrer');
  };

  // Handle network switch
  const handleNetworkSwitch = async (newNetwork: string): Promise<void> => {
    try {
      await switchNetwork(newNetwork as NetworkType);
      toast.success(
        `Switched to ${getNetworkDisplayName(newNetwork as NetworkType)}`
      );
    } catch {
      toast.error('Failed to switch network');
    }
  };

  // Not connected state
  if (!isConnected) {
    return (
      <Button
        variant={variant}
        size={size}
        onClick={handleConnect}
        disabled={isConnecting}
        className={cn('gap-2', className)}
      >
        {isConnecting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Connecting...
          </>
        ) : (
          <>
            <Wallet className="h-4 w-4" />
            Connect Wallet
          </>
        )}
      </Button>
    );
  }

  // Connected state with dropdown
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className={cn('gap-2 font-mono', className)}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="flex items-center gap-2"
          >
            <Wallet className="h-4 w-4" />
            {shortAddress}
          </motion.div>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-mono text-xs">
          {address}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={handleCopyAddress} className="gap-2">
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          {copied ? 'Copied!' : 'Copy Address'}
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleViewExplorer} className="gap-2">
          <ExternalLink className="h-4 w-4" />
          View on Explorer
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuLabel className="flex items-center gap-2">
          <Network className="h-4 w-4" />
          Network
        </DropdownMenuLabel>

        <DropdownMenuRadioGroup
          value={network}
          onValueChange={handleNetworkSwitch}
        >
          <DropdownMenuRadioItem value="mainnet">Mainnet</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="testnet">Testnet</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleDisconnect}
          className="gap-2 text-red-600 focus:text-red-600 dark:text-red-400 dark:focus:text-red-400"
        >
          <LogOut className="h-4 w-4" />
          Disconnect
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
