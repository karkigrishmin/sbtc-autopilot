/**
 * Stacks blockchain and wallet type definitions
 */

// Network types
export type Network = 'mainnet' | 'testnet';

// User data from Stacks Connect
export interface UserData {
  profile: {
    stxAddress: {
      mainnet: string;
      testnet: string;
    };
  };
  appPrivateKey: string;
  decentralizedID?: string;
  identityAddress?: string;
  hubUrl?: string;
}

// Wallet balance structure
export interface WalletBalance {
  stx: string;
  sbtc: string;
}

// Wallet connection state
export interface WalletState {
  isConnected: boolean;
  isConnecting: boolean;
  isLoadingBalance: boolean;
  address: string | null;
  network: Network;
  userData: UserData | null;
  balance: WalletBalance;
  error: string | null;
}

// Wallet action types
export type WalletAction =
  | { type: 'CONNECT_START' }
  | { type: 'CONNECT_SUCCESS'; payload: UserData }
  | { type: 'CONNECT_ERROR'; payload: string }
  | { type: 'DISCONNECT' }
  | { type: 'UPDATE_BALANCE_START' }
  | { type: 'UPDATE_BALANCE_SUCCESS'; payload: WalletBalance }
  | { type: 'UPDATE_BALANCE_ERROR'; payload: string }
  | { type: 'SWITCH_NETWORK'; payload: Network }
  | { type: 'CLEAR_ERROR' };

// Wallet provider for detection
export type WalletProvider = 'xverse' | 'leather' | 'hiro';

// Transaction status
export type TransactionStatus = 'pending' | 'success' | 'failed';

// Transaction types for future use
export interface Transaction {
  txid: string;
  status: TransactionStatus;
  timestamp: number;
  amount: string;
  type: 'send' | 'receive' | 'contract_call';
}
