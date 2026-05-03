"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Zap, Target, Cpu, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface FeatureGuideProps {
  isOpen: boolean;
  onClose: () => void;
  solution: {
    id: string;
    title: string;
    tagline: string;
    description: string;
    roi: string;
    icon: React.ReactNode;
    color: string;
    features: string[];
    capabilities: string[];
    benefits: string[];
  } | null;
  onExplore: () => void;
}

export default function FeatureGuide({ isOpen, onClose, solution, onExplore }: FeatureGuideProps) {
  if (!solution) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 z-[120] w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 p-4 md:p-6"
          >
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-950 shadow-2xl">
              {/* Background Glow */}
              <div className={`absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br ${solution.color} opacity-20 blur-[100px] pointer-events-none`} />
              
              <div className="relative flex flex-col md:flex-row h-full">
                {/* Left Side: Overview */}
                <div className="w-full md:w-2/5 p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/5">
                  <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${solution.color} shadow-lg text-white`}>
                    {React.cloneElement(solution.icon as React.ReactElement, { className: 'h-8 w-8' })}
                  </div>
                  
                  <Badge variant="outline" className="mb-4 border-blue-500/20 bg-blue-500/5 text-blue-400">
                    Agent Intelligence Unit
                  </Badge>
                  
                  <h2 className="text-3xl font-black text-white mb-2">{solution.title}</h2>
                  <p className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-6">{solution.tagline}</p>
                  
                  <p className="text-zinc-400 leading-relaxed mb-8">
                    {solution.description}
                  </p>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-8">
                    <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Projected ROI</p>
                    <p className="text-xl font-black text-emerald-400">{solution.roi}</p>
                  </div>

                  <Button 
                    className="w-full h-14 rounded-2xl bg-white text-black font-black hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 group"
                    onClick={onExplore}
                  >
                    Launch Agent Demo
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                {/* Right Side: Features & Capabilities */}
                <div className="flex-1 p-8 md:p-12 bg-zinc-900/30">
                  <button 
                    onClick={onClose}
                    className="absolute top-6 right-6 h-10 w-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-500 hover:text-white transition-colors border border-white/10"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="space-y-10">
                    {/* Features */}
                    <section>
                      <div className="flex items-center gap-2 mb-4">
                        <Cpu className="h-5 w-5 text-blue-400" />
                        <h3 className="text-sm font-black uppercase tracking-widest text-white">Core Technology</h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {solution.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                            <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                            <span className="text-sm text-zinc-300 font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Capabilities */}
                    <section>
                      <div className="flex items-center gap-2 mb-4">
                        <Zap className="h-5 w-5 text-cyan-400" />
                        <h3 className="text-sm font-black uppercase tracking-widest text-white">Autonomous Capabilities</h3>
                      </div>
                      <div className="space-y-3">
                        {solution.capabilities.map((cap, i) => (
                          <div key={i} className="flex items-start gap-4">
                            <div className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                            <p className="text-sm text-zinc-400 leading-relaxed">{cap}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Benefits */}
                    <section>
                      <div className="flex items-center gap-2 mb-4">
                        <Target className="h-5 w-5 text-purple-400" />
                        <h3 className="text-sm font-black uppercase tracking-widest text-white">Strategic Benefits</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {solution.benefits.map((benefit, i) => (
                          <div key={i} className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center gap-2">
                            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                            <span className="text-xs font-bold text-purple-300 uppercase tracking-wide">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
