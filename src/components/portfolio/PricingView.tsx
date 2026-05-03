"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Building2, 
  ShieldCheck, 
  Check, 
  HelpCircle,
  TrendingUp,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function PricingView() {
  const tiers = [
    {
      name: "The Pilot",
      price: "Bespoke",
      duration: "4 Weeks",
      description: "A production-grade Proof of Concept (POC) to prove ROI in a specific business vertical.",
      features: [
        "Infrastructure Audit",
        "Custom Knowledge Base Setup",
        "Single Agent Deployment",
        "ROI Verification Report",
        "100% Data Security Guarantee"
      ],
      highlight: false,
      icon: <Rocket className="text-blue-400" />
    },
    {
      name: "The Full Build",
      price: "ROI-Based",
      duration: "8-12 Weeks",
      description: "Full-scale autonomous architecture deployment across your entire enterprise ecosystem.",
      features: [
        "Multi-Agent Orchestration",
        "Deep ERP/CRM Integration",
        "Custom Reasoning Chains",
        "Staff Training & Handover",
        "Priority 24/7 Support"
      ],
      highlight: true,
      icon: <Building2 className="text-purple-400" />
    },
    {
      name: "Managed Autonomy",
      price: "Subscription",
      duration: "Ongoing",
      description: "Continuous optimization and management of your agentic workforce with strict SLAs.",
      features: [
        "Proactive Agent Monitoring",
        "Quarterly Optimization Sync",
        "SLA-Guaranteed Uptime",
        "New Model Upgrades",
        "Unlimited Scaling Support"
      ],
      highlight: false,
      icon: <ShieldCheck className="text-emerald-400" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-32" id="tour-pricing-header">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-6 bg-blue-500/10 text-blue-400 border-blue-500/20 px-4 py-1.5 uppercase tracking-widest text-[10px] font-black">
              Investment Tiers
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6 italic">
              VALUE-DRIVEN <span className="text-blue-500">PRICING</span>
            </h1>
            <p className="text-zinc-500 text-lg font-medium leading-relaxed">
              We don't bill by the hour. We invest in your outcome. Our pricing is directly tied to the operational inefficiencies we eliminate.
            </p>
          </motion.div>
        </div>

        {/* Pricing Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative p-8 rounded-[2.5rem] border ${
                tier.highlight ? 'border-blue-500/50 bg-blue-500/5 shadow-2xl shadow-blue-500/10' : 'border-white/5 bg-white/5'
              } flex flex-col`}
            >
              {tier.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-blue-500 rounded-full text-[10px] font-black uppercase tracking-widest text-white">
                  Most Recommended
                </div>
              )}

              <div className="mb-8 flex items-center justify-between">
                 <div className="p-3 bg-black/50 rounded-xl border border-white/10">
                   {React.cloneElement(tier.icon as React.ReactElement, { size: 24 })}
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Duration</p>
                    <p className="text-sm font-bold text-zinc-300">{tier.duration}</p>
                 </div>
              </div>

              <h3 className="text-2xl font-black mb-2 uppercase italic tracking-tight">{tier.name}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-black text-white">{tier.price}</span>
                <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Pricing</span>
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed mb-8 min-h-[60px]">
                {tier.description}
              </p>

              <div className="space-y-4 mb-10 flex-1">
                {tier.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 p-0.5 rounded-full bg-blue-500/20 text-blue-400">
                      <Check size={12} />
                    </div>
                    <span className="text-xs font-bold text-zinc-300">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full py-6 rounded-2xl font-black uppercase tracking-widest text-sm transition-all ${
                  tier.highlight 
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-xl shadow-blue-600/20' 
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                Inquire Now
              </Button>
            </motion.div>
          ))}
        </div>

        {/* The Nexus ROI Advantage */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-morphism rounded-[3rem] p-12 border border-white/5 relative overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-4">The Nexus Advantage</h3>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-6 italic">WHY WE DON'T BILL BY THE HOUR</h2>
              <p className="text-zinc-400 mb-8 leading-relaxed font-medium">
                Traditional agencies profit from your complexity. We profit from your efficiency. Our partnership is designed to scale your bottom line, not our headcount.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <TrendingUp size={24} className="text-emerald-400 mb-2" />
                  <h4 className="text-3xl font-black text-white italic">300%</h4>
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Average Year 1 ROI</p>
                </div>
                <div className="space-y-2">
                  <Clock size={24} className="text-blue-400 mb-2" />
                  <h4 className="text-3xl font-black text-white italic">&lt; 4Wk</h4>
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Rapid POC Deployment</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5 group hover:border-blue-500/30 transition-all cursor-help">
                <div className="flex items-center gap-4 mb-2">
                  <HelpCircle size={20} className="text-blue-400" />
                  <h4 className="font-bold text-sm uppercase tracking-widest">How is ROI calculated?</h4>
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors">
                  We measure labor hours recovered, error rate reduction, and increased customer throughput to determine the true dollar-value of our agents.
                </p>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5 group hover:border-blue-500/30 transition-all cursor-help">
                <div className="flex items-center gap-4 mb-2">
                  <HelpCircle size={20} className="text-blue-400" />
                  <h4 className="font-bold text-sm uppercase tracking-widest">Is there a setup fee?</h4>
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors">
                  The Pilot Phase covers all initial setup and infrastructure costs, ensuring you have a production-ready system before any full-scale commitment.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
