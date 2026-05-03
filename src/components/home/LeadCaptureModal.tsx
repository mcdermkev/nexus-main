"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, User, Mail, MessageSquare, ArrowRight, CheckCircle2, Radar, Activity, Cpu, Workflow, Users, Globe, BarChart3 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useStore } from '@/lib/store';
import { cn } from "@/lib/utils";
import { createLead } from '@/app/leads/actions';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const KEYWORD_MAP: Record<string, string[]> = {
  'process-pilot': ['invoice', 'receipt', 'data entry', 'typing', 'paperwork', 'forms', 'expense', 'manual', 'inputting'],
  'talent-flow': ['hiring', 'resume', 'interview', 'hr', 'recruiting', 'onboarding', 'staffing', 'candidates'],
  'support-forge': ['support', 'tickets', 'customers', 'chat', 'help', 'service', 'complaints', 'refunds'],
  'nexus-crm': ['leads', 'sales', 'crm', 'quotes', 'proposals', 'closing', 'follow up', 'pipeline']
};

const MODULE_PREVIEWS: Record<string, { title: string; icon: React.ReactNode; color: string }> = {
  'process-pilot': { title: 'ProcessPilot Architecture', icon: <Workflow size={20} />, color: 'from-emerald-600 to-teal-500' },
  'talent-flow': { title: 'TalentFlow Architecture', icon: <Users size={20} />, color: 'from-orange-600 to-amber-500' },
  'support-forge': { title: 'SupportForge Architecture', icon: <MessageSquare size={20} />, color: 'from-blue-600 to-cyan-500' },
  'nexus-crm': { title: 'Nexus OS CRM Architecture', icon: <Globe size={20} />, color: 'from-blue-700 to-indigo-900' },
  'default': { title: 'Base Architecture', icon: <Cpu size={20} />, color: 'from-zinc-600 to-zinc-900' }
};

export default function LeadCaptureModal({ isOpen, onClose }: LeadCaptureModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    industry: 'Technology', // Default or derived
    bottleneck: ''
  });
  const [demoRoute, setDemoRoute] = useState<string>('default');
  const [wastedHours, setWastedHours] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { setViewMode, setActiveDemo } = useStore();

  // Reset modal state on close
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setIsSuccess(false);
        setDemoRoute('default');
        setFormData({ name: '', email: '', industry: '', bottleneck: '' });
      }, 300);
    }
  }, [isOpen]);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.bottleneck.trim()) return;
    
    // Improved Fuzzy/Substring Matching Logic
    const input = formData.bottleneck.toLowerCase();
    let matched = 'default';

    // Priority matching
    for (const [route, keywords] of Object.entries(KEYWORD_MAP)) {
      if (keywords.some(k => input.includes(k) || k.includes(input))) {
        matched = route;
        break;
      }
    }

    setDemoRoute(matched);
    setStep(2);
  };

  useEffect(() => {
    if (step === 2) {
      const targetHours = Math.floor(Math.random() * (35 - 15 + 1)) + 15;
      setWastedHours(targetHours);
      const timer = setTimeout(() => setStep(3), 4000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const result = await createLead({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        industry: formData.industry,
        bottleneck: formData.bottleneck,
        wastedHours: wastedHours
      });

      if (!result.success) {
        throw new Error(result.error);
      }

      setIsSuccess(true);
      toast.success("Audit Request Queued");
    } catch (err) {
      toast.error("Submission Failed", {
        description: "Please check your connection and try again."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoRoute = () => {
    if (demoRoute === 'default') {
      onClose();
      return;
    }
    
    if (demoRoute === 'nexus-crm') {
      window.location.href = "/sales";
      return;
    }

    setActiveDemo(demoRoute);
    setViewMode('demo');
    onClose();
  };

  const currentModule = MODULE_PREVIEWS[demoRoute] || MODULE_PREVIEWS.default;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-[101] p-6"
          >
            <div className="bg-[#050505] border border-white/5 rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] relative min-h-[450px] flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />
              
              <button 
                onClick={onClose}
                className="absolute top-10 right-10 text-zinc-600 hover:text-white transition-colors z-20"
              >
                <X size={24} />
              </button>

              <div className="p-10 md:p-16 relative z-10">
                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center space-y-8"
                    >
                      <div className="space-y-4">
                        <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                          <CheckCircle2 size={40} className="text-emerald-400" />
                        </div>
                        <h2 className="text-3xl font-black uppercase tracking-tighter leading-none">Audit Request <br /> <span className="text-emerald-400">Successfully Sent</span></h2>
                        <p className="text-zinc-500 font-medium">A specialist will contact you shortly to review your results.</p>
                      </div>

                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 space-y-4 text-left group hover:border-blue-500/30 transition-all cursor-pointer relative overflow-hidden"
                        onClick={handleDemoRoute}
                      >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                           {currentModule.icon}
                        </div>
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Immediate Strategy Recommendation:</p>
                        <div className="flex items-center justify-between gap-6">
                          <div className="flex items-center gap-5">
                             <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br text-white shadow-lg transition-transform group-hover:scale-110", currentModule.color)}>
                               {currentModule.icon}
                             </div>
                             <div className="space-y-1">
                               <h4 className="text-lg font-black uppercase tracking-tight text-white leading-tight">{currentModule.title}</h4>
                               <p className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.2em]">Best Match For Your Business</p>
                             </div>
                          </div>
                          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500 transition-all">
                             <ArrowRight className="text-zinc-500 group-hover:text-white" size={18} />
                          </div>
                        </div>
                      </motion.div>

                      <Button 
                        onClick={onClose}
                        variant="ghost"
                        className="text-zinc-700 hover:text-white uppercase tracking-[0.3em] text-[10px] font-black mt-4"
                      >
                        Close Audit
                      </Button>
                    </motion.div>
                  ) : step === 1 ? (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-10"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-blue-400 mb-4">
                          <Activity size={16} />
                          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Wasted Payroll Audit [v1.2]</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[0.9]">
                          Identify Your <br />
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Bottleneck</span>
                        </h2>
                      </div>

                      <form onSubmit={handleStep1Submit} className="relative group">
                        <input 
                          autoFocus
                          required
                          type="text"
                          value={formData.bottleneck}
                          onChange={(e) => setFormData({...formData, bottleneck: e.target.value})}
                          placeholder="Describe your biggest operational bottleneck..."
                          className="w-full bg-transparent border-b-2 border-white/10 py-6 text-xl md:text-2xl font-bold text-white placeholder:text-zinc-800 focus:outline-none focus:border-blue-500 transition-all group-hover:border-white/20"
                        />
                        <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-zinc-600 hover:text-white transition-colors">
                          <ArrowRight size={24} />
                        </button>
                        <div className="absolute -bottom-px left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 group-focus-within:w-full transition-all duration-700" />
                      </form>
                      <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Hit Enter to start analysis_</p>
                    </motion.div>
                  ) : step === 2 ? (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center text-center space-y-12"
                    >
                      <div className="relative w-48 h-48">
                         <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-2 border-dashed border-blue-500/20 rounded-full" />
                         <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-8 border border-blue-500/40 rounded-full flex items-center justify-center bg-blue-500/5 shadow-[0_0_40px_rgba(59,130,246,0.1)]">
                           <Radar size={40} className="text-blue-400" />
                         </motion.div>
                         <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
                      </div>

                      <div className="space-y-4">
                        <motion.p animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }} className="text-xs font-black uppercase tracking-[0.3em] text-blue-400">
                          Analyzing time loss for:
                        </motion.p>
                        <h3 className="text-2xl font-black text-white uppercase tracking-tighter truncate max-w-md mx-auto">
                          "{formData.bottleneck}"
                        </h3>
                      </div>

                      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="space-y-1">
                         <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Est. Wasted Hours/Week</p>
                         <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">
                           <RollingCounter target={wastedHours} />
                         </div>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-10"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-emerald-400">
                          <CheckCircle2 size={16} />
                          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Analysis Complete</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase leading-none">
                          Solution <br />
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Identified</span>
                        </h2>
                        <p className="text-zinc-500 text-sm font-medium max-w-md">
                          We have identified a custom AI assistant to recover those <span className="text-white font-bold">{wastedHours} hours</span>. Where should we send the results?
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Company Name</label>
                            <input 
                              required
                              type="text"
                              value={formData.company}
                              onChange={(e) => setFormData({...formData, company: e.target.value})}
                              className="w-full bg-transparent border-b border-white/10 py-4 text-base font-bold text-white focus:outline-none focus:border-emerald-500 transition-colors"
                              placeholder="Acme Corp"
                            />
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Full Name</label>
                              <input 
                                required
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full bg-transparent border-b border-white/10 py-4 text-base font-bold text-white focus:outline-none focus:border-emerald-500 transition-colors"
                                placeholder="John Doe"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Work Email</label>
                              <input 
                                required
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full bg-transparent border-b border-white/10 py-4 text-base font-bold text-white focus:outline-none focus:border-emerald-500 transition-colors"
                                placeholder="john@company.com"
                              />
                            </div>
                          </div>
                        </div>

                        <Button 
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-8 rounded-2xl bg-emerald-500 text-black font-black uppercase tracking-widest text-xs hover:bg-emerald-400 transition-all shadow-[0_0_30px_rgba(16,185,129,0.2)] group relative overflow-hidden"
                        >
                          <AnimatePresence mode="wait">
                            {isSubmitting ? (
                              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
                                <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                                Dispatching Blueprint...
                              </motion.div>
                            ) : (
                              <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                                Initiate Custom Audit <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </Button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function RollingCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{count}</span>;
}
