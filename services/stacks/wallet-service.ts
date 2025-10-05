/**
 * Wallet service for Stacks blockchain interactions
 */

import { showConnect } from '@stacks/connect';
import { AppConfig, UserSession as StacksUserSession } from '@stacks/auth';
import { AccountsApi, Configuration } from '@stacks/blockchain-api-client';

import type { UserData, Network, WalletBalance } from '@/lib/types/stacks';
import {
  WalletNotFoundError,
  WalletConnectionError,
  WalletConnectionRejectedError,
  BalanceFetchError,
} from '@/lib/errors/wallet-errors';
import { microSTXToSTX } from '@/lib/utils/stacks';

// Storage keys
const STORAGE_KEY_USERDATA = 'stacks_userdata';
const STORAGE_KEY_NETWORK = 'stacks_network';

// App configuration
const appConfig = new AppConfig(['store_write', 'publish_data']);

// Retry configuration
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

/**
 * Sleep utility for retry delays
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Retry wrapper for async operations
 */
async function withRetry<T>(
  operation: () => Promise<T>,
  retries: number = MAX_RETRIES
): Promise<T> {
  let lastError: Error | undefined;

  for (let i = 0; i < retries; i++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (i < retries - 1) {
        // Exponential backoff
        await sleep(RETRY_DELAY * Math.pow(2, i));
      }
    }
  }

  throw lastError || new Error('Operation failed after retries');
}

/**
 * Get API client configuration based on network
 */
function getApiConfig(network: Network = 'mainnet'): Configuration {
  const basePath =
    network === 'mainnet'
      ? 'https://api.mainnet.hiro.so'
      : 'https://api.testnet.hiro.so';

  return new Configuration({
    basePath,
  });
}

/**
 * Connect to Stacks wallet (Xverse or Leather)
 * Opens wallet selection dialog and returns user data
 */
export async function connectWallet(): Promise<UserData> {
  return new Promise((resolve, reject) => {
    try {
      showConnect({
        appDetails: {
          name: 'sBTC Autopilot',
          icon:
            typeof window !== 'undefined'
              ? window.location.origin + '/icon.png'
              : '',
        },
        redirectTo: '/',
        onFinish: () => {
          const userSession = new StacksUserSession({ appConfig });

          if (userSession.isUserSignedIn()) {
            const userData = userSession.loadUserData();

            // Store user data in localStorage
            if (typeof window !== 'undefined') {
              localStorage.setItem(
                STORAGE_KEY_USERDATA,
                JSON.stringify(userData)
              );
            }

            resolve(userData as UserData);
          } else {
            reject(new WalletConnectionError('User session not found'));
          }
        },
        onCancel: () => {
          reject(new WalletConnectionRejectedError());
        },
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('wallet')) {
          reject(new WalletNotFoundError());
        } else {
          reject(new WalletConnectionError(error.message));
        }
      } else {
        reject(new WalletConnectionError('Unknown error occurred'));
      }
    }
  });
}

/**
 * Disconnect wallet and clear session
 */
export function disconnectWallet(): void {
  try {
    const userSession = new StacksUserSession({ appConfig });

    if (userSession.isUserSignedIn()) {
      userSession.signUserOut();
    }

    // Clear localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY_USERDATA);
      localStorage.removeItem(STORAGE_KEY_NETWORK);
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error disconnecting wallet:', error);
  }
}

/**
 * Get stored user data from previous session
 */
export function getStoredUserData(): UserData | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY_USERDATA);
    if (!stored) {
      return null;
    }

    const userData = JSON.parse(stored) as UserData;

    // Verify user session is still valid
    const userSession = new StacksUserSession({ appConfig });
    if (!userSession.isUserSignedIn()) {
      // Session expired, clear storage
      localStorage.removeItem(STORAGE_KEY_USERDATA);
      return null;
    }

    return userData;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving stored user data:', error);
    return null;
  }
}

/**
 * Get STX balance for an address
 */
export async function getSTXBalance(
  address: string,
  network: Network = 'mainnet'
): Promise<string> {
  return withRetry(async () => {
    try {
      const config = getApiConfig(network);
      const accountsApi = new AccountsApi(config);

      const response = await accountsApi.getAccountBalance({
        principal: address,
      });

      // Convert microSTX to STX
      const stxBalance = microSTXToSTX(response.stx.balance);

      return stxBalance.toFixed(6);
    } catch {
      throw new BalanceFetchError(address);
    }
  });
}

/**
 * Get sBTC balance for an address
 * Note: This is a placeholder - actual implementation depends on sBTC contract
 */
export async function getSBTCBalance(): Promise<string> {
  // TODO: Implement actual sBTC balance fetching
  // This would involve querying a specific contract's balance
  // For now, return mock data
  return '0.00000000';
}

/**
 * Get combined wallet balance (STX + sBTC)
 */
export async function getBalance(
  address: string,
  network: Network = 'mainnet'
): Promise<WalletBalance> {
  const [stx, sbtc] = await Promise.all([
    getSTXBalance(address, network),
    getSBTCBalance(),
  ]);

  return { stx, sbtc };
}

/**
 * Get current network from storage
 */
export function getCurrentNetwork(): Network {
  if (typeof window === 'undefined') {
    return 'mainnet';
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY_NETWORK);
    return (stored as Network) || 'mainnet';
  } catch {
    return 'mainnet';
  }
}

/**
 * Switch network (mainnet/testnet)
 */
export function switchNetwork(network: Network): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY_NETWORK, network);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error switching network:', error);
  }
}

/**
 * Check if user is signed in
 */
export function isUserSignedIn(): boolean {
  try {
    const userSession = new StacksUserSession({ appConfig });
    return userSession.isUserSignedIn();
  } catch {
    return false;
  }
}
