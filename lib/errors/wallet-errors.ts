/**
 * Custom error classes for wallet operations
 */

export class WalletError extends Error {
  code: string;

  constructor(message: string, code: string) {
    super(message);
    this.name = 'WalletError';
    this.code = code;
    Object.setPrototypeOf(this, WalletError.prototype);
  }
}

export class WalletNotFoundError extends WalletError {
  constructor(walletName?: string) {
    const message = walletName
      ? `${walletName} wallet extension not found. Please install it to continue.`
      : 'No Stacks wallet extension found. Please install Xverse or Leather to continue.';
    super(message, 'WALLET_NOT_FOUND');
    this.name = 'WalletNotFoundError';
    Object.setPrototypeOf(this, WalletNotFoundError.prototype);
  }
}

export class WalletConnectionError extends WalletError {
  constructor(message: string = 'Failed to connect to wallet') {
    super(message, 'WALLET_CONNECTION_FAILED');
    this.name = 'WalletConnectionError';
    Object.setPrototypeOf(this, WalletConnectionError.prototype);
  }
}

export class WalletConnectionRejectedError extends WalletError {
  constructor() {
    super(
      'Wallet connection was rejected by user',
      'WALLET_CONNECTION_REJECTED'
    );
    this.name = 'WalletConnectionRejectedError';
    Object.setPrototypeOf(this, WalletConnectionRejectedError.prototype);
  }
}

export class NetworkSwitchError extends WalletError {
  constructor(network: string) {
    super(`Failed to switch to ${network} network`, 'NETWORK_SWITCH_FAILED');
    this.name = 'NetworkSwitchError';
    Object.setPrototypeOf(this, NetworkSwitchError.prototype);
  }
}

export class BalanceFetchError extends WalletError {
  constructor(address?: string) {
    const message = address
      ? `Failed to fetch balance for address ${address}`
      : 'Failed to fetch wallet balance';
    super(message, 'BALANCE_FETCH_FAILED');
    this.name = 'BalanceFetchError';
    Object.setPrototypeOf(this, BalanceFetchError.prototype);
  }
}

export class InsufficientBalanceError extends WalletError {
  constructor(required: string, available: string) {
    super(
      `Insufficient balance. Required: ${required}, Available: ${available}`,
      'INSUFFICIENT_BALANCE'
    );
    this.name = 'InsufficientBalanceError';
    Object.setPrototypeOf(this, InsufficientBalanceError.prototype);
  }
}

export class InvalidAddressError extends WalletError {
  constructor(address: string) {
    super(`Invalid Stacks address: ${address}`, 'INVALID_ADDRESS');
    this.name = 'InvalidAddressError';
    Object.setPrototypeOf(this, InvalidAddressError.prototype);
  }
}

// Helper function to get user-friendly error message
export function getUserFriendlyErrorMessage(error: unknown): string {
  if (error instanceof WalletNotFoundError) {
    return error.message;
  }

  if (error instanceof WalletConnectionRejectedError) {
    return 'You rejected the wallet connection. Please try again.';
  }

  if (error instanceof NetworkSwitchError) {
    return error.message;
  }

  if (error instanceof BalanceFetchError) {
    return 'Unable to fetch your balance. Please try again later.';
  }

  if (error instanceof InsufficientBalanceError) {
    return error.message;
  }

  if (error instanceof InvalidAddressError) {
    return error.message;
  }

  if (error instanceof WalletError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred. Please try again.';
}
