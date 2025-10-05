'use client';

import { useEffect, type ReactNode } from 'react';

import { useWalletStore } from '@/stores/wallet-store';

interface WalletProviderProps {
  children: ReactNode;
}

/**
 * Wallet provider component
 * Initializes wallet connection and manages wallet state
 */
export function WalletProvider({ children }: WalletProviderProps) {
  const initialize = useWalletStore((state) => state.initialize);

  useEffect(() => {
    // Manually rehydrate persisted state (client-side only)
    useWalletStore.persist.rehydrate();

    // Initialize wallet on mount
    // This will restore the connection from stored session if available
    initialize();
  }, [initialize]);

  return <>{children}</>;
}
