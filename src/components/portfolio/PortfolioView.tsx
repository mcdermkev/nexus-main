"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  Rocket, 
  ShieldCheck, 
  LineChart, 
  Users, 
  Workflow, 
  MessageSquare,
  Globe,
  Cpu
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SupportForgeDemo from "@/components/demos/support-forge/SupportForgeDemo";
import InsightFlowDemo from "@/components/demos/insight-flow/InsightFlowDemo";
import ProcessPilotDemo from "@/components/demos/process-pilot/ProcessPilotDemo";
import TalentFlowDemo from "@/components/demos/talent-flow/TalentFlowDemo";
import PersonaForgeDemo from "@/components/demos/persona-forge/PersonaForgeDemo";
import VibeGuardDemo from "@/components/demos/vibe-guard/VibeGuardDemo";
import FeatureGuide from "./FeatureGuide";
import type { PersonalizationData } from '@/lib/personalization';
import { useRouter } from 'next/navigation';

export default function PortfolioView({ personalization }: { personalization: PersonalizationData | null }) {
  const router = useRouter();
  const { 
    setViewMode, 
    setActiveDemo, 
    activeDemo, 
    isTourActive, 
    setIsTourMinimized,
    isGuideOpen,
    setIsGuideOpen,
    selectedSolutionId,
    setSelectedSolutionId,
    viewMode
  } = useStore();
  
  const solutions = [
    {
      id: "support-forge",
      title: "SupportForge",
      tagline: "The 24/7 Receptionist",
      description: personalization ? personalization.supportForgeDesc : "Instantly answer customer questions, book appointments, and handle routine complaints without tying up your staff on the phone.",
      roi: personalization ? "350+ hours saved monthly" : "65% reduction in support costs",
      icon: <MessageSquare className="h-6 w-6" />,
      color: "from-blue-600 to-cyan-500",
      features: ["Instant Response", "Automated Booking", "Sentiment-Aware Escalation"],
      capabilities: ["Auto-resolves 80% of tickets", "Answers context from your docs", "Seamlessly hands off to humans"],
      benefits: ["24/7 Global Support", "Focus staff on high-value tasks", "Data-Driven Insights"]
    },
    {
      id: "insight-flow",
      title: "InsightFlow",
      tagline: "The Business Analyst",
      description: personalization ? `Personalized insights for ${personalization.company}'s growth.` : "No more messy spreadsheets. Just type plain-English questions about your sales or inventory and get instant, accurate reports.",
      roi: personalization ? "120+ lead hours saved" : "22% increase in sales accuracy",
      icon: <LineChart className="h-6 w-6" />,
      color: "from-purple-600 to-indigo-500",
      features: ["Plain-English Queries", "Automated Forecasting", "Visual Trend Reports"],
      capabilities: ["Uncovers hidden sales patterns", "Forecasts revenue with 95% accuracy", "Generates owner-ready summaries"],
      benefits: ["Faster Decision Making", "Identifying Growth Leaks", "Simplified Data Access"]
    },
    {
      id: "process-pilot",
      title: "ProcessPilot",
      tagline: "The Paperwork Killer",
      description: personalization ? personalization.processPilotDesc : "Automatically read, organize, and enter data from messy invoices, receipts, and PDF forms into your system in seconds.",
      roi: personalization ? `${personalization.roiHoursSaved} hours saved monthly` : "400+ hours saved monthly",
      icon: <Workflow className="h-6 w-6" />,
      color: "from-emerald-600 to-teal-500",
      features: ["Invoice Parsing", "Automated Entry", "Software Integration"],
      capabilities: ["Processes invoices in seconds", "Syncs data to QuickBooks/ERP", "Self-corrects on data anomalies"],
      benefits: ["Zero Manual Data Entry", "Scale without Headcount", "100% Audit Compliance"]
    },
    {
      id: "talent-flow",
      title: "TalentFlow",
      tagline: "The Hiring Manager",
      description: personalization ? `Streamlining ${personalization.company}'s hiring pipelines.` : "Stop reading bad resumes. Our AI qualifies candidates and schedules interviews automatically, so you only talk to the best fits.",
      roi: personalization ? "80+ hours saved per role" : "3.5x faster time-to-hire",
      icon: <Users className="h-6 w-6" />,
      color: "from-orange-600 to-amber-500",
      features: ["Automated Screening", "Interview Scheduling", "Candidate Ranking"],
      capabilities: ["Screens 1000+ resumes hourly", "Conducts first-pass AI interviews", "Identifies top 1% cultural fits"],
      benefits: ["Hire better people", "Lower Cost-per-Hire", "Bias-Free Screening"]
    },
    {
      id: "persona-forge",
      title: "PersonaForge",
      tagline: "The Lead Generator",
      description: personalization ? `Hyper-personalized content for ${personalization.company} customers.` : "Instantly find the exact customers who need your services and automatically write personalized emails that actually get opened.",
      roi: personalization ? "50+ content hours saved" : "45% higher campaign CTR",
      icon: <Sparkles className="h-6 w-6" />,
      color: "from-pink-600 to-rose-500",
      features: ["Customer Research", "Personalized Emails", "Smart Prospecting"],
      capabilities: ["Generates 1:1 email campaigns", "Finds high-intent leads", "Builds deep behavioral clusters"],
      benefits: ["Sky-High Engagement", "Brand Consistency", "Instant Asset Production"]
    },
    {
      id: "nexus-crm",
      title: "Nexus OS CRM",
      tagline: "The Ultimate Sales Assistant",
      description: "A complete system that tracks your deals and automatically follows up with leads so nothing falls through the cracks.",
      roi: "3.2x faster deal closure",
      icon: <Globe className="h-6 w-6" />,
      color: "from-blue-700 to-indigo-900",
      features: ["Lead Tracking", "Auto Follow-ups", "Direct Command Strip"],
      capabilities: ["Synthesizes intent from 20+ sources", "Automates 90% of follow-up tasks", "Executes deep-dive profile transitions"],
      benefits: ["Total Visibility", "Higher Conversion Rates", "Seamless Agent Enablement"]
    },
  ];

  const isDemoMode = viewMode === 'demo';

  if (isDemoMode && activeDemo === "support-forge") {
    return <SupportForgeDemo />;
  }

  if (isDemoMode && activeDemo === "insight-flow") {
    return <InsightFlowDemo />;
  }
  if (isDemoMode && activeDemo === "process-pilot") {
    return <ProcessPilotDemo />;
  }
  if (isDemoMode && activeDemo === "talent-flow") {
    return <TalentFlowDemo />;
  }
  if (isDemoMode && activeDemo === "persona-forge") {
    return <PersonaForgeDemo />;
  }
  if (isDemoMode && activeDemo === "nexus-crm") {
    // Redirect to sales portal demo feel
    window.location.href = "/sales";
    return null;
  }

  if (isDemoMode && activeDemo) {
    return (
      <div className="flex h-screen items-center justify-center bg-black text-white">
        <div className="text-center space-y-6 max-w-md p-8 border border-zinc-800 rounded-2xl bg-zinc-900/50">
          <h2 className="text-2xl font-bold">Integration in Progress</h2>
          <p className="text-zinc-400">
            We're currently porting <strong>{activeDemo}</strong> into the main Nexus platform. 
            Check back in a few minutes!
          </p>
          <Button 
            variant="outline" 
            onClick={() => setActiveDemo(null)}
            className="border-zinc-700 hover:bg-zinc-800"
          >
            Back to Portfolio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500/30">

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-blue-600/10 to-transparent blur-[120px] pointer-events-none" />
        
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="mb-4 border-blue-500/20 bg-blue-500/5 text-blue-400 px-4 py-1">
              Nexus Solutions Portfolio
            </Badge>
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
              {personalization ? (
                <>
                  {personalization.company} <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Nexus Edge</span>
                </>
              ) : (
                <>
                  Enterprise AI <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Showcase</span>
                </>
              )}
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-400 leading-relaxed">
              {personalization 
                ? `Explore our tailored autonomous architectures designed specifically for ${personalization.company}'s unique operations.` 
                : "Explore our suite of production-ready AI agents and business intelligence tools designed to transform enterprise operations."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item, index) => (
            <motion.div
              key={item.id}
              id={`tour-${item.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative"
              onClick={() => {
                setSelectedSolutionId(item.id);
                setIsGuideOpen(true);
                if (item.id === "custom-workshop") {
                  const cta = document.getElementById('workshop-cta');
                  cta?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-b from-zinc-700 to-zinc-900 opacity-20 group-hover:opacity-100 group-hover:from-blue-600 group-hover:to-cyan-500 transition-all duration-500 blur-[1px]" />
              <div className="relative h-full rounded-2xl border border-white/10 bg-zinc-900/80 p-8 backdrop-blur-sm cursor-pointer flex flex-col">
                <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} shadow-lg shadow-black/20 text-white`}>
                  {item.icon}
                </div>
                
                <h3 className="mb-2 text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{item.title}</h3>
                <p className="mb-4 text-sm font-medium text-blue-500/80 uppercase tracking-wider">{item.tagline}</p>
                <p className="mb-6 text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-auto border-t border-white/5 pt-6 flex items-center justify-between">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 transition-colors">
                    <Cpu className="h-3.5 w-3.5 text-blue-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-300">View Guide</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Projected ROI</p>
                    <p className="text-xs font-black text-emerald-400">{item.roi}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <FeatureGuide 
          isOpen={isGuideOpen}
          onClose={() => setIsGuideOpen(false)}
          solution={solutions.find(s => s.id === selectedSolutionId) || null}
          onExplore={() => {
            const currentSolution = solutions.find(s => s.id === selectedSolutionId);
            if (currentSolution) {
              if (isTourActive) setIsTourMinimized(true);
              setIsGuideOpen(false);
              router.push(`/demo/${currentSolution.id}`);
            }
          }}
        />
      </section>

      {/* Workshop CTA */}
      <section id="workshop-cta" className="mx-auto max-w-7xl px-6 pb-32">
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 p-12 overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white/10 blur-[100px] rounded-full" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 italic">Ready to build your custom AI?</h2>
              <p className="text-blue-100 text-lg opacity-90">
                {personalization 
                  ? `Partner with our engineers to build bespoke AI agents that solve ${personalization.company}'s specific operational bottlenecks.` 
                  : "Partner with our engineers to build bespoke AI agents that solve your specific operational bottlenecks."}
              </p>
            </div>
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-zinc-100 font-bold text-lg px-8 py-6 rounded-2xl shadow-xl shadow-blue-900/20 whitespace-nowrap"
            >
              Book a Strategy Call
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
