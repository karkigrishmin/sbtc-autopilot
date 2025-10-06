# Network Support Refactoring - Status Report

**Date:** 2025-10-06
**Status:** IN PROGRESS - Core services updated, hooks and API routes pending

## Overview

The project is being refactored to properly support both **mainnet** and **testnet** networks. Previously, all protocol contract addresses were hardcoded for mainnet only.

## ✅ Completed

### 1. Protocol Constants Refactored (`lib/constants/protocols.ts`)

- **Changed from:** Single protocol addresses per protocol
- **Changed to:** Network-specific protocol configurations
- Structure: `PROTOCOLS: Record<ProtocolId, Record<Network, Protocol>>`
- Added helper functions:
  - `getProtocol(protocolId, network)` - Get protocol for specific network
  - `getAllProtocols(network)` - Get all protocols for network
- Updated sBTC contract to be network-specific: `SBTC_CONTRACT: Record<Network, {...}>`

**Note:** Testnet addresses are currently placeholders (starting with ST instead of SP). They need to be updated with actual testnet contract addresses when available.

### 2. Portfolio Service Updated (`services/portfolio/portfolio-service.ts`)

- All methods now accept `network` parameter (defaults to 'mainnet')
- **Updated methods:**
  - `getPortfolio(address, network)`
  - `getPositionForProtocol(address, protocolId, network)`
  - `getAllProtocolAPYs(network)`
  - `getOpportunities(portfolio, network)`
- Now uses `getProtocol(id, network)` instead of `PROTOCOLS[id]`

### 3. Blockchain Service Updated (`services/stacks/blockchain-service.ts`)

- `getSBTCBalance()` now uses network-specific sBTC contract
- Singleton properly initialized with mainnet
- Network can be changed via `setNetwork()` method

## ⏳ Pending (Critical)

### 4. AI Service - Network Awareness

**File:** `services/ai/ai-agent-service.ts`
**Status:** NOT STARTED

**Required changes:**

- Add `network` parameter to `AnalysisContext` type
- Update `analyzePortfolio()` to accept network in context
- Update prompt building to mention network (especially for testnet)
- Pass network through to portfolio service calls

### 5. Portfolio Hooks - Network Propagation

**File:** `lib/hooks/use-portfolio.ts`
**Status:** NOT STARTED

**Required changes:**

```typescript
import { useWalletStore } from '@/stores/wallet-store';

export function usePortfolio(address: string | null) {
  const network = useWalletStore((state) => state.network);

  return useQuery({
    queryKey: [PORTFOLIO_QUERY_KEY, address, network], // Include network
    queryFn: () => portfolioService.getPortfolio(address, network),
    // ...
  });
}

export function useProtocolAPYs() {
  const network = useWalletStore((state) => state.network);

  return useQuery({
    queryKey: [APYS_QUERY_KEY, network],
    queryFn: () => portfolioService.getAllProtocolAPYs(network),
    // ...
  });
}
```

### 6. AI API Routes - Network Support

**Files:**

- `app/api/ai/analyze/route.ts`
- `app/api/ai/chat/route.ts`
  **Status:** NOT STARTED

**Required changes:**

- Accept `network` in request body
- Pass network to `portfolioService.getPortfolio(address, network)`
- Pass network to `portfolioService.getAllProtocolAPYs(network)`
- Include network in AI analysis context

### 7. Tests - Network Parameter Updates

**Files:**

- `__tests__/unit/services/portfolio-service.test.ts`
- `__tests__/unit/services/ai-agent-service.test.ts`
  **Status:** NOT STARTED

**Required changes:**

- Update all portfolio service calls to include network parameter
- Add testnet-specific test cases
- Mock network switching scenarios

## 📋 Testnet Contract Addresses Needed

The following testnet addresses are **placeholders** and need to be updated:

| Protocol  | Mainnet Address                           | Testnet Address (TODO)                       |
| --------- | ----------------------------------------- | -------------------------------------------- |
| sBTC      | SP3DX3H4FEYZJZ586MFBS25ZW3HZDMEW92260R2PR | ST3DX3H4FEYZJZ586MFBS25ZW3HZDMEW92260R2PR ⚠️ |
| Zest      | SP2VCQJGH7PHP2DJK7Z0V48AGBHQAW3R3ZW1QF4N  | ST2VCQJGH7PHP2DJK7Z0V48AGBHQAW3R3ZW1QF4N ⚠️  |
| ALEX      | SP3K8BC0PPEVCV7NZ6QSRWPQ2JE9E5B6N3PA0KBR9 | ST3K8BC0PPEVCV7NZ6QSRWPQ2JE9E5B6N3PA0KBR9 ⚠️ |
| BitFlow   | SP1Z92MPDQEWZXW36VX71Q25HKF5K2EPCJ304F275 | ST1Z92MPDQEWZXW36VX71Q25HKF5K2EPCJ304F275 ⚠️ |
| Velar     | SP1Y5YSTAHZ88XYK1VPDH24GY0HPX5J4JECTMY4A1 | ST1Y5YSTAHZ88XYK1VPDH24GY0HPX5J4JECTMY4A1 ⚠️ |
| Hermetica | SPGYCP878RYFVT03ZT8TWGPKNYTSQB1578VVXHGE  | STGYCP878RYFVT03ZT8TWGPKNYTSQB1578VVXHGE ⚠️  |

⚠️ = Placeholder address (just changed SP to ST prefix)

## How to Find Real Testnet Addresses

1. **Check Protocol Documentation:**
   - Zest: https://docs.zestprotocol.com
   - ALEX: https://docs.alexgo.io
   - BitFlow: https://docs.bitflow.finance
   - Velar: https://docs.velar.co
   - Hermetica: https://docs.hermetica.fi

2. **Check Stacks Explorer (Testnet):**
   - https://explorer.hiro.so/?chain=testnet

3. **Contact Protocol Teams:**
   - Join their Discord/Telegram
   - Ask for testnet deployment addresses

4. **Check GitHub Repositories:**
   - Look for deployment scripts or contract addresses in README

## Implementation Priority

### HIGH PRIORITY (Breaks testnet functionality)

1. ✅ Update protocol constants
2. ✅ Update portfolio service
3. ✅ Update blockchain service
4. ⏳ Update portfolio hooks ← **NEXT**
5. ⏳ Update AI API routes

### MEDIUM PRIORITY (Feature completeness)

6. ⏳ Update AI service
7. ⏳ Update tests

### LOW PRIORITY (Can be done later)

8. Obtain real testnet contract addresses
9. Add network indicator in UI
10. Add network validation

## Testing Plan

After implementation:

1. **Mainnet Testing:**
   - Set `NEXT_PUBLIC_NETWORK=mainnet`
   - Verify all features work as before
   - Ensure correct mainnet addresses are used

2. **Testnet Testing:**
   - Set `NEXT_PUBLIC_NETWORK=testnet`
   - Verify network switches properly
   - Confirm testnet addresses are used
   - Test with testnet wallet addresses (ST...)

3. **Network Switching:**
   - Test switching between networks via wallet
   - Ensure data doesn't mix between networks
   - Verify cache keys include network

## Known Issues

1. **Testnet addresses are placeholders** - Will cause contract call failures
2. **AI service doesn't know about network** - May give incorrect advice
3. **Hooks don't propagate network** - Always uses mainnet
4. **API routes ignore network** - Always analyzes mainnet data

## Next Steps

1. Update `lib/hooks/use-portfolio.ts` to get network from wallet store
2. Update `app/api/ai/analyze/route.ts` to accept and use network parameter
3. Update `app/api/ai/chat/route.ts` to accept and use network parameter
4. Update AI service to be network-aware
5. Update all tests
6. Run full validation suite
7. Test on both mainnet and testnet

## Breaking Changes

### For Developers

**Before:**

```typescript
const portfolio = await portfolioService.getPortfolio(address);
const apys = await portfolioService.getAllProtocolAPYs();
```

**After:**

```typescript
const network = 'testnet'; // or 'mainnet'
const portfolio = await portfolioService.getPortfolio(address, network);
const apys = await portfolioService.getAllProtocolAPYs(network);
```

**Migration Guide:**

1. All portfolio service methods now require network parameter (defaults to 'mainnet')
2. Use `getProtocol(id, network)` instead of `PROTOCOLS[id]`
3. Use `SBTC_CONTRACT[network]` instead of `SBTC_CONTRACT`
4. Update React Query cache keys to include network

---

**Last Updated:** 2025-10-06
**Completed by:** Claude AI Assistant
**Remaining Work:** ~4-5 files to update + testing
