"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/lib/store';
import PortfolioView from '@/components/portfolio/PortfolioView';
import AnalysisView from '@/components/portfolio/AnalysisView';
import MethodologyView from '@/components/portfolio/MethodologyView';
import PricingView from '@/components/portfolio/PricingView';
import LeadCaptureModal from '@/components/home/LeadCaptureModal';
import AboutSection from '@/components/home/AboutSection';
import { Cpu, Globe, ArrowRight, Users, Sparkles, MessageSquare } from 'lucide-react';
import type { PersonalizationData } from '@/lib/personalization';

interface HomeClientProps {
  personalization: PersonalizationData | null;
}

export default function HomeClient({ personalization }: HomeClientProps) {
  const { 
    viewMode, 
    isTransitioning, 
    setIsTransitioning, 
    setViewMode,
    isUnlocked,
    activeDemo
  } = useStore();

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-blue-500/30">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
      </div>

      {/* Header */}
      <AnimatePresence>
        {activeDemo === null && (
          <motion.header 
            key="main-header"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${personalization ? 'px-0 py-0' : 'px-6 py-6'}`}
          >
            <nav className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 relative ${
              personalization 
                ? 'glass-morphism px-8 py-4 rounded-none border-x-0 border-t-0 border-b border-white/10 w-full' 
                : 'glass-morphism px-6 py-3 rounded-2xl'
            }`}>
              {/* Agent Portal Link */}
              <motion.a
                href="/sales"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.05, borderColor: "rgba(59, 130, 246, 0.5)" }}
                className="absolute left-[-200px] top-1/2 -translate-y-1/2 hidden xl:flex items-center gap-3 px-4 py-2 rounded-xl bg-zinc-900/80 border border-white/10 hover:bg-blue-500/5 transition-all group backdrop-blur-xl shadow-2xl shadow-black/50"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-all duration-300 ring-1 ring-blue-500/20 group-hover:ring-blue-500/40">
                  <Users size={16} className="text-blue-400 group-hover:text-blue-300 transition-colors" />
                </div>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[11px] font-black uppercase tracking-[0.1em] text-zinc-300 group-hover:text-white transition-colors">Agent Portal</span>
                  <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-tight group-hover:text-blue-400/80 transition-colors">CRM & Quoting</span>
                </div>
              </motion.a>

              <div 
                className="flex items-center gap-3 group cursor-pointer"
                onClick={() => {
                  if (activeDemo) useStore.getState().setActiveDemo(null);
                  setIsTransitioning(true);
                  setTimeout(() => setViewMode('portfolio'), 500);
                }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-blue-500/20">
                  <Cpu size={22} className="text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight">NEXUS <span className="text-blue-500 font-black">AI</span></span>
              </div>
              
              <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
                <button 
                  onClick={() => {
                    setIsTransitioning(true);
                    setTimeout(() => setViewMode('methodology'), 500);
                  }}
                  className={`hover:text-white transition-colors ${viewMode === 'methodology' ? 'text-white border-b border-blue-500' : ''}`}
                >
                  Methodology
                </button>
                <button 
                  onClick={() => {
                    setIsTransitioning(true);
                    setTimeout(() => setViewMode('portfolio'), 500);
                  }}
                  className={`hover:text-white transition-colors ${viewMode === 'portfolio' ? 'text-white border-b border-blue-500' : ''}`}
                >
                  Solutions
                </button>
                <button 
                  onClick={() => {
                    setIsTransitioning(true);
                    setTimeout(() => setViewMode('analysis'), 500);
                  }}
                  className={`hover:text-white transition-colors ${viewMode === 'analysis' ? 'text-white border-b border-blue-500' : ''}`}
                >
                  {personalization ? 'Analysis' : 'Case Studies'}
                </button>
                <button 
                  onClick={() => {
                    setIsTransitioning(true);
                    setTimeout(() => setViewMode('pricing'), 500);
                  }}
                  className={`hover:text-white transition-colors ${viewMode === 'pricing' ? 'text-white border-b border-blue-500' : ''}`}
                >
                  Pricing
                </button>
              </div>

              <div className="flex items-center gap-4">
                <button 
                  className="px-5 py-2.5 bg-white text-black rounded-xl text-sm font-bold hover:bg-zinc-200 transition-all shadow-lg shadow-white/5"
                  onClick={() => setIsModalOpen(true)}
                >
                  Get Free Audit
                </button>
              </div>
            </nav>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`relative z-10 h-screen transition-all duration-700 ${
        activeDemo ? 'overflow-y-auto pt-0' : 'overflow-y-auto'
      } ${
        activeDemo === null ? (personalization ? 'pt-24' : 'pt-32') : 'pt-0'
      }`}>
        
        {/* Simplified Hero Section */}
        {viewMode === 'portfolio' && !activeDemo && (
          <section className="relative px-6 pt-20 pb-32 overflow-hidden">
            <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 text-blue-400 mb-6"
              >
                <Sparkles size={20} />
                <span className="text-xs font-black uppercase tracking-[0.4em]">Next-Gen Autonomous Enterprise</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-[0.9]"
              >
                {personalization ? (
                  <>
                    The Future of <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 block mt-2">
                      {personalization.company}
                    </span>
                  </>
                ) : (
                  <>STOP PAYING <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mt-2 block">FOR BUSYWORK</span></>
                )}
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-zinc-500 max-w-3xl mx-auto text-xl md:text-2xl mb-12 font-medium leading-relaxed"
              >
                {personalization 
                  ? personalization.heroSubheadline 
                  : "We build custom AI assistants that handle your data entry, customer support, and scheduling so you can focus on growing your actual business."}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col md:flex-row items-center justify-center gap-4"
              >
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="group relative px-10 py-5 bg-white text-black rounded-2xl text-lg font-black hover:bg-zinc-200 transition-all shadow-2xl shadow-blue-500/20 flex items-center gap-3 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Calculate Wasted Payroll (Free Audit)
                  <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => {
                    const el = document.getElementById('portfolio-grid');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-10 py-5 bg-zinc-900/50 text-white border border-white/10 rounded-2xl text-lg font-black hover:bg-zinc-900 transition-all flex items-center gap-3 backdrop-blur-xl"
                >
                  Explore Architectures
                </button>
              </motion.div>
            </div>

            {/* Aesthetic Decor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
              <div className="absolute top-0 left-1/4 w-px h-64 bg-gradient-to-b from-transparent via-blue-500/20 to-transparent" />
              <div className="absolute bottom-0 right-1/4 w-px h-64 bg-gradient-to-b from-transparent via-purple-500/20 to-transparent" />
            </div>
          </section>
        )}

        <AnimatePresence mode="wait">
          {viewMode === 'portfolio' ? (
            <motion.div
              key="portfolio-mode"
              initial={{ opacity: 0, y: 50, filter: 'blur(20px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -50, filter: 'blur(20px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              id="portfolio-grid"
            >
              <PortfolioView personalization={personalization} />
              <AboutSection />
            </motion.div>
          ) : viewMode === 'analysis' ? (
            <motion.div
              key="analysis-mode"
              initial={{ opacity: 0, y: 50, filter: 'blur(20px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -50, filter: 'blur(20px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <AnalysisView personalization={personalization} />
            </motion.div>
          ) : viewMode === 'methodology' ? (
            <motion.div
              key="methodology-mode"
              initial={{ opacity: 0, y: 50, filter: 'blur(20px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -50, filter: 'blur(20px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <MethodologyView />
            </motion.div>
          ) : viewMode === 'pricing' ? (
            <motion.div
              key="pricing-mode"
              initial={{ opacity: 0, y: 50, filter: 'blur(20px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -50, filter: 'blur(20px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <PricingView />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <LeadCaptureModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      {/* Footer */}
      <AnimatePresence>
        {!activeDemo && (
          <motion.footer 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-40 px-6 py-8 pointer-events-none"
          >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-6 pointer-events-auto text-zinc-500">
                 <MessageSquare size={20} className="hover:text-blue-400 cursor-pointer transition-colors" />
                 <Globe size={20} className="hover:text-blue-400 cursor-pointer transition-colors" />
              </div>
              <p className="text-zinc-600 text-[10px] tracking-widest uppercase">
                © 2026 NEXUS AI SOLUTIONS • {personalization ? `SPECIFICALLY OPTIMIZED FOR ${personalization.company.toUpperCase()}` : 'ALL SYSTEMS OPERATIONAL'}
              </p>
            </div>
          </motion.footer>
        )}
      </AnimatePresence>
    </main>
  );
}
