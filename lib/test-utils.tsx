/**
 * Test utilities for React Testing Library
 *
 * Provides custom render function with all providers
 */

import { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { WalletProvider } from '@/components/providers/wallet-provider';
import { useWalletStore } from '@/stores/wallet-store';

/**
 * Custom render function that wraps component with all providers
 */
export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return <WalletProvider>{children}</WalletProvider>;
  }

  return render(ui, { wrapper: Wrapper, ...options });
}

/**
 * Reset Zustand wallet store to initial state
 * Call this in beforeEach or afterEach to ensure clean state
 */
export function resetWalletStore() {
  useWalletStore.setState({
    userData: null,
    address: null,
    network: 'mainnet',
    balance: {
      stx: '0',
      sbtc: '0',
    },
    isConnected: false,
    isConnecting: false,
    error: null,
  });
}

/**
 * Create a mock wallet store state for testing
 */
export function mockWalletStoreState(
  overrides?: Partial<ReturnType<typeof useWalletStore.getState>>
) {
  const defaultState = useWalletStore.getState();
  useWalletStore.setState({
    ...defaultState,
    ...overrides,
  });
}

// Re-export everything from React Testing Library
export * from '@testing-library/react';
export { default as userEvent } from '@testing-library/user-event';
