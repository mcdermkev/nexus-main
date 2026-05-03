"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Target, 
  Zap, 
  Shield, 
  TrendingUp, 
  Clock, 
  CheckCircle2,
  AlertCircle,
  FileSearch,
  ArrowRight
} from 'lucide-react';
import type { PersonalizationData } from '@/lib/personalization';
import { Badge } from '@/components/ui/badge';

interface AnalysisViewProps {
  personalization: PersonalizationData | null;
}

export default function AnalysisView({ personalization }: AnalysisViewProps) {
  const company = personalization?.company || "Nexus Client";
  const industry = personalization?.industry || "Enterprise Operations";
  const bottlenecks = personalization?.bottlenecks || [
    "Manual back-office processing",
    "High customer support latency",
    "Inefficient resource allocation"
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-32" id="tour-analysis-header">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20 px-3 py-1">
                Strategic Analysis Report v4.2
              </Badge>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
                THE CASE FOR <span className="text-blue-500">{company.toUpperCase()}</span>
              </h1>
              <p className="mt-4 text-zinc-500 text-lg max-w-2xl font-medium">
                A comprehensive breakdown of autonomous opportunities within {company}'s current infrastructure and projected ROI through Nexus implementation.
              </p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-2">Analysis Index</span>
              <span className="text-2xl font-mono text-zinc-400">#NX-882-01</span>
            </div>
          </motion.div>
        </div>

        {/* Industry Intelligence Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Vertical 1: Market Context */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-morphism p-8 rounded-[2rem] border border-white/5 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Target size={120} />
            </div>
            <h3 className="text-sm font-black uppercase tracking-widest text-blue-400 mb-6 flex items-center gap-2">
              <FileSearch size={16} />
              Industry Landscape
            </h3>
            <div className="space-y-6 relative z-10">
              <div>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Sector Focus</p>
                <p className="text-xl font-bold">{industry}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Current State</p>
                <p className="text-zinc-400 leading-relaxed italic">
                  High reliance on manual legacy systems with significant operational drag across regional hubs.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Vertical 2: Bottleneck Decomposition */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 glass-morphism p-8 rounded-[2rem] border border-white/5"
          >
            <h3 className="text-sm font-black uppercase tracking-widest text-red-400 mb-8 flex items-center gap-2">
              <AlertCircle size={16} />
              Bottleneck Decomposition
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {bottlenecks.map((bottleneck, i) => (
                <div key={i} className="space-y-3 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-red-500/30 transition-all group">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 group-hover:scale-110 transition-transform">
                    <Zap size={14} />
                  </div>
                  <p className="text-sm font-bold text-zinc-300">{bottleneck}</p>
                  <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-tighter leading-none">High Operational Drag</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ROI Projection Engine */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-blue-600 rounded-[2.5rem] p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20">
              <TrendingUp size={200} />
            </div>
            <div className="relative z-10">
              <h3 className="text-sm font-black uppercase tracking-widest text-blue-100 mb-8">Annual ROI Projection</h3>
              <div className="space-y-8">
                <div>
                  <h4 className="text-6xl font-black tracking-tighter text-white">
                    {personalization?.roiHoursSaved || "400"}+ <span className="text-2xl">Hours/Mo</span>
                  </h4>
                  <p className="text-blue-100/70 font-medium mt-2">Estimated labor recovery through autonomous orchestration.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
                    <p className="text-[10px] font-black uppercase text-blue-100">Deployment</p>
                    <p className="text-xl font-bold">{personalization?.deploymentTime || "4 Weeks"}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
                    <p className="text-[10px] font-black uppercase text-blue-100">Accuracy Rate</p>
                    <p className="text-xl font-bold">99.99%</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="glass-morphism rounded-[2.5rem] p-10 border border-white/5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest text-emerald-400 mb-8 flex items-center gap-2">
                <Shield size={16} />
                Strategic Roadmap
              </h3>
              <div className="space-y-4">
                {[
                  { phase: "Week 1", task: "Infrastructure Audit & Data Mapping", status: "Ready" },
                  { phase: "Week 2", task: "Bespoke Agent Training & RAG Setup", status: "Planned" },
                  { phase: "Week 3", task: "Shadow Integration & UAT", status: "Planned" },
                  { phase: "Week 4", task: "Full Autonomous Handover", status: "Planned" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-black text-zinc-500 w-12">{item.phase}</span>
                      <span className="text-sm font-bold text-zinc-300">{item.task}</span>
                    </div>
                    <Badge variant="outline" className="text-[9px] border-emerald-500/20 text-emerald-500 uppercase">{item.status}</Badge>
                  </div>
                ))}
              </div>
            </div>
            <button className="mt-8 group flex items-center justify-center gap-2 w-full py-4 bg-white text-black rounded-2xl font-black uppercase text-sm tracking-widest hover:bg-blue-500 hover:text-white transition-all shadow-2xl shadow-white/5">
              Request Full Documentation
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Global Implementation Analytics */}
        <div className="grid md:grid-cols-4 gap-4">
           {[
             { label: "Uptime SLA", val: "99.999%", icon: BarChart3 },
             { label: "Sync Latency", val: "< 10ms", icon: Clock },
             { label: "Security", val: "SOC2 Type II", icon: Shield },
             { label: "Integration", val: "REST / gRPC", icon: Zap },
           ].map((stat, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.6 + (i * 0.1) }}
               className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 flex flex-col items-center text-center"
             >
               <stat.icon size={20} className="text-zinc-500 mb-4" />
               <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1">{stat.label}</p>
               <p className="text-lg font-bold">{stat.val}</p>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
}
