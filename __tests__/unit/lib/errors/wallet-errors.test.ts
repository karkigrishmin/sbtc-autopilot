/**
 * Unit tests for wallet error classes
 */

import { describe, it, expect } from 'vitest';

import {
  WalletNotFoundError,
  WalletConnectionError,
  WalletConnectionRejectedError,
  NetworkSwitchError,
  BalanceFetchError,
  InsufficientBalanceError,
  InvalidAddressError,
  getUserFriendlyErrorMessage,
} from '@/lib/errors/wallet-errors';

describe('Wallet Error Classes', () => {
  describe('WalletNotFoundError', () => {
    it('should create error with wallet name', () => {
      const error = new WalletNotFoundError('Xverse');
      expect(error.message).toContain('Xverse');
      expect(error.code).toBe('WALLET_NOT_FOUND');
      expect(error.name).toBe('WalletNotFoundError');
    });

    it('should create generic error without wallet name', () => {
      const error = new WalletNotFoundError();
      expect(error.message).toContain('No Stacks wallet');
      expect(error.code).toBe('WALLET_NOT_FOUND');
    });
  });

  describe('WalletConnectionError', () => {
    it('should create connection error', () => {
      const error = new WalletConnectionError('Connection failed');
      expect(error.message).toBe('Connection failed');
      expect(error.code).toBe('WALLET_CONNECTION_FAILED');
      expect(error.name).toBe('WalletConnectionError');
    });
  });

  describe('WalletConnectionRejectedError', () => {
    it('should create rejection error', () => {
      const error = new WalletConnectionRejectedError();
      expect(error.message).toContain('rejected');
      expect(error.code).toBe('WALLET_CONNECTION_REJECTED');
      expect(error.name).toBe('WalletConnectionRejectedError');
    });
  });

  describe('NetworkSwitchError', () => {
    it('should create network switch error', () => {
      const error = new NetworkSwitchError('testnet');
      expect(error.message).toContain('testnet');
      expect(error.code).toBe('NETWORK_SWITCH_FAILED');
      expect(error.name).toBe('NetworkSwitchError');
    });
  });

  describe('BalanceFetchError', () => {
    it('should create balance fetch error with address', () => {
      const error = new BalanceFetchError(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7'
      );
      expect(error.message).toContain(
        'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7'
      );
      expect(error.code).toBe('BALANCE_FETCH_FAILED');
      expect(error.name).toBe('BalanceFetchError');
    });

    it('should create generic error without address', () => {
      const error = new BalanceFetchError();
      expect(error.message).toContain('Failed to fetch wallet balance');
    });
  });

  describe('InsufficientBalanceError', () => {
    it('should create insufficient balance error', () => {
      const error = new InsufficientBalanceError('100 STX', '50 STX');
      expect(error.message).toContain('100 STX');
      expect(error.message).toContain('50 STX');
      expect(error.code).toBe('INSUFFICIENT_BALANCE');
      expect(error.name).toBe('InsufficientBalanceError');
    });
  });

  describe('InvalidAddressError', () => {
    it('should create invalid address error', () => {
      const error = new InvalidAddressError('INVALID');
      expect(error.message).toContain('INVALID');
      expect(error.code).toBe('INVALID_ADDRESS');
      expect(error.name).toBe('InvalidAddressError');
    });
  });

  describe('getUserFriendlyErrorMessage', () => {
    it('should return wallet-specific messages', () => {
      expect(
        getUserFriendlyErrorMessage(new WalletNotFoundError('Xverse'))
      ).toContain('Xverse');
      expect(
        getUserFriendlyErrorMessage(new WalletConnectionRejectedError())
      ).toContain('rejected');
    });

    it('should handle generic errors', () => {
      const error = new Error('Generic error');
      expect(getUserFriendlyErrorMessage(error)).toBe('Generic error');
    });

    it('should handle unknown errors', () => {
      expect(getUserFriendlyErrorMessage('string error')).toBe(
        'An unexpected error occurred. Please try again.'
      );
    });

    it('should handle null/undefined', () => {
      expect(getUserFriendlyErrorMessage(null)).toBe(
        'An unexpected error occurred. Please try again.'
      );
      expect(getUserFriendlyErrorMessage(undefined)).toBe(
        'An unexpected error occurred. Please try again.'
      );
    });
  });
});
