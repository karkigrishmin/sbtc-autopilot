'use client';

import React from 'react';
import { useState, useRef, useEffect } from 'react';
import { useAIStore } from '@/stores/ai-store';
import { useAIChat } from '@/lib/hooks/use-ai-agent';
import { useWalletStore } from '@/stores/wallet-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, Send, X, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { toast } from 'sonner';

export function AIChat() {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isChatOpen = useAIStore((state) => state.isChatOpen);
  const setIsChatOpen = useAIStore((state) => state.setIsChatOpen);
  const chatMessages = useAIStore((state) => state.chatMessages);
  const clearChat = useAIStore((state) => state.clearChat);

  const address = useWalletStore((state) => state.address);

  const { mutate: sendMessage, isPending } = useAIChat();

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isChatOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isChatOpen]);

  const handleSend = () => {
    if (!input.trim() || isPending) return;

    if (!address) {
      toast.error('Please connect your wallet first');
      return;
    }

    const message = input.trim();
    setInput('');

    sendMessage(message, {
      onError: (error) => {
        toast.error(`Failed to send message: ${error.message}`);
      },
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Quick prompts
  const quickPrompts = [
    'Should I rebalance now?',
    'What are the risks?',
    'How can I earn more?',
    'Explain my portfolio',
  ];

  if (!isChatOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg transition-shadow hover:shadow-xl"
      >
        <Bot className="h-8 w-8 text-white" />
        <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white bg-green-500" />
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-full max-w-md"
    >
      <Card className="border-2 shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-lg">AI Assistant</CardTitle>
                <p className="text-xs text-white/80">
                  Ask me anything about your portfolio
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {chatMessages.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearChat}
                  className="text-white hover:bg-white/20"
                >
                  Clear
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsChatOpen(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Messages */}
          <ScrollArea className="h-96 p-4" ref={scrollRef}>
            <AnimatePresence>
              {chatMessages.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4 py-8 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">
                      Hi! I&apos;m your AI assistant
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Ask me anything about your portfolio
                    </p>
                  </div>

                  {/* Quick Prompts */}
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">
                      Quick questions:
                    </p>
                    {quickPrompts.map((prompt, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setInput(prompt);
                          inputRef.current?.focus();
                        }}
                        className="block w-full rounded-lg border px-3 py-2 text-left text-sm transition-colors hover:bg-accent"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {chatMessages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        'flex gap-3',
                        message.role === 'user'
                          ? 'justify-end'
                          : 'justify-start'
                      )}
                    >
                      {message.role === 'assistant' && (
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                          <Bot className="h-5 w-5 text-white" />
                        </div>
                      )}

                      <div
                        className={cn(
                          'max-w-[80%] rounded-lg px-4 py-2',
                          message.role === 'user'
                            ? 'bg-purple-500 text-white'
                            : 'bg-accent'
                        )}
                      >
                        <p className="whitespace-pre-wrap text-sm">
                          {message.content}
                        </p>
                        <p className="mt-1 text-xs opacity-70">
                          {new Date(message.timestamp).toLocaleTimeString()}
                        </p>
                      </div>

                      {message.role === 'user' && (
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500">
                          <User className="h-5 w-5 text-white" />
                        </div>
                      )}
                    </motion.div>
                  ))}

                  {/* Loading indicator */}
                  {isPending && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-3"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                        <Bot className="h-5 w-5 text-white" />
                      </div>
                      <div className="rounded-lg bg-accent px-4 py-2">
                        <div className="flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span className="text-sm">Thinking...</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </AnimatePresence>
          </ScrollArea>

          {/* Input */}
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about your portfolio..."
                disabled={isPending}
                className="flex-1"
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isPending}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Press Enter to send
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
