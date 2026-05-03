"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, 
  Cpu, 
  Activity, 
  ShieldCheck, 
  Zap, 
  GitBranch, 
  Layers,
  ArrowRight,
  Workflow,
  CheckCircle2
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function MethodologyView() {
  const pillars = [
    {
      id: "rag",
      title: "Contextual Grounding",
      subtitle: "The RAG Layer",
      icon: <Database className="text-blue-400" />,
      description: "Our agents don't hallucinate. They are grounded in your specific corporate knowledge base using high-dimensional vector embeddings and Retrieval-Augmented Generation.",
      stats: ["Vector DB Integration", "99% Fact Accuracy", "Dynamic KB Sync"],
      color: "from-blue-600/20 to-cyan-500/5"
    },
    {
      id: "reasoning",
      title: "Agentic Reasoning",
      subtitle: "The Logic Layer",
      icon: <Cpu className="text-purple-400" />,
      description: "Powered by Gemini 1.5 Pro, our agents follow multi-step 'Think-Act-Observe' loops to handle complex business logic that standard LLMs cannot process.",
      stats: ["Chain-of-Thought", "Autonomous Decisioning", "Self-Correction"],
      color: "from-purple-600/20 to-indigo-500/5"
    },
    {
      id: "execution",
      title: "Omnichannel Execution",
      subtitle: "The Action Layer",
      icon: <Zap className="text-emerald-400" />,
      description: "Agents aren't just for chat. They interact with your ERP, CRM, and internal tools through secure, authenticated API orchestration.",
      stats: ["REST/gRPC Support", "Secure Auth Handlers", "Real-time Sync"],
      color: "from-emerald-600/20 to-teal-500/5"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-32 overflow-hidden relative">
      {/* Background Schematics */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <div className="absolute top-20 left-10 w-[800px] h-[800px] border border-white rounded-full flex items-center justify-center">
          <div className="w-[600px] h-[600px] border border-white rounded-full flex items-center justify-center">
             <div className="w-[400px] h-[400px] border border-white rounded-full" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10" id="tour-methodology-header">
        {/* Hero Section */}
        <div className="mb-24 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-6 bg-blue-500/10 text-blue-400 border-blue-500/20 px-4 py-1.5 uppercase tracking-widest text-[10px] font-black">
              The Nexus Framework
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6 italic">
              ENGINEERED <span className="text-blue-500">AUTONOMY</span>
            </h1>
            <p className="text-zinc-500 text-lg font-medium leading-relaxed">
              Moving beyond simple chatbots. We deploy bespoke agentic architectures that perceive, reason, and act within your enterprise ecosystem.
            </p>
          </motion.div>
        </div>

        {/* Pillars Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative p-10 rounded-[2.5rem] bg-gradient-to-br ${pillar.color} border border-white/5 hover:border-white/20 transition-all group overflow-hidden`}
            >
              <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                {pillar.icon}
              </div>
              
              <div className="mb-8 p-4 bg-black/50 rounded-2xl w-fit border border-white/10 shadow-2xl">
                {React.cloneElement(pillar.icon as React.ReactElement, { size: 32 })}
              </div>

              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">{pillar.subtitle}</h3>
              <h2 className="text-2xl font-black mb-4">{pillar.title}</h2>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                {pillar.description}
              </p>

              <div className="space-y-3 pt-6 border-t border-white/5">
                {pillar.stats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={14} className="text-blue-500" />
                    <span className="text-xs font-bold text-zinc-300">{stat}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Flow Visualization */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-morphism rounded-[3rem] p-12 border border-white/5 relative overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-4">Enterprise Integration</h3>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-6 italic">HOW WE SYNC WITH YOUR STACK</h2>
              <p className="text-zinc-400 mb-8 leading-relaxed font-medium">
                Our methodology prioritizes non-destructive integration. We don't replace your systems; we give them an autonomous brain.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">Security-First SOC2</h4>
                    <p className="text-zinc-500 text-xs">All data stays within your virtual private cloud. No training on corporate data.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                    <Workflow size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">Human-in-the-Loop</h4>
                    <p className="text-zinc-500 text-xs">Custom escalation triggers ensure critical decisions always get a human sign-off.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* Visual "Blueprint" Graphic */}
              <div className="aspect-square bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-full blur-[100px] absolute inset-0" />
              <div className="relative glass-morphism p-8 rounded-[2rem] border border-white/10 shadow-2xl">
                <div className="space-y-6">
                   <div className="p-4 bg-white/5 rounded-xl border-l-4 border-blue-500">
                     <p className="text-[10px] font-black text-blue-500 uppercase mb-2">Input Layer</p>
                     <p className="text-xs font-mono text-zinc-400">[Request] → Context Mapping → Vector Retrieval</p>
                   </div>
                   <div className="flex justify-center py-2">
                     <Activity size={24} className="text-zinc-700 animate-pulse" />
                   </div>
                   <div className="p-4 bg-white/5 rounded-xl border-l-4 border-purple-500">
                     <p className="text-[10px] font-black text-purple-500 uppercase mb-2">Reasoning Engine</p>
                     <p className="text-xs font-mono text-zinc-400">LLM Processing → Intent Logic → Action Branching</p>
                   </div>
                   <div className="flex justify-center py-2">
                     <Activity size={24} className="text-zinc-700 animate-pulse" />
                   </div>
                   <div className="p-4 bg-white/5 rounded-xl border-l-4 border-emerald-500">
                     <p className="text-[10px] font-black text-emerald-500 uppercase mb-2">Execution API</p>
                     <p className="text-xs font-mono text-zinc-400">Tool Use → Payload Delivery → System Sync</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Global Network Stat */}
        <div className="mt-24 text-center">
          <p className="text-zinc-700 text-[10px] font-black uppercase tracking-[0.5em] mb-4">Nexus Core Protocol v4.2</p>
          <div className="flex items-center justify-center gap-8 opacity-20">
             <div className="flex items-center gap-2">
               <GitBranch size={16} />
               <span className="text-xs font-bold uppercase">Distributed</span>
             </div>
             <div className="flex items-center gap-2">
               <Layers size={16} />
               <span className="text-xs font-bold uppercase">Layered</span>
             </div>
             <div className="flex items-center gap-2">
               <Activity size={16} />
               <span className="text-xs font-bold uppercase">Optimized</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
