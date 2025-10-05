import type { Protocol, ProtocolId } from '@/lib/types/portfolio';

export const PROTOCOLS: Record<ProtocolId, Protocol> = {
  zest: {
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
  alex: {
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
  bitflow: {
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
  velar: {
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
  hermetica: {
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
};

export const PROTOCOL_IDS = Object.keys(PROTOCOLS) as ProtocolId[];

// sBTC contract address
export const SBTC_CONTRACT = {
  address: 'SP3DX3H4FEYZJZ586MFBS25ZW3HZDMEW92260R2PR',
  name: 'token-sbtc',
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
