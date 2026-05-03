"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, ArrowRight } from 'lucide-react';
import { useStore } from '@/lib/store';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Message {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: Date;
}

export default function ChatInterface() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi, I'm your AI guide at Nexus. Tell me about your business challenges or type 'show demos' to explore our AI solutions.",
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const { setViewMode, setIsTransitioning, setIsUnlocked } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Unlock the site on first interaction
    setIsUnlocked(true);

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Trigger detection
    const triggerPhrases = ['show demos', 'explore our work', 'show portfolio', 'view demos', 'portfolio', 'demos'];
    const shouldTrigger = triggerPhrases.some(phrase => input.toLowerCase().includes(phrase));

    if (shouldTrigger) {
      setTimeout(() => {
        setIsTyping(false);
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "Absolutely! Preparing the demo showcase for you now. Get ready for the magic...",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        
        // Start transition after a short delay
        setTimeout(() => {
          setIsTransitioning(true);
          setTimeout(() => setViewMode('portfolio'), 1000);
        }, 1500);
      }, 1000);
      return;
    }

    // Mock AI response for other queries
    setTimeout(() => {
      setIsTyping(false);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "That sounds like a fascinating challenge. We've built custom AI agents for similar use cases in the past. Would you like to see our portfolio to see them in action?",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto p-4 md:p-8">
      <div className="flex-1 overflow-y-auto space-y-6 mb-8 scrollbar-hide" ref={scrollRef}>
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex items-start gap-4",
                message.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                message.role === 'assistant' ? "bg-blue-600/20 text-blue-400" : "bg-purple-600/20 text-purple-400"
              )}>
                {message.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className={cn(
                "max-w-[80%] p-4 rounded-2xl glass-morphism",
                message.role === 'assistant' ? "rounded-tl-none" : "rounded-tr-none border-purple-500/30"
              )}>
                <p className="text-sm leading-relaxed">{message.content}</p>
                {message.role === 'assistant' && (message.id === '1' || message.content.includes('portfolio')) && (
                   <div className="mt-4 flex gap-2 flex-wrap">
                      <button 
                        onClick={() => {
                           setInput('show demos');
                           setTimeout(handleSend, 0);
                        }}
                        className="text-xs px-3 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/30 hover:bg-blue-600/40 transition-colors flex items-center gap-1.5"
                      >
                        <Sparkles size={12} />
                        View Our AI Demos
                      </button>
                   </div>
                )}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-zinc-500 ml-14"
            >
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center bg-zinc-950 border border-zinc-800 rounded-2xl p-2 pl-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Describe your challenge..."
            className="flex-1 bg-transparent border-none focus:outline-none text-zinc-100 placeholder:text-zinc-600 py-3"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-3 bg-zinc-100 text-black rounded-xl hover:bg-white disabled:opacity-50 disabled:hover:bg-zinc-100 transition-all flex items-center justify-center"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
