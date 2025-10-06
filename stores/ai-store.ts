import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AIDecision, ChatMessage, UserGoals } from '@/lib/types/ai';

interface AIStore {
  // Latest decision
  latestDecision: AIDecision | null;
  setLatestDecision: (decision: AIDecision) => void;

  // Decision history
  decisions: AIDecision[];
  addDecision: (decision: AIDecision) => void;

  // Chat messages
  chatMessages: ChatMessage[];
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;

  // User goals
  goals: UserGoals;
  setGoals: (goals: Partial<UserGoals>) => void;

  // UI state
  isAnalyzing: boolean;
  setIsAnalyzing: (analyzing: boolean) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
}

const DEFAULT_GOALS: UserGoals = {
  targetAPY: 7,
  riskTolerance: 'moderate',
  investmentHorizon: 'medium',
  rebalanceThreshold: 0.5,
  autoExecute: false,
  maxGasCost: 10,
};

export const useAIStore = create<AIStore>()(
  persist(
    (set) => ({
      latestDecision: null,
      setLatestDecision: (decision) => set({ latestDecision: decision }),

      decisions: [],
      addDecision: (decision) =>
        set((state) => ({
          decisions: [decision, ...state.decisions].slice(0, 50), // Keep last 50
          latestDecision: decision,
        })),

      chatMessages: [],
      addChatMessage: (message) =>
        set((state) => ({
          chatMessages: [...state.chatMessages, message],
        })),
      clearChat: () => set({ chatMessages: [] }),

      goals: DEFAULT_GOALS,
      setGoals: (goals) =>
        set((state) => ({
          goals: { ...state.goals, ...goals },
        })),

      isAnalyzing: false,
      setIsAnalyzing: (analyzing) => set({ isAnalyzing: analyzing }),

      isChatOpen: false,
      setIsChatOpen: (open) => set({ isChatOpen: open }),
    }),
    {
      name: 'ai-storage',
      partialize: (state) => ({
        decisions: state.decisions,
        goals: state.goals,
      }),
    }
  )
);
