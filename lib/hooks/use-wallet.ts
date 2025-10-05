/**
 * Custom React hook for wallet operations
 */

import { useEffect, useRef } from 'react';

import { useWalletStore } from '@/stores/wallet-store';
import type { Network } from '@/lib/types/stacks';

// Balance refresh interval (30 seconds)
const BALANCE_REFRESH_INTERVAL = 30_000;

export function useWallet() {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Get wallet state and actions from store
  const {
    isConnected,
    isConnecting,
    isLoadingBalance,
    address,
    network,
    userData,
    balance,
    error,
    connect,
    disconnect,
    updateBalance,
    switchNetwork,
    clearError,
    getShortAddress,
    getCurrentAddress,
    initialize,
  } = useWalletStore();

  // Initialize wallet on mount and set up auto-refresh
  useEffect(() => {
    // Initialize from stored session
    initialize();

    // Set up balance auto-refresh if connected
    if (isConnected && address) {
      // Clear any existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      // Set up new interval
      intervalRef.current = setInterval(() => {
        updateBalance();
      }, BALANCE_REFRESH_INTERVAL);
    }

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isConnected, address, initialize, updateBalance]);

  // Wrapper functions for better error handling and type safety
  const handleConnect = async (): Promise<void> => {
    try {
      await connect();
    } catch (error) {
      // Error is already handled in store, just re-throw
      throw error;
    }
  };

  const handleDisconnect = (): void => {
    // Clear interval on disconnect
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    disconnect();
  };

  const handleSwitchNetwork = async (newNetwork: Network): Promise<void> => {
    try {
      await switchNetwork(newNetwork);
    } catch (error) {
      throw error;
    }
  };

  const handleRefreshBalance = async (): Promise<void> => {
    try {
      await updateBalance();
    } catch (error) {
      throw error;
    }
  };

  // Computed values
  const shortAddress = getShortAddress();
  const fullAddress = getCurrentAddress();
  const isLoading = isConnecting || isLoadingBalance;

  return {
    // State
    isConnected,
    isConnecting,
    isLoadingBalance,
    isLoading,
    address: fullAddress,
    shortAddress,
    network,
    userData,
    balance,
    error,

    // Actions
    connect: handleConnect,
    disconnect: handleDisconnect,
    switchNetwork: handleSwitchNetwork,
    refreshBalance: handleRefreshBalance,
    clearError,
  };
}
