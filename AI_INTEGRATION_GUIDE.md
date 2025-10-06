# AI Integration Quick Start Guide

## Setup

### 1. Add Your Anthropic API Key

Edit `.env.local` and add your API key:

```bash
ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here
```

Get your API key from: https://console.anthropic.com/

### 2. Restart Development Server

```bash
pnpm dev
```

## Usage in Components

### Analyze Portfolio

```typescript
import { useAIAnalysis } from '@/lib/hooks/use-ai-agent';
import { useAIStore } from '@/stores/ai-store';

function MyComponent() {
  const { mutate: analyze, isPending } = useAIAnalysis();
  const latestDecision = useAIStore((state) => state.latestDecision);
  const goals = useAIStore((state) => state.goals);

  const handleAnalyze = () => {
    analyze();
  };

  return (
    <div>
      <button onClick={handleAnalyze} disabled={isPending}>
        {isPending ? 'Analyzing...' : 'Analyze Portfolio'}
      </button>

      {latestDecision && (
        <div>
          <h3>{latestDecision.recommendation}</h3>
          <p>Confidence: {(latestDecision.confidence * 100).toFixed(0)}%</p>
          <p>{latestDecision.reasoning}</p>
        </div>
      )}
    </div>
  );
}
```

### Chat with AI

```typescript
import { useAIChat } from '@/lib/hooks/use-ai-agent';
import { useAIStore } from '@/stores/ai-store';

function ChatComponent() {
  const { mutate: sendMessage, isPending } = useAIChat();
  const chatMessages = useAIStore((state) => state.chatMessages);

  const handleSend = (message: string) => {
    sendMessage(message);
  };

  return (
    <div>
      {chatMessages.map((msg) => (
        <div key={msg.id}>
          <strong>{msg.role}:</strong> {msg.content}
        </div>
      ))}

      <input
        onKeyPress={(e) => {
          if (e.key === 'Enter') {
            handleSend(e.target.value);
          }
        }}
      />
    </div>
  );
}
```

### Update User Goals

```typescript
import { useAIStore } from '@/stores/ai-store';

function GoalsComponent() {
  const { goals, setGoals } = useAIStore();

  return (
    <div>
      <label>
        Target APY:
        <input
          type="number"
          value={goals.targetAPY}
          onChange={(e) => setGoals({ targetAPY: parseFloat(e.target.value) })}
        />
      </label>

      <label>
        Risk Tolerance:
        <select
          value={goals.riskTolerance}
          onChange={(e) => setGoals({
            riskTolerance: e.target.value as 'conservative' | 'moderate' | 'aggressive'
          })}
        >
          <option value="conservative">Conservative</option>
          <option value="moderate">Moderate</option>
          <option value="aggressive">Aggressive</option>
        </select>
      </label>
    </div>
  );
}
```

### View Decision History

```typescript
import { useAIStore } from '@/stores/ai-store';

function HistoryComponent() {
  const decisions = useAIStore((state) => state.decisions);

  return (
    <div>
      <h2>Decision History</h2>
      {decisions.map((decision) => (
        <div key={decision.id}>
          <p>{new Date(decision.timestamp).toLocaleString()}</p>
          <p>Action: {decision.action}</p>
          <p>{decision.recommendation}</p>
        </div>
      ))}
    </div>
  );
}
```

## API Routes

### POST /api/ai/analyze

Analyze a user's portfolio and get AI recommendations.

**Request:**

```json
{
  "address": "SP2ABC123...",
  "goals": {
    "targetAPY": 8,
    "riskTolerance": "moderate",
    "investmentHorizon": "medium",
    "rebalanceThreshold": 0.5,
    "autoExecute": false,
    "maxGasCost": 10
  }
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "decision-1696780800000",
    "timestamp": 1696780800000,
    "action": "rebalance",
    "confidence": 0.85,
    "reasoning": "ALEX protocol has declined...",
    "recommendation": "Move 0.5 sBTC from ALEX to Zest",
    "rebalance": {
      "from": {
        "protocol": "alex",
        "amount": "0.5",
        "valueUSD": 30000
      },
      "to": {
        "protocol": "zest",
        "estimatedAPY": 6.2
      },
      "expectedImprovement": {
        "apyIncrease": 1.5,
        "dailyEarningsIncrease": 12.5,
        "yearlyEarningsIncrease": 4562.5
      }
    },
    "risks": [
      {
        "level": "medium",
        "description": "Protocol smart contract risk"
      }
    ],
    "alternatives": [
      {
        "action": "Wait for better conditions",
        "pros": ["Avoid gas costs"],
        "cons": ["Miss opportunity"]
      }
    ],
    "reviewAt": 1696867200000
  },
  "timestamp": 1696780800000
}
```

### POST /api/ai/chat

Chat with AI about your portfolio.

**Request:**

```json
{
  "address": "SP2ABC123...",
  "messages": [
    {
      "id": "msg-1",
      "role": "user",
      "content": "What's my current risk level?",
      "timestamp": 1696780800000
    }
  ],
  "goals": {
    "targetAPY": 7,
    "riskTolerance": "moderate"
  }
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "message": "Your portfolio has a risk score of 45/100, which is moderate...",
    "timestamp": 1696780800000
  }
}
```

## Testing Without API Key

Use the simulation methods for development:

```typescript
import { aiAgentService } from '@/services/ai/ai-agent-service';

// Simulate a rebalance decision
const decision = await aiAgentService.simulateDecision('rebalance');

// Simulate a hold decision
const holdDecision = await aiAgentService.simulateDecision('hold');

// Get quick insights (doesn't require API key)
const insights = await aiAgentService.getQuickInsights(portfolio);
```

## Store State Structure

```typescript
{
  // Latest AI decision
  latestDecision: AIDecision | null,

  // Last 50 decisions
  decisions: AIDecision[],

  // Current chat conversation
  chatMessages: ChatMessage[],

  // User preferences
  goals: {
    targetAPY: 7,
    riskTolerance: 'moderate',
    investmentHorizon: 'medium',
    rebalanceThreshold: 0.5,
    autoExecute: false,
    maxGasCost: 10
  },

  // UI state
  isAnalyzing: boolean,
  isChatOpen: boolean
}
```

## Error Handling

```typescript
import { useAIAnalysis } from '@/lib/hooks/use-ai-agent';
import { toast } from 'sonner';

function MyComponent() {
  const { mutate: analyze, error } = useAIAnalysis();

  const handleAnalyze = () => {
    analyze(undefined, {
      onError: (error) => {
        toast.error(`Analysis failed: ${error.message}`);
      },
      onSuccess: (decision) => {
        toast.success('Analysis complete!');
      }
    });
  };

  return <button onClick={handleAnalyze}>Analyze</button>;
}
```

## Performance Tips

1. **Edge Runtime**: API routes use Edge runtime for faster responses
2. **Caching**: TanStack Query caches responses automatically
3. **Persistence**: Only decisions and goals are persisted to localStorage
4. **Rate Limiting**: Claude API has rate limits - handle gracefully

## Common Issues

### "ANTHROPIC_API_KEY is not set"

- Make sure `.env.local` exists
- Restart the dev server after adding the key
- Check the key starts with `sk-ant-`

### "Wallet not connected"

- Analysis requires a connected wallet
- Use `useWalletStore` to check connection status

### "Analysis failed"

- Check API key is valid
- Verify you have API credits
- Check browser console for detailed errors

## Next Steps

Ready to build the UI! See `SESSION_PHASE_2.2_COMPLETE.md` for what's implemented.

Phase 2.3 will add:

- Dashboard with AI insights
- Visual decision cards
- Interactive chat interface
- One-click rebalancing
