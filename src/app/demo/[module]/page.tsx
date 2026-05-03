'use client';

import React, { use } from 'react';
import { useRouter } from 'next/navigation';
import SupportForgeDemo from "@/components/demos/support-forge/SupportForgeDemo";
import InsightFlowDemo from "@/components/demos/insight-flow/InsightFlowDemo";
import ProcessPilotDemo from "@/components/demos/process-pilot/ProcessPilotDemo";
import TalentFlowDemo from "@/components/demos/talent-flow/TalentFlowDemo";
import PersonaForgeDemo from "@/components/demos/persona-forge/PersonaForgeDemo";
import VibeGuardDemo from "@/components/demos/vibe-guard/VibeGuardDemo";
import { motion } from 'framer-motion';
import { Terminal, ArrowLeft, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function DemoSandbox({ params }: { params: Promise<{ module: string }> }) {
  const router = useRouter();
  // Unwrap params
  const { module: moduleId } = use(params);

  // Capitalize the module name for display
  const moduleName = moduleId.charAt(0).toUpperCase() + moduleId.slice(1).replace('-', ' ');
  const normalizedModule = moduleId.toLowerCase();

  if (normalizedModule === 'support-forge' || normalizedModule === 'supportforge') {
    return <SupportForgeDemo />;
  }
  
  if (normalizedModule === 'insight-flow' || normalizedModule === 'insightflow') {
    return <InsightFlowDemo />;
  }

  if (normalizedModule === 'process-pilot' || normalizedModule === 'processpilot') {
    return <ProcessPilotDemo />;
  }

  if (normalizedModule === 'talent-flow' || normalizedModule === 'talentflow') {
    return <TalentFlowDemo />;
  }

  if (normalizedModule === 'persona-forge' || normalizedModule === 'personaforge') {
    return <PersonaForgeDemo />;
  }

  if (normalizedModule === 'vibe-guard' || normalizedModule === 'vibeguard') {
    return <VibeGuardDemo />;
  }

  if (normalizedModule === 'nexus-crm' || normalizedModule === 'nexuscrm') {
    if (typeof window !== 'undefined') {
      window.location.href = '/sales';
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden relative font-sans">
      {/* Dark Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between p-6 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <Link 
          href="/"
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all">
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          </div>
          <span className="font-bold text-xs uppercase tracking-widest">Return to Hub</span>
        </Link>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Live Testing Environment</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl"
        >
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                {moduleName}
              </span>
              <br /> Sandbox
            </h1>
            <p className="text-zinc-500 font-medium">
              Secure demonstration environment initialized. Awaiting user input.
            </p>
          </div>

          {/* Glowing Terminal Window */}
          <div className="relative rounded-[2rem] border border-white/10 bg-black/60 shadow-[0_0_100px_rgba(59,130,246,0.1)] backdrop-blur-xl overflow-hidden">
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-2 text-zinc-500">
                <Terminal size={14} />
                <span className="text-xs font-bold uppercase tracking-widest">tty1 • nexus_os</span>
              </div>
              <div className="w-16" /> {/* Spacer for centering */}
            </div>

            {/* Terminal Body */}
            <div className="p-8 min-h-[400px] flex flex-col items-center justify-center font-mono">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                  <Sparkles className="text-blue-400 animate-pulse" size={24} />
                </div>
                
                <h3 className="text-xl text-zinc-300 font-bold tracking-tight">
                  {moduleName} Initialization Sequence
                </h3>
                
                <div className="flex flex-col gap-3 text-sm text-zinc-500 text-left max-w-md mx-auto bg-black/40 p-6 rounded-xl border border-white/5">
                  <div className="flex items-center justify-between">
                    <span>&gt; Connecting to neural core...</span>
                    <span className="text-emerald-400">OK</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>&gt; Loading knowledge base...</span>
                    <span className="text-emerald-400">OK</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>&gt; Bypassing security protocols...</span>
                    <span className="text-amber-400">SKIPPED</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-1">
                    <span className="flex items-center gap-2 text-blue-400">
                      <Loader2 size={12} className="animate-spin" />
                      Awaiting live integration payload...
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-center gap-2 text-xs text-zinc-600 uppercase tracking-widest font-bold">
                  <AlertCircle size={12} />
                  Demo interface is currently in standby mode
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
