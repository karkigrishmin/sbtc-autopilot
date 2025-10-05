# Testing Guidelines

This document outlines our testing strategy, best practices, and guidelines for writing tests in the sBTC Autopilot project.

## Table of Contents

- [Testing Philosophy](#testing-philosophy)
- [Test Types](#test-types)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [Coverage Goals](#coverage-goals)
- [Best Practices](#best-practices)
- [Common Patterns](#common-patterns)

---

## Testing Philosophy

We follow these principles:

1. **Test behavior, not implementation** - Focus on what the code does, not how it does it
2. **Write tests that give confidence** - Tests should catch real bugs
3. **Keep tests simple and readable** - Tests are documentation
4. **Fast feedback** - Tests should run quickly
5. **Maintainable** - Tests should be easy to update

---

## Test Types

### 1. Unit Tests

**Purpose**: Test individual functions, utilities, and modules in isolation.

**Characteristics**:

- Fast execution (< 1ms per test)
- No external dependencies
- Test one thing at a time
- Easy to debug

**Location**: `__tests__/unit/`

**Example**:

```typescript
// __tests__/unit/lib/utils/stacks.test.ts
describe('formatAddress', () => {
  it('should shorten long addresses correctly', () => {
    const address = 'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ7';
    expect(formatAddress(address)).toBe('SP2J...9EJ7');
  });
});
```

**What to test**:

- ✅ Utility functions (`lib/utils/`)
- ✅ Helper functions
- ✅ Formatters and validators
- ✅ Constants and configurations
- ✅ Error classes

**What NOT to test**:

- ❌ Third-party libraries
- ❌ Framework internals
- ❌ Trivial getters/setters

---

### 2. Integration Tests

**Purpose**: Test how multiple modules work together (components + stores + hooks).

**Characteristics**:

- Moderate speed (< 100ms per test)
- May mock external services
- Test user interactions
- Focus on component behavior

**Location**: `__tests__/integration/`

**Example**:

```typescript
// __tests__/integration/components/wallet-connect-button.test.tsx
it('should open wallet modal on click', async () => {
  const user = userEvent.setup();
  render(<WalletConnectButton />);

  await user.click(screen.getByRole('button', { name: /connect/i }));

  expect(screen.getByRole('dialog')).toBeInTheDocument();
});
```

**What to test**:

- ✅ React components
- ✅ Custom hooks
- ✅ Store state management
- ✅ Component + store interactions
- ✅ User workflows

**What NOT to test**:

- ❌ Styling details (use visual regression tests)
- ❌ Animation timing
- ❌ Exact DOM structure

---

### 3. E2E Tests (Future)

**Purpose**: Test complete user journeys in a real browser.

**Characteristics**:

- Slow (seconds per test)
- Real browser environment
- End-to-end user flows
- High confidence

**Location**: `__tests__/e2e/`

**Example** (with Playwright):

```typescript
test('user can connect wallet and view balance', async ({ page }) => {
  await page.goto('/');
  await page.click('text=Connect Wallet');
  await page.click('text=Xverse');
  // ... wallet flow
  await expect(page.locator('[data-testid="balance"]')).toBeVisible();
});
```

---

## Running Tests

```bash
# Run all tests
pnpm test

# Run tests once (CI mode)
pnpm test run

# Run only unit tests
pnpm test:unit

# Run only integration tests
pnpm test:integration

# Run in watch mode
pnpm test:watch

# Run with UI
pnpm test:ui

# Generate coverage report
pnpm test:coverage

# Run full validation (lint + type-check + test)
pnpm validate
```

---

## Writing Tests

### Test Structure

Follow the **Arrange-Act-Assert** pattern:

```typescript
it('should do something', () => {
  // Arrange - Set up test data and dependencies
  const input = 'test';

  // Act - Execute the code under test
  const result = myFunction(input);

  // Assert - Verify the outcome
  expect(result).toBe('expected');
});
```

### Test Naming

Use clear, descriptive names:

✅ **Good**:

```typescript
it('should return shortened address for long addresses');
it('should throw error when address is invalid');
it('should update balance when wallet connects');
```

❌ **Bad**:

```typescript
it('works');
it('test1');
it('should work correctly');
```

### Component Testing

Use `renderWithProviders` from `lib/test-utils.tsx`:

```typescript
import { render, screen, userEvent } from '@/lib/test-utils';

it('should render correctly', () => {
  render(<MyComponent prop="value" />);

  expect(screen.getByText('value')).toBeInTheDocument();
});
```

### Mocking

#### Mock Zustand Store

```typescript
import { mockWalletStoreState } from '@/lib/test-utils';
import { mockConnectedWalletState } from '@/lib/mocks/wallet';

beforeEach(() => {
  mockWalletStoreState(mockConnectedWalletState);
});
```

#### Mock Functions

```typescript
import { vi } from 'vitest';

const mockFn = vi.fn();
mockFn.mockReturnValue('result');
mockFn.mockResolvedValue('async result');
```

#### Mock Modules

```typescript
vi.mock('@/services/wallet-service', () => ({
  connectWallet: vi.fn(),
  getBalance: vi.fn().mockResolvedValue({ stx: '100', sbtc: '1' }),
}));
```

---

## Coverage Goals

We aim for high coverage to ensure code quality and catch regressions:

| Metric         | Current Target | Long-term Goal |
| -------------- | -------------- | -------------- |
| **Statements** | 80%            | 90%            |
| **Branches**   | 75%            | 85%            |
| **Functions**  | 80%            | 90%            |
| **Lines**      | 80%            | 90%            |

### Priority Coverage

Focus coverage efforts on:

1. **Critical paths** (wallet connection, transactions)
2. **Business logic** (calculations, validations)
3. **Error handling** (edge cases, failure modes)
4. **User interactions** (clicks, form submissions)

### Coverage Exclusions

These are excluded from coverage requirements:

- Config files (`*.config.ts`)
- Test files (`*.test.ts`, `*.spec.ts`)
- Type definitions (`*.d.ts`)
- Mock data
- Layout components
- Development utilities

---

## Best Practices

### 1. Keep Tests Independent

Each test should be able to run alone:

✅ **Good**:

```typescript
beforeEach(() => {
  resetWalletStore();
});

it('test 1', () => {
  /* ... */
});
it('test 2', () => {
  /* ... */
});
```

❌ **Bad**:

```typescript
it('test 1', () => {
  const result = doSomething();
  globalState = result; // ❌ Shared state
});

it('test 2', () => {
  expect(globalState).toBe('...'); // ❌ Depends on test 1
});
```

### 2. Test One Thing at a Time

✅ **Good**:

```typescript
it('should format mainnet addresses', () => {
  expect(formatAddress('SP...')).toBe('SP2J...9EJ7');
});

it('should format testnet addresses', () => {
  expect(formatAddress('ST...')).toBe('ST2J...9EJ7');
});
```

❌ **Bad**:

```typescript
it('should format addresses', () => {
  expect(formatAddress('SP...')).toBe('SP2J...9EJ7');
  expect(formatAddress('ST...')).toBe('ST2J...9EJ7');
  expect(validateAddress('SP...')).toBe(true); // ❌ Testing multiple things
});
```

### 3. Use Descriptive Assertions

✅ **Good**:

```typescript
expect(result).toBe('expected value');
expect(user.isConnected).toBe(true);
expect(errors).toHaveLength(0);
```

❌ **Bad**:

```typescript
expect(result).toBeTruthy(); // ❌ What is truthy?
expect(user).toBeDefined(); // ❌ Too vague
```

### 4. Test Edge Cases

Don't just test the happy path:

```typescript
describe('formatSTX', () => {
  it('should format normal amounts', () => {
    expect(formatSTX(1234.56)).toBe('1,234.56 STX');
  });

  it('should handle zero', () => {
    expect(formatSTX(0)).toBe('0.00 STX');
  });

  it('should handle very large numbers', () => {
    expect(formatSTX(1e10)).toBe('10,000,000,000.00 STX');
  });

  it('should handle invalid input', () => {
    expect(formatSTX('invalid')).toBe('0.00 STX');
  });
});
```

### 5. Avoid Implementation Details

Test the public API, not internal implementation:

✅ **Good**:

```typescript
it('should connect wallet', async () => {
  const { connectWallet } = useWalletStore.getState();
  await connectWallet();
  expect(useWalletStore.getState().isConnected).toBe(true);
});
```

❌ **Bad**:

```typescript
it('should call setUserData internally', async () => {
  const spy = vi.spyOn(store, '_internalSetUserData'); // ❌ Testing internals
  await connectWallet();
  expect(spy).toHaveBeenCalled();
});
```

---

## Common Patterns

### Testing Async Code

```typescript
it('should fetch balance', async () => {
  const result = await getBalance('SP...');
  expect(result.stx).toBe('100');
});
```

### Testing Errors

```typescript
it('should throw error for invalid address', () => {
  expect(() => {
    validateAddress('INVALID');
  }).toThrow('Invalid address');
});
```

### Testing User Interactions

```typescript
it('should handle button click', async () => {
  const user = userEvent.setup();
  const handleClick = vi.fn();

  render(<Button onClick={handleClick}>Click me</Button>);
  await user.click(screen.getByRole('button'));

  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

### Testing Forms

```typescript
it('should submit form with input', async () => {
  const user = userEvent.setup();
  const handleSubmit = vi.fn();

  render(<MyForm onSubmit={handleSubmit} />);

  await user.type(screen.getByLabelText(/address/i), 'SP...');
  await user.click(screen.getByRole('button', { name: /submit/i }));

  expect(handleSubmit).toHaveBeenCalledWith({ address: 'SP...' });
});
```

### Testing Loading States

```typescript
it('should show loading state', () => {
  render(<MyComponent loading={true} />);
  expect(screen.getByRole('status')).toBeInTheDocument();
});
```

---

## Tips and Tricks

1. **Use `screen.debug()`** to see the rendered output
2. **Use `screen.logTestingPlaygroundURL()`** for query suggestions
3. **Run single test**: `pnpm test -t "test name"`
4. **Update snapshots**: `pnpm test -u`
5. **Check coverage**: `pnpm test:coverage`

---

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library Docs](https://testing-library.com/)
- [Testing Library Cheat Sheet](https://testing-library.com/docs/react-testing-library/cheatsheet)
- [Common Mistakes](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

---

**Remember**: Good tests give you confidence to refactor and deploy. Write tests that you'd want to maintain!
