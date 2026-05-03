"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Command, 
  Search, 
  Zap, 
  FileText, 
  Users, 
  Sparkles, 
  Terminal, 
  CheckCircle2, 
  Send,
  FileDown,
  X
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  isDemoMode: boolean;
  currentView: string;
  onExecutePayoff: (command: string) => void;
}

export default function CommandPalette({ isOpen, onClose, isDemoMode, currentView, onExecutePayoff }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionSteps, setExecutionSteps] = useState<string[]>([]);
  const [showFinalState, setShowFinalState] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setIsExecuting(false);
      setExecutionSteps([]);
      setShowFinalState(false);
    }
  }, [isOpen]);

  const handleExecute = (cmd?: string) => {
    const finalQuery = cmd || query;
    if (!finalQuery) return;

    setIsExecuting(true);
    setExecutionSteps([]);

    // Complex Chain Simulation: "Quote Acme Corp for Base + ProcessPilot and email it."
    const steps = [
      "Accessing Lead Profile: Acme Corp... [SUCCESS]",
      "Analyzing recent objections from Strategy AI... [DONE]",
      "Pulling pricing variables from Architectural Estimator... [DONE]",
      "Forging Executive Statement of Work... [DONE]"
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setExecutionSteps(prev => [...prev, steps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onClose(); // Close modal immediately before/with payoff
          onExecutePayoff(finalQuery);
        }, 500);
      }
    }, 300);
  };

  const handleFinalDispatch = () => {
    toast.success(isDemoMode ? "Simulation Success" : "Command Dispatched", {
      description: "Acme Corp quote has been sent via the Nexus Autonomous Agent.",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[15%] left-1/2 -translate-x-1/2 w-full max-w-2xl z-[110] px-4"
          >
            <div className="glass-morphism rounded-[2.5rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
              <div className="p-6 border-b border-white/5 flex items-center gap-4">
                <Search size={24} className="text-blue-400 shrink-0" />
                <input 
                  ref={inputRef}
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleExecute();
                    if (e.key === 'Escape') onClose();
                  }}
                  placeholder="What do you need Nexus to execute?"
                  className="w-full bg-transparent border-none text-xl font-medium text-white focus:outline-none placeholder:text-zinc-600"
                />
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-500"
                >
                  <X size={20} />
                </button>
              </div>

              {!isExecuting && (
                <div className="p-8 space-y-6">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-4 ml-1">
                      Quick Actions: {currentView === 'dashboard' ? 'Dashboard' : 'PersonaForge'}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {currentView === 'dashboard' ? (
                        <>
                          {[
                            { label: 'Follow up with stale leads', icon: Users, cmd: 'Follow up stale leads' },
                            { label: 'Review Q3 Revenue Projection', icon: Zap, cmd: 'Revenue forecast' },
                          ].map((chip, i) => (
                            <button 
                              key={i}
                              onClick={() => handleExecute(chip.cmd)}
                              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all group"
                            >
                              <chip.icon size={14} className="text-zinc-500 group-hover:text-blue-400" />
                              <span className="text-xs font-bold text-zinc-400 group-hover:text-white">{chip.label}</span>
                            </button>
                          ))}
                        </>
                      ) : (
                        <>
                          {[
                            { label: 'Generate new variant for Tom', icon: Sparkles, cmd: 'Variant for Tom' },
                            { label: 'Sync campaign to LinkedIn', icon: Send, cmd: 'LinkedIn sync' },
                          ].map((chip, i) => (
                            <button 
                              key={i}
                              onClick={() => handleExecute(chip.cmd)}
                              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all group"
                            >
                              <chip.icon size={14} className="text-zinc-500 group-hover:text-blue-400" />
                              <span className="text-xs font-bold text-zinc-400 group-hover:text-white">{chip.label}</span>
                            </button>
                          ))}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {isExecuting && (
                <div className="p-8 bg-[#030303] min-h-[300px]">
                  <div className="flex items-center gap-3 mb-6">
                    <Terminal size={18} className="text-blue-400" />
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Nexus Autonomous Execution Engine</h4>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    {executionSteps.map((step, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 text-emerald-400/80"
                      >
                        <CheckCircle2 size={12} className="text-emerald-500" />
                        <span>[Done] {step}</span>
                      </motion.div>
                    ))}
                    {!showFinalState && (
                      <div className="flex items-center gap-3 text-blue-400 animate-pulse">
                        <Zap size={12} className="animate-bounce" />
                        <span>Running cross-modular synthesis...</span>
                      </div>
                    )}
                  </div>

                  <AnimatePresence>
                    {showFinalState && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-10 pt-8 border-t border-white/5 space-y-6"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                              <FileDown className="text-blue-400" size={24} />
                            </div>
                            <div>
                              <p className="text-sm font-bold">Acme_Corp_Proposal.pdf</p>
                              <p className="text-[10px] text-zinc-500 font-black uppercase">Generated via Architectural Estimator</p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end">
                            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Email Draft Ready</span>
                            <span className="text-[10px] text-zinc-500">To: sarah.j@acme.com</span>
                          </div>
                        </div>

                        <Button 
                          onClick={handleFinalDispatch}
                          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-7 rounded-2xl uppercase tracking-widest shadow-2xl shadow-blue-600/20 text-sm"
                        >
                          Approve & Dispatch Execution
                          <Send size={18} className="ml-3" />
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              <div className="p-4 bg-white/5 border-t border-white/5 flex items-center justify-between px-8">
                <div className="flex items-center gap-4 text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                  <div className="flex items-center gap-1.5">
                    <kbd className="bg-white/10 px-1.5 py-0.5 rounded border border-white/10">ESC</kbd>
                    <span>Close</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <kbd className="bg-white/10 px-1.5 py-0.5 rounded border border-white/10">ENTER</kbd>
                    <span>Execute</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span className="text-[9px] font-bold text-zinc-400 uppercase">Omni-Command v1.0</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
