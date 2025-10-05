/**
 * Utility functions for Stacks blockchain operations
 */

import type { Network } from '@/lib/types/stacks';

/**
 * Format a Stacks address to shortened form (first 4 + last 4 characters)
 * @param address - Full Stacks address
 * @returns Shortened address (e.g., "SP2J...XYZ4")
 */
export function formatAddress(address: string): string {
  if (!address || address.length < 10) {
    return address;
  }
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

/**
 * Format STX amount with commas and suffix
 * @param amount - Amount in microSTX or STX
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted string (e.g., "1,234.56 STX")
 */
export function formatSTX(
  amount: string | number,
  decimals: number = 2
): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

  if (isNaN(numAmount)) {
    return '0.00 STX';
  }

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(numAmount);

  return `${formatted} STX`;
}

/**
 * Format sBTC amount with 8 decimal places and suffix
 * @param amount - Amount in sBTC
 * @param decimals - Number of decimal places (default: 8)
 * @returns Formatted string (e.g., "0.12345678 sBTC")
 */
export function formatSBTC(
  amount: string | number,
  decimals: number = 8
): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

  if (isNaN(numAmount)) {
    return '0.00000000 sBTC';
  }

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(numAmount);

  return `${formatted} sBTC`;
}

/**
 * Format any crypto amount with custom decimals
 * @param amount - Amount to format
 * @param decimals - Number of decimal places
 * @param symbol - Token symbol
 * @returns Formatted string
 */
export function formatCrypto(
  amount: string | number,
  decimals: number,
  symbol: string
): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

  if (isNaN(numAmount)) {
    return `0.${'0'.repeat(decimals)} ${symbol}`;
  }

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(numAmount);

  return `${formatted} ${symbol}`;
}

/**
 * Get Stacks explorer URL for an address or transaction
 * @param identifier - Address or transaction ID
 * @param network - Network (mainnet or testnet)
 * @param type - Type of explorer page (default: 'address')
 * @returns Explorer URL
 */
export function getExplorerUrl(
  identifier: string,
  network: Network = 'mainnet',
  type: 'address' | 'tx' = 'address'
): string {
  const baseUrl =
    network === 'mainnet'
      ? 'https://explorer.hiro.so'
      : 'https://explorer.hiro.so/?chain=testnet';

  return `${baseUrl}/${type}/${identifier}`;
}

/**
 * Validate a Stacks address format
 * @param address - Address to validate
 * @returns true if valid, false otherwise
 */
export function validateAddress(address: string): boolean {
  // Stacks addresses start with SP (mainnet) or ST (testnet)
  // followed by 28-41 alphanumeric characters
  const stacksAddressRegex = /^S[PT][0-9A-Z]{28,41}$/;
  return stacksAddressRegex.test(address);
}

/**
 * Convert microSTX to STX
 * @param microSTX - Amount in microSTX (1 STX = 1,000,000 microSTX)
 * @returns Amount in STX
 */
export function microSTXToSTX(microSTX: string | number): number {
  const amount = typeof microSTX === 'string' ? parseFloat(microSTX) : microSTX;
  return amount / 1_000_000;
}

/**
 * Convert STX to microSTX
 * @param stx - Amount in STX
 * @returns Amount in microSTX
 */
export function stxToMicroSTX(stx: string | number): number {
  const amount = typeof stx === 'string' ? parseFloat(stx) : stx;
  return Math.floor(amount * 1_000_000);
}

/**
 * Get network display name
 * @param network - Network type
 * @returns Display name
 */
export function getNetworkDisplayName(network: Network): string {
  return network === 'mainnet' ? 'Mainnet' : 'Testnet';
}

/**
 * Truncate text to specified length with ellipsis
 * @param text - Text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text
 */
export function truncateText(text: string, maxLength: number = 50): string {
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength)}...`;
}
