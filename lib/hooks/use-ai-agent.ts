import { useMutation } from '@tanstack/react-query';
import { useAIStore } from '@/stores/ai-store';
import { useWalletStore } from '@/stores/wallet-store';
import type { AIDecision, ChatMessage } from '@/lib/types/ai';

/**
 * Hook to trigger AI analysis
 */
export function useAIAnalysis() {
  const address = useWalletStore((state) => state.address);
  const network = useWalletStore((state) => state.network);
  const goals = useAIStore((state) => state.goals);
  const { setLatestDecision, addDecision, setIsAnalyzing } = useAIStore();

  return useMutation({
    mutationFn: async () => {
      if (!address) {
        throw new Error('Wallet not connected');
      }

      setIsAnalyzing(true);

      const response = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address, goals, network }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Analysis failed');
      }

      const result = await response.json();
      return result.data as AIDecision;
    },
    onSuccess: (decision) => {
      setLatestDecision(decision);
      addDecision(decision);
      setIsAnalyzing(false);
    },
    onError: (error) => {
      // eslint-disable-next-line no-console
      console.error('AI analysis failed:', error);
      setIsAnalyzing(false);
    },
  });
}

/**
 * Hook for AI chat
 */
export function useAIChat() {
  const address = useWalletStore((state) => state.address);
  const network = useWalletStore((state) => state.network);
  const goals = useAIStore((state) => state.goals);
  const { chatMessages, addChatMessage } = useAIStore();

  return useMutation({
    mutationFn: async (userMessage: string) => {
      if (!address) {
        throw new Error('Wallet not connected');
      }

      // Add user message
      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: 'user',
        content: userMessage,
        timestamp: Date.now(),
      };
      addChatMessage(userMsg);

      // Send to API
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          address,
          messages: [...chatMessages, userMsg],
          goals,
          network,
        }),
      });

      if (!response.ok) {
        throw new Error('Chat failed');
      }

      const result = await response.json();
      return result.data.message as string;
    },
    onSuccess: (aiResponse) => {
      const aiMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: aiResponse,
        timestamp: Date.now(),
      };
      addChatMessage(aiMsg);
    },
  });
}
