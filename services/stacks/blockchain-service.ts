import {
  callReadOnlyFunction,
  cvToValue,
  principalCV,
  type ClarityValue,
} from '@stacks/transactions';
import type { Network } from '@/lib/types/portfolio';
import { API_ENDPOINTS, SBTC_CONTRACT } from '@/lib/constants/protocols';

export class BlockchainService {
  private network: Network;

  constructor(network: Network = 'mainnet') {
    this.network = network;
  }

  /**
   * Call a read-only contract function
   */
  async callReadOnly<T>(
    contractAddress: string,
    contractName: string,
    functionName: string,
    functionArgs: ClarityValue[]
  ): Promise<T> {
    try {
      const result = await callReadOnlyFunction({
        network: this.network,
        contractAddress,
        contractName,
        functionName,
        functionArgs,
        senderAddress: contractAddress,
      });

      return cvToValue(result) as T;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      // eslint-disable-next-line no-console
      console.error('Blockchain call failed:', error);
      throw new Error(`Failed to call ${functionName}: ${errorMessage}`);
    }
  }

  /**
   * Get sBTC balance for an address
   */
  async getSBTCBalance(address: string): Promise<string> {
    try {
      const contract = SBTC_CONTRACT[this.network];
      const balance = await this.callReadOnly<number>(
        contract.address,
        contract.name,
        'get-balance',
        [principalCV(address)]
      );

      // Convert from smallest unit (satoshis) to BTC
      return (balance / 100_000_000).toString();
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Failed to get sBTC balance:', error);
      return '0';
    }
  }

  /**
   * Get STX balance for an address
   */
  async getSTXBalance(address: string): Promise<string> {
    try {
      const apiUrl = `${API_ENDPOINTS.stacks[this.network]}/extended/v1/address/${address}/balances`;
      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      const balance = data.stx.balance;

      // Convert from microstacks to STX
      return (balance / 1_000_000).toString();
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Failed to get STX balance:', error);
      return '0';
    }
  }

  /**
   * Check if address has any positions in a protocol
   */
  async hasPositionInProtocol(
    address: string,
    protocolAddress: string,
    protocolContract: string
  ): Promise<boolean> {
    try {
      // This is a generic check - each protocol may need custom logic
      const result = await this.callReadOnly<unknown>(
        protocolAddress,
        protocolContract,
        'get-user-position',
        [principalCV(address)]
      );

      return result !== null && result !== undefined;
    } catch {
      // If function doesn't exist or fails, assume no position
      return false;
    }
  }

  /**
   * Set network (useful for testing)
   */
  setNetwork(network: Network): void {
    this.network = network;
  }

  /**
   * Get current network
   */
  getNetwork(): Network {
    return this.network;
  }
}

// Export singleton instance - initialize with mainnet by default
// Network can be changed via setNetwork() method
export const blockchainService = new BlockchainService('mainnet');
