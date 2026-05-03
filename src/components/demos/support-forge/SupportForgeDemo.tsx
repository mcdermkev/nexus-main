"use client";

import React, { useMemo } from 'react';
import DemoLayout from '@/components/demos/DemoLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, LayoutDashboard, TrendingUp, Sparkles } from "lucide-react";
import { SupportForgeSidebar } from './layout/Sidebar';
import { SupportForgeChatWindow } from './chat/ChatWindow';
import { SupportForgeAgentPanel } from './layout/AgentPanel';
import { SupportForgeSummaryStats } from './layout/SummaryStats';
import { useAnalyticsStore } from '@/lib/demos/support-forge/stores';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

export default function SupportForgeDemo() {
  const { categories, volumeHistory } = useAnalyticsStore();

  const maxCount = useMemo(() => Math.max(...categories.map(c => c.count)), [categories]);

  return (
    <DemoLayout
      title="SupportForge"
      tagline="Autonomous Customer Support Agent"
      description="RAG-powered AI agent handling support tickets autonomously with real-time analytics."
    >
      <div className="flex h-full overflow-hidden bg-background">
        <SupportForgeSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Tabs defaultValue="agent" className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-center border-b bg-muted/20 px-6 py-2">
              <TabsList className="grid w-full max-w-[400px] grid-cols-2 bg-zinc-900 border border-zinc-800">
                <TabsTrigger value="agent" className="gap-2 data-[state=active]:bg-blue-600">
                  <MessageSquare className="h-4 w-4" />
                  Support Agent
                </TabsTrigger>
                <TabsTrigger value="dashboard" className="gap-2 data-[state=active]:bg-blue-600">
                  <LayoutDashboard className="h-4 w-4" />
                  Analytics Dashboard
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="agent" className="flex-1 m-0 flex overflow-hidden outline-none">
              <div className="flex flex-1 overflow-hidden">
                <SupportForgeChatWindow />
                <SupportForgeAgentPanel />
              </div>
            </TabsContent>

            <TabsContent value="dashboard" className="flex-1 m-0 overflow-auto outline-none bg-muted/5">
              <div className="container py-8 px-4 sm:px-8 mx-auto">
                <div className="mb-8 flex items-end justify-between">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                      System Performance
                      <motion.span
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-500 ring-1 ring-inset ring-emerald-500/20"
                      >
                        Live
                      </motion.span>
                    </h2>
                    <p className="text-zinc-500">
                      Real-time analytics for the SupportForge autonomous agent.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase tracking-widest bg-zinc-900/50 px-3 py-1.5 rounded-lg border border-zinc-800">
                    <TrendingUp className="h-3 w-3 text-emerald-500" />
                    +12.4% vs last week
                  </div>
                </div>

                <SupportForgeSummaryStats />
                
                <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                  {/* Volume Over Time Chart */}
                  <div className="col-span-4 rounded-xl border border-zinc-800 bg-zinc-950 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-semibold text-white flex items-center gap-2">
                        Volume Over Time
                        <Sparkles className="h-3 w-3 text-blue-500" />
                      </h3>
                      <div className="flex gap-4 text-[10px] text-zinc-500 font-mono">
                        <span className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                          Resolved
                        </span>
                      </div>
                    </div>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={volumeHistory}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                          <XAxis 
                            dataKey="time" 
                            stroke="#4b5563" 
                            fontSize={10} 
                            tickLine={false} 
                            axisLine={false} 
                            dy={10}
                          />
                          <YAxis 
                            stroke="#4b5563" 
                            fontSize={10} 
                            tickLine={false} 
                            axisLine={false} 
                          />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px', fontSize: '12px' }}
                            itemStyle={{ color: '#3b82f6' }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="value" 
                            stroke="#3b82f6" 
                            strokeWidth={3}
                            fillOpacity={1} 
                            fill="url(#colorValue)" 
                            animationDuration={1500}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Categories Bar Chart */}
                  <div className="col-span-3 rounded-xl border border-zinc-800 bg-zinc-950 p-6 shadow-sm">
                    <h3 className="font-semibold mb-6 text-white">Top Query Categories</h3>
                    <div className="space-y-6">
                      <AnimatePresence mode="popLayout">
                        {categories.map((cat) => (
                          <motion.div 
                            layout
                            key={cat.name} 
                            className="space-y-2"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-zinc-300">{cat.name}</span>
                              <motion.span 
                                key={cat.count}
                                initial={{ opacity: 0, scale: 1.2 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-zinc-500 font-mono"
                              >
                                {cat.count}
                              </motion.span>
                            </div>
                            <div className="h-2.5 w-full rounded-full bg-zinc-900 overflow-hidden border border-zinc-800/50">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${(cat.count / maxCount) * 100}%` }}
                                transition={{ type: "spring", stiffness: 50, damping: 15 }}
                                className={`h-full ${cat.color} shadow-[0_0_12px_rgba(59,130,246,0.3)] rounded-full`}
                              />
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                    
                    <div className="mt-8 p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                      <p className="text-[10px] text-zinc-500 leading-relaxed italic">
                        <Sparkles className="h-3 w-3 inline mr-1 text-blue-400" />
                        AI Insight: "Returns & Refunds" volume has increased by 5% following the SkyGazer product launch. Agent capacity remains optimal at 98%.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <footer className="border-t border-zinc-800 bg-zinc-950 px-6 py-2 text-center text-[10px] text-zinc-500">
            Demo only — Built as Proof of Concept for AI Consulting — SupportForge v1.0
          </footer>
        </div>
      </div>
    </DemoLayout>
  );
}
