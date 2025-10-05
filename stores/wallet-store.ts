/**
 * Zustand store for wallet state management
 */

import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

import type { WalletState, Network } from '@/lib/types/stacks';
import {
  connectWallet as connectWalletService,
  disconnectWallet as disconnectWalletService,
  getBalance,
  switchNetwork as switchNetworkService,
  getCurrentNetwork,
  getStoredUserData,
} from '@/services/stacks/wallet-service';
import { formatAddress } from '@/lib/utils/stacks';
import { getUserFriendlyErrorMessage } from '@/lib/errors/wallet-errors';

interface WalletStore extends WalletState {
  // Actions
  connect: () => Promise<void>;
  disconnect: () => void;
  updateBalance: () => Promise<void>;
  switchNetwork: (network: Network) => Promise<void>;
  clearError: () => void;
  initialize: () => void;

  // Selectors
  getShortAddress: () => string;
  getCurrentAddress: () => string | null;
}

const initialState: WalletState = {
  isConnected: false,
  isConnecting: false,
  isLoadingBalance: false,
  address: null,
  network: 'mainnet',
  userData: null,
  balance: {
    stx: '0.000000',
    sbtc: '0.00000000',
  },
  error: null,
};

export const useWalletStore = create<WalletStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        // Initialize wallet from stored data
        initialize: () => {
          const storedUserData = getStoredUserData();
          const currentNetwork = getCurrentNetwork();

          if (storedUserData) {
            const address =
              currentNetwork === 'mainnet'
                ? storedUserData.profile.stxAddress.mainnet
                : storedUserData.profile.stxAddress.testnet;

            set({
              isConnected: true,
              userData: storedUserData,
              address,
              network: currentNetwork,
            });

            // Fetch balance after initialization
            get().updateBalance();
          }
        },

        // Connect wallet
        connect: async () => {
          set({ isConnecting: true, error: null });

          try {
            const userData = await connectWalletService();
            const network = get().network;
            const address =
              network === 'mainnet'
                ? userData.profile.stxAddress.mainnet
                : userData.profile.stxAddress.testnet;

            set({
              isConnected: true,
              isConnecting: false,
              userData,
              address,
              error: null,
            });

            // Fetch balance after connection
            await get().updateBalance();
          } catch (error) {
            const errorMessage = getUserFriendlyErrorMessage(error);
            set({
              isConnecting: false,
              error: errorMessage,
            });
            throw error;
          }
        },

        // Disconnect wallet
        disconnect: () => {
          disconnectWalletService();
          set({
            ...initialState,
            network: get().network, // Preserve network selection
          });
        },

        // Update balance
        updateBalance: async () => {
          const { address, network, isConnected } = get();

          if (!address || !isConnected) {
            return;
          }

          set({ isLoadingBalance: true, error: null });

          try {
            const balance = await getBalance(address, network);
            set({
              balance,
              isLoadingBalance: false,
              error: null,
            });
          } catch (error) {
            const errorMessage = getUserFriendlyErrorMessage(error);
            set({
              isLoadingBalance: false,
              error: errorMessage,
            });
          }
        },

        // Switch network
        switchNetwork: async (network: Network) => {
          const { userData, isConnected } = get();

          switchNetworkService(network);

          if (isConnected && userData) {
            const newAddress =
              network === 'mainnet'
                ? userData.profile.stxAddress.mainnet
                : userData.profile.stxAddress.testnet;

            set({
              network,
              address: newAddress,
            });

            // Fetch balance for new network
            await get().updateBalance();
          } else {
            set({ network });
          }
        },

        // Clear error
        clearError: () => {
          set({ error: null });
        },

        // Get shortened address
        getShortAddress: () => {
          const { address } = get();
          return address ? formatAddress(address) : '';
        },

        // Get current address
        getCurrentAddress: () => {
          return get().address;
        },
      }),
      {
        name: 'wallet-storage',
        skipHydration: true,
        partialize: (state) => ({
          // Only persist these fields
          network: state.network,
          // Don't persist userData or connection state
          // They will be restored from Stacks session
        }),
      }
    ),
    {
      name: 'WalletStore',
      enabled: process.env.NODE_ENV === 'development',
    }
  )
);
