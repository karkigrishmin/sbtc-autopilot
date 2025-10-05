/**
 * Unit tests for Stacks utility functions
 */

import { describe, it, expect } from 'vitest';

import {
  formatAddress,
  formatSTX,
  formatSBTC,
  validateAddress,
  microSTXToSTX,
  stxToMicroSTX,
} from '@/lib/utils/stacks';

describe('Stacks Utility Functions', () => {
  describe('formatAddress', () => {
    it('should shorten long addresses correctly', () => {
      const address = 'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7';
      expect(formatAddress(address)).toBe('SP2J...9EJ7');
    });

    it('should return short addresses unchanged', () => {
      const address = 'SHORT';
      expect(formatAddress(address)).toBe('SHORT');
    });

    it('should handle empty strings', () => {
      expect(formatAddress('')).toBe('');
    });
  });

  describe('formatSTX', () => {
    it('should format STX amounts with decimals', () => {
      expect(formatSTX(1234.56789)).toBe('1,234.57 STX');
    });

    it('should handle string inputs', () => {
      expect(formatSTX('1000')).toBe('1,000.00 STX');
    });

    it('should handle zero', () => {
      expect(formatSTX(0)).toBe('0.00 STX');
    });

    it('should handle invalid inputs', () => {
      expect(formatSTX('invalid')).toBe('0.00 STX');
    });
  });

  describe('formatSBTC', () => {
    it('should format sBTC with 8 decimals', () => {
      expect(formatSBTC(0.12345678)).toBe('0.12345678 sBTC');
    });

    it('should handle string inputs', () => {
      expect(formatSBTC('0.5')).toBe('0.50000000 sBTC');
    });

    it('should handle zero', () => {
      expect(formatSBTC(0)).toBe('0.00000000 sBTC');
    });
  });

  describe('validateAddress', () => {
    it('should validate mainnet addresses', () => {
      expect(validateAddress('SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7')).toBe(
        true
      );
    });

    it('should validate testnet addresses', () => {
      expect(validateAddress('ST2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7')).toBe(
        true
      );
    });

    it('should reject invalid addresses', () => {
      expect(validateAddress('INVALID')).toBe(false);
      expect(validateAddress('XP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7')).toBe(
        false
      );
    });
  });

  describe('microSTX conversions', () => {
    it('should convert microSTX to STX', () => {
      expect(microSTXToSTX(1000000)).toBe(1);
      expect(microSTXToSTX(500000)).toBe(0.5);
    });

    it('should convert STX to microSTX', () => {
      expect(stxToMicroSTX(1)).toBe(1000000);
      expect(stxToMicroSTX(0.5)).toBe(500000);
    });

    it('should handle string inputs', () => {
      expect(microSTXToSTX('1000000')).toBe(1);
      expect(stxToMicroSTX('1')).toBe(1000000);
    });
  });
});
