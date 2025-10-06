import type { Protocol, ProtocolId, Network } from '@/lib/types/portfolio';

// Network-specific protocol configurations
export const PROTOCOLS: Record<ProtocolId, Record<Network, Protocol>> = {
  zest: {
    mainnet: {
      id: 'zest',
      name: 'Zest Protocol',
      description: 'Bitcoin lending protocol on Stacks',
      contractAddress: 'SP2VCQJGH7PHP2DJK7Z0V48AGBHQAW3R3ZW1QF4N',
      contractName: 'zest-protocol-v1',
      website: 'https://zestprotocol.com',
      docs: 'https://docs.zestprotocol.com',
      logo: '/logos/zest.svg',
      riskLevel: 'medium',
      isAudited: true,
      auditedBy: ['Least Authority', 'CoinFabrik'],
      category: 'lending',
    },
    testnet: {
      id: 'zest',
      name: 'Zest Protocol (Testnet)',
      description: 'Bitcoin lending protocol on Stacks',
      contractAddress: 'ST2VCQJGH7PHP2DJK7Z0V48AGBHQAW3R3ZW1QF4N', // TODO: Update with actual testnet address
      contractName: 'zest-protocol-v1',
      website: 'https://zestprotocol.com',
      docs: 'https://docs.zestprotocol.com',
      logo: '/logos/zest.svg',
      riskLevel: 'medium',
      isAudited: true,
      auditedBy: ['Least Authority', 'CoinFabrik'],
      category: 'lending',
    },
  },
  alex: {
    mainnet: {
      id: 'alex',
      name: 'ALEX',
      description: 'Decentralized exchange on Stacks',
      contractAddress: 'SP3K8BC0PPEVCV7NZ6QSRWPQ2JE9E5B6N3PA0KBR9',
      contractName: 'alex-vault',
      website: 'https://alexgo.io',
      docs: 'https://docs.alexgo.io',
      logo: '/logos/alex.svg',
      riskLevel: 'high',
      isAudited: true,
      auditedBy: ['Kudelski Security'],
      category: 'liquidity-pool',
    },
    testnet: {
      id: 'alex',
      name: 'ALEX (Testnet)',
      description: 'Decentralized exchange on Stacks',
      contractAddress: 'ST3K8BC0PPEVCV7NZ6QSRWPQ2JE9E5B6N3PA0KBR9', // TODO: Update with actual testnet address
      contractName: 'alex-vault',
      website: 'https://alexgo.io',
      docs: 'https://docs.alexgo.io',
      logo: '/logos/alex.svg',
      riskLevel: 'high',
      isAudited: true,
      auditedBy: ['Kudelski Security'],
      category: 'liquidity-pool',
    },
  },
  bitflow: {
    mainnet: {
      id: 'bitflow',
      name: 'BitFlow',
      description: 'Bitcoin DeFi on Stacks',
      contractAddress: 'SP1Z92MPDQEWZXW36VX71Q25HKF5K2EPCJ304F275',
      contractName: 'bitflow-staking',
      website: 'https://bitflow.finance',
      docs: 'https://docs.bitflow.finance',
      logo: '/logos/bitflow.svg',
      riskLevel: 'low',
      isAudited: true,
      auditedBy: ['Trail of Bits'],
      category: 'staking',
    },
    testnet: {
      id: 'bitflow',
      name: 'BitFlow (Testnet)',
      description: 'Bitcoin DeFi on Stacks',
      contractAddress: 'ST1Z92MPDQEWZXW36VX71Q25HKF5K2EPCJ304F275', // TODO: Update with actual testnet address
      contractName: 'bitflow-staking',
      website: 'https://bitflow.finance',
      docs: 'https://docs.bitflow.finance',
      logo: '/logos/bitflow.svg',
      riskLevel: 'low',
      isAudited: true,
      auditedBy: ['Trail of Bits'],
      category: 'staking',
    },
  },
  velar: {
    mainnet: {
      id: 'velar',
      name: 'Velar',
      description: 'Multi-feature DeFi protocol',
      contractAddress: 'SP1Y5YSTAHZ88XYK1VPDH24GY0HPX5J4JECTMY4A1',
      contractName: 'velar-core',
      website: 'https://velar.co',
      docs: 'https://docs.velar.co',
      logo: '/logos/velar.svg',
      riskLevel: 'medium',
      isAudited: true,
      auditedBy: ['Halborn'],
      category: 'liquidity-pool',
    },
    testnet: {
      id: 'velar',
      name: 'Velar (Testnet)',
      description: 'Multi-feature DeFi protocol',
      contractAddress: 'ST1Y5YSTAHZ88XYK1VPDH24GY0HPX5J4JECTMY4A1', // TODO: Update with actual testnet address
      contractName: 'velar-core',
      website: 'https://velar.co',
      docs: 'https://docs.velar.co',
      logo: '/logos/velar.svg',
      riskLevel: 'medium',
      isAudited: true,
      auditedBy: ['Halborn'],
      category: 'liquidity-pool',
    },
  },
  hermetica: {
    mainnet: {
      id: 'hermetica',
      name: 'Hermetica',
      description: 'Bitcoin-backed stablecoin',
      contractAddress: 'SPGYCP878RYFVT03ZT8TWGPKNYTSQB1578VVXHGE',
      contractName: 'hermetica-vault',
      website: 'https://hermetica.fi',
      docs: 'https://docs.hermetica.fi',
      logo: '/logos/hermetica.svg',
      riskLevel: 'medium',
      isAudited: true,
      auditedBy: ['OpenZeppelin'],
      category: 'lending',
    },
    testnet: {
      id: 'hermetica',
      name: 'Hermetica (Testnet)',
      description: 'Bitcoin-backed stablecoin',
      contractAddress: 'STGYCP878RYFVT03ZT8TWGPKNYTSQB1578VVXHGE', // TODO: Update with actual testnet address
      contractName: 'hermetica-vault',
      website: 'https://hermetica.fi',
      docs: 'https://docs.hermetica.fi',
      logo: '/logos/hermetica.svg',
      riskLevel: 'medium',
      isAudited: true,
      auditedBy: ['OpenZeppelin'],
      category: 'lending',
    },
  },
};

export const PROTOCOL_IDS = Object.keys(PROTOCOLS) as ProtocolId[];

/**
 * Get protocol configuration for a specific network
 */
export function getProtocol(
  protocolId: ProtocolId,
  network: Network = 'mainnet'
): Protocol {
  return PROTOCOLS[protocolId][network];
}

/**
 * Get all protocols for a specific network
 */
export function getAllProtocols(network: Network = 'mainnet'): Protocol[] {
  return PROTOCOL_IDS.map((id) => getProtocol(id, network));
}

// sBTC contract address - network specific
export const SBTC_CONTRACT: Record<Network, { address: string; name: string }> =
  {
    mainnet: {
      address: 'SP3DX3H4FEYZJZ586MFBS25ZW3HZDMEW92260R2PR',
      name: 'token-sbtc',
    },
    testnet: {
      address: 'ST3DX3H4FEYZJZ586MFBS25ZW3HZDMEW92260R2PR', // TODO: Update with actual testnet address
      name: 'token-sbtc',
    },
  };

// API endpoints
export const API_ENDPOINTS = {
  stacks: {
    mainnet: 'https://api.mainnet.hiro.so',
    testnet: 'https://api.testnet.hiro.so',
  },
  prices: {
    coingecko: 'https://api.coingecko.com/api/v3',
  },
};
