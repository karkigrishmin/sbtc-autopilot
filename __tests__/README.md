# Test Architecture

This directory contains all tests for the sBTC Autopilot application, organized by test type and scope.

## Directory Structure

```
__tests__/
├── README.md                          # This file
├── setup.ts                           # Global test setup
├── unit/                              # Unit tests (pure functions, utilities)
│   ├── lib/
│   │   ├── utils/
│   │   │   └── stacks.test.ts        # Stacks utility function tests
│   │   └── errors/
│   │       └── wallet-errors.test.ts # Wallet error class tests
│   └── services/
│       └── stacks/
│           └── (future tests)         # Wallet service tests
├── integration/                       # Integration tests (components + hooks)
│   ├── components/
│   │   └── wallet-connect-button.test.tsx # Component integration tests
│   ├── hooks/
│   │   └── use-wallet.test.ts        # Hook integration tests
│   └── stores/
│       └── wallet-store.test.ts      # Store integration tests
└── e2e/                              # End-to-end tests (future)
    └── (future Playwright/Cypress tests)
```

## Test Types

### Unit Tests (`__tests__/unit/`)

Tests for pure functions, utilities, and isolated modules. These tests:

- Have NO external dependencies
- Run FAST
- Test one function/class at a time
- Use simple assertions

**Current Coverage:**

- ✅ `lib/utils/stacks.ts` - Format, validation, and conversion functions
- ✅ `lib/errors/wallet-errors.ts` - Custom error classes and helper functions

**Example:**

```typescript
describe('formatAddress', () => {
  it('should shorten long addresses correctly', () => {
    const address = 'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7';
    expect(formatAddress(address)).toBe('SP2J...9EJ7');
  });
});
```

### Integration Tests (`__tests__/integration/`)

Tests for components, hooks, and stores that interact with multiple modules. These tests:

- May have dependencies on other modules
- Test user interactions and state changes
- Use React Testing Library for components
- Mock external services (wallet, API)

**Current Status:**

- ⏳ Placeholder tests created (need implementation)
- ⏳ Need React Testing Library setup
- ⏳ Need proper mocking strategies

**Future Tests:**

- `components/wallet-connect-button.test.tsx` - Button interactions, dropdown menu
- `hooks/use-wallet.test.ts` - Auto-reconnect, auto-refresh, error handling
- `stores/wallet-store.test.ts` - State management, persistence

### E2E Tests (`__tests__/e2e/`)

End-to-end tests for complete user flows (future implementation).

**Future Tools:**

- Playwright or Cypress
- Test complete wallet connection flow
- Test multi-page interactions

## Running Tests

```bash
# Run all tests
pnpm test

# Run all tests (one-off, not watch mode)
pnpm test run

# Run only unit tests
pnpm test:unit

# Run only integration tests
pnpm test:integration

# Run tests in watch mode
pnpm test:watch

# Run tests with UI
pnpm test:ui

# Generate coverage report
pnpm test:coverage
```

## Test Configuration

**Config File:** `vitest.config.ts`

Key settings:

- **Environment:** `jsdom` (for DOM testing)
- **Globals:** `true` (no need to import `describe`, `it`, `expect`)
- **Setup:** `__tests__/setup.ts` (loads `@testing-library/jest-dom`)
- **Coverage Provider:** `v8`

## Writing Tests

### Unit Test Pattern

```typescript
/**
 * Unit tests for [module name]
 */

import { describe, it, expect } from 'vitest';
import { functionToTest } from '@/path/to/module';

describe('Module Name', () => {
  describe('functionToTest', () => {
    it('should handle normal case', () => {
      expect(functionToTest('input')).toBe('expected');
    });

    it('should handle edge case', () => {
      expect(functionToTest('')).toBe('default');
    });
  });
});
```

### Integration Test Pattern (Future)

```typescript
/**
 * Integration tests for [component/hook name]
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Component } from '@/components/component';

describe('Component Integration Tests', () => {
  it('should render correctly', () => {
    render(<Component />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('should handle user interaction', () => {
    const mockFn = vi.fn();
    render(<Component onClick={mockFn} />);
    fireEvent.click(screen.getByRole('button'));
    expect(mockFn).toHaveBeenCalled();
  });
});
```

## Test Naming Conventions

- **File names:** `*.test.ts` or `*.test.tsx`
- **Describe blocks:** Use the module/component name
- **Test descriptions:** Use "should..." pattern
- **Be specific:** Describe what the test actually tests

**Good:**

```typescript
it('should format mainnet addresses with SP prefix', () => {
  // test implementation
});
```

**Bad:**

```typescript
it('works', () => {
  // test implementation
});
```

## TODO: Future Test Improvements

1. **Implement Integration Tests**
   - Set up proper React component testing
   - Mock @stacks/connect library
   - Test wallet connection flow end-to-end

2. **Add E2E Tests**
   - Install Playwright or Cypress
   - Create wallet connection flow tests
   - Test across different browsers

3. **Improve Coverage**
   - Aim for 80%+ code coverage
   - Focus on critical paths (wallet, transactions)
   - Add edge case tests

4. **Add Visual Regression Tests**
   - Chromatic or Percy integration
   - Test component visual states

5. **Performance Tests**
   - Test component render performance
   - Test large data set handling

## Coverage Goals

| Module     | Current | Target |
| ---------- | ------- | ------ |
| Utils      | 100%    | 100%   |
| Errors     | 100%    | 100%   |
| Services   | 0%      | 80%    |
| Hooks      | 0%      | 80%    |
| Components | 0%      | 70%    |
| Stores     | 0%      | 80%    |

---

**Last Updated:** 2025-10-05
**Vitest Version:** 1.6.1
**Test Framework:** Vitest + jsdom
**Assertion Library:** Vitest (built-in)
