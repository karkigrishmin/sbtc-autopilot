/**
 * Mock data for wallet-related tests
 */

import type { UserData, WalletBalance } from '@/lib/types/stacks';

export const mockAddress = 'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7';
export const mockTestnetAddress = 'ST2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7';

export const mockUserData: UserData = {
  profile: {
    stxAddress: {
      mainnet: mockAddress,
      testnet: mockTestnetAddress,
    },
  },
  appPrivateKey: 'mock-private-key',
  decentralizedID: 'did:btc-addr:mock-decentralized-id',
};

export const mockBalance: WalletBalance = {
  stx: '1234.567890',
  sbtc: '0.12345678',
};

export const mockEmptyBalance: WalletBalance = {
  stx: '0',
  sbtc: '0',
};

export const mockLargeBalance: WalletBalance = {
  stx: '1234567.890123',
  sbtc: '12.34567890',
};

/**
 * Mock wallet store state - Connected
 */
export const mockConnectedWalletState = {
  userData: mockUserData,
  address: mockAddress,
  network: 'mainnet' as const,
  balance: mockBalance,
  isConnected: true,
  isConnecting: false,
  error: null,
};

/**
 * Mock wallet store state - Disconnected
 */
export const mockDisconnectedWalletState = {
  userData: null,
  address: null,
  network: 'mainnet' as const,
  balance: mockEmptyBalance,
  isConnected: false,
  isConnecting: false,
  error: null,
};

/**
 * Mock wallet store state - Connecting
 */
export const mockConnectingWalletState = {
  userData: null,
  address: null,
  network: 'mainnet' as const,
  balance: mockEmptyBalance,
  isConnected: false,
  isConnecting: true,
  error: null,
};

/**
 * Mock wallet store state - Error
 */
export const mockErrorWalletState = {
  userData: null,
  address: null,
  network: 'mainnet' as const,
  balance: mockEmptyBalance,
  isConnected: false,
  isConnecting: false,
  error: 'Failed to connect wallet',
};
