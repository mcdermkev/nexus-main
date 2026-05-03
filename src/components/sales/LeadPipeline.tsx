"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Building2, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles,
  Zap,
  MoreVertical,
  Globe,
  Loader2,
  X,
  Target
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Lead {
  id: string;
  company: string;
  industry: string;
  status: 'New' | 'Contacted' | 'Quoted' | 'Closed';
  value: string;
  contact?: string;
}

const INITIAL_LEADS: Lead[] = [
  { id: 'acme', company: 'Acme Corp', industry: 'Logistics', status: 'Quoted', value: '$28k', contact: 'Sarah J.' },
  { id: 'globex', company: 'Global Dynamics', industry: 'FinTech', status: 'New', value: '$45k', contact: 'Mark R.' },
  { id: 'starlight', company: 'Starlight Retail', industry: 'E-commerce', status: 'Contacted', value: '$12k', contact: 'Elena V.' },
];

const COLUMNS = ['New', 'Contacted', 'Quoted', 'Closed'] as const;

export default function LeadPipeline() {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [isIntakeOpen, setIsIntakeOpen] = useState(false);
  const [isDispatchOpen, setIsDispatchOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [countdown, setCountdown] = useState(20);
  const [isManualOverride, setIsManualOverride] = useState(false);
  const [dispatchType, setDispatchType] = useState<'email' | 'sms' | 'dialer'>('email');
  const [intakeQuery, setIntakeQuery] = useState('');
  const [isEnriching, setIsEnriching] = useState(false);
  const [enrichedLead, setEnrichedLead] = useState<Partial<Lead> | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isDispatchOpen && countdown > 0 && !isManualOverride && dispatchType !== 'dialer') {
      timer = setInterval(() => setCountdown(prev => prev - 1), 1000);
    } else if (countdown === 0) {
      handleAutoSend();
    }
    return () => clearInterval(timer);
  }, [isDispatchOpen, countdown, isManualOverride, dispatchType]);

  const handleAutoSend = () => {
    if (!selectedLead) return;
    toast.success("Autonomous Dispatch Success", {
      description: `Follow-up ${dispatchType.toUpperCase()} sent to ${selectedLead.company}.`,
    });
    setIsDispatchOpen(false);
    // Update lead badge in a real app here
  };

  const handleDrop = (leadId: string, targetCol: 'New' | 'Contacted' | 'Quoted' | 'Closed') => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: targetCol } : l));

    if (targetCol === 'Quoted') {
      setSelectedLead(lead);
      setCountdown(20);
      setIsManualOverride(false);
      setDispatchType('email');
      setIsDispatchOpen(true);
    }
  };

  const handleIntakeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!intakeQuery.trim()) return;

    setIsEnriching(true);
    setEnrichedLead(null);

    // AI Enrichment Simulation
    setTimeout(() => {
      setEnrichedLead({
        company: intakeQuery,
        industry: 'Defense & Applied Sciences',
        value: '$1.2B+',
        contact: 'Lucius Fox (CEO)'
      });
      setIsEnriching(false);
    }, 2000);
  };

  const addEnrichedLead = () => {
    if (!enrichedLead) return;
    
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      company: enrichedLead.company || 'Unknown',
      industry: enrichedLead.industry || 'General',
      status: 'New',
      value: enrichedLead.value || '$0',
      contact: enrichedLead.contact
    };

    setLeads(prev => [newLead, ...prev]);
    setIsIntakeOpen(false);
    setIntakeQuery('');
    setEnrichedLead(null);
    
    toast.success("Lead Integrated", {
      description: `${newLead.company} has been added to your 'New' column.`,
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black tracking-tight uppercase">Lead Pipeline</h2>
          <p className="text-zinc-500 font-medium">Real-time Kanban synchronization across 1099 network.</p>
        </div>
        <Button 
          onClick={() => setIsIntakeOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-6 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-600/20 flex items-center gap-3 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 opacity-0 group-hover:opacity-20 transition-opacity" />
          <Sparkles size={20} className="animate-pulse" />
          + AI Lead Intake
        </Button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[600px]">
        {COLUMNS.map((col) => (
          <div key={col} className="space-y-4 flex flex-col">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${
                  col === 'New' ? 'bg-blue-500' : 
                  col === 'Contacted' ? 'bg-amber-500' :
                  col === 'Quoted' ? 'bg-purple-500' : 'bg-emerald-500'
                }`} />
                {col}
                <span className="ml-1 text-zinc-700 opacity-50">({leads.filter(l => l.status === col).length})</span>
              </h3>
              <MoreVertical size={14} className="text-zinc-700 cursor-pointer" />
            </div>

            <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-[2rem] p-4 space-y-4">
              <AnimatePresence mode="popLayout">
                {leads
                  .filter(l => l.status === col)
                  .map((lead) => (
                    <motion.div
                      key={lead.id}
                      layout
                      draggable
                      onDragEnd={() => handleDrop(lead.id, 'Quoted')} // Simulation: Drag to any column triggers 'Quoted' logic for demo purposes
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="glass-morphism p-5 rounded-2xl border border-white/5 cursor-move hover:border-white/10 hover:bg-white/[0.04] transition-all group shadow-lg"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="bg-white/5 border-none text-[8px] font-black uppercase tracking-widest text-zinc-500 px-2">
                          {lead.industry}
                        </Badge>
                        <span className="text-xs font-black tracking-tight">{lead.value}</span>
                      </div>
                      <h4 className="font-bold text-sm mb-1 group-hover:text-blue-400 transition-colors">{lead.company}</h4>
                      {lead.status === 'Quoted' && (
                        <div className="flex items-center gap-1.5 mt-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Follow-up Sent</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[8px] font-black border border-white/10">
                            {lead.contact?.[0]}
                          </div>
                          <span className="text-[10px] text-zinc-500 font-bold">{lead.contact}</span>
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Zap size={14} className="text-blue-400" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </AnimatePresence>
              
              <button className="w-full py-4 border-2 border-dashed border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-zinc-700 hover:text-zinc-500 hover:border-white/10 transition-all">
                Drop Lead Here
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* AI Lead Intake Modal */}
      <AnimatePresence>
        {isIntakeOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isEnriching && setIsIntakeOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-[110] px-4"
            >
              <div className="glass-morphism rounded-[2.5rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                        <Sparkles size={20} className="animate-pulse" />
                      </div>
                      <div>
                        <h4 className="font-black uppercase tracking-widest text-sm">AI Lead Intake</h4>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase">Proprietary Enrichment Engine</p>
                      </div>
                    </div>
                    {!isEnriching && (
                      <button 
                        onClick={() => setIsIntakeOpen(false)}
                        className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-500"
                      >
                        <X size={20} />
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleIntakeSubmit} className="space-y-6">
                    <div className="relative">
                      <input 
                        type="text" 
                        value={intakeQuery}
                        onChange={(e) => setIntakeQuery(e.target.value)}
                        disabled={isEnriching || !!enrichedLead}
                        placeholder="Enter a Company Name, Domain, or URL..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-white font-bold placeholder:text-zinc-600 focus:outline-none focus:border-blue-500/50 transition-all text-lg"
                      />
                      {!isEnriching && !enrichedLead && (
                        <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white hover:bg-blue-500 transition-colors">
                          <Plus size={20} />
                        </button>
                      )}
                    </div>

                    {/* Enrichment Animation */}
                    {isEnriching && (
                      <div className="py-12 flex flex-col items-center justify-center space-y-6">
                        <div className="relative">
                          <div className="w-24 h-24 border-2 border-blue-500/20 rounded-full animate-ping" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Target size={32} className="text-blue-400 animate-pulse" />
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-xs font-black uppercase tracking-[0.3em] text-blue-400 animate-pulse mb-1">Scanning Neural Web</p>
                          <p className="text-[10px] text-zinc-500 font-bold italic">"Nexus AI is sweeping the web for {intakeQuery}..."</p>
                        </div>
                      </div>
                    )}

                    {/* Enriched Profile */}
                    <AnimatePresence>
                      {enrichedLead && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-4 space-y-6 overflow-hidden"
                        >
                          <div className="bg-white/5 rounded-3xl border border-white/5 p-6 space-y-6">
                            <div className="flex items-center gap-6">
                              <div className="w-20 h-20 bg-zinc-900 rounded-2xl border border-white/10 flex items-center justify-center relative group overflow-hidden">
                                <Building2 size={32} className="text-blue-500" />
                                <div className="absolute inset-0 bg-blue-500/10 animate-pulse" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1">
                                  <h3 className="text-2xl font-black tracking-tighter uppercase">{enrichedLead.company}</h3>
                                  <Badge className="bg-blue-500/10 text-blue-400 border-none">Verified</Badge>
                                </div>
                                <div className="flex items-center gap-4">
                                  <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">{enrichedLead.industry}</span>
                                  <div className="w-1 h-1 rounded-full bg-zinc-800" />
                                  <span className="text-[10px] font-black uppercase text-emerald-500 tracking-widest">{enrichedLead.value} Revenue</span>
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                              <div>
                                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Key Decision Maker</p>
                                <p className="text-sm font-bold flex items-center gap-2">
                                  <Users size={14} className="text-blue-400" />
                                  {enrichedLead.contact}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Intent Score</p>
                                <p className="text-sm font-bold text-blue-400 uppercase tracking-widest">High Confidence</p>
                              </div>
                            </div>
                          </div>

                          <Button 
                            onClick={addEnrichedLead}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-8 rounded-2xl uppercase tracking-widest shadow-2xl shadow-blue-600/20 text-sm"
                          >
                            Integrate into Pipeline
                            <Zap size={18} className="ml-3" />
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                </div>
                <div className="bg-white/5 border-t border-white/5 p-4 text-center">
                  <p className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.2em]">Secured by Nexus Intelligence Protocol v8.2</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Autonomous Dispatch Modal */}
      <AnimatePresence>
        {isDispatchOpen && selectedLead && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[120]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-[130] px-4"
            >
              <div className="glass-morphism rounded-[3rem] border border-white/10 shadow-[0_0_80px_rgba(37,99,235,0.2)] overflow-hidden">
                <div className="p-10">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                        <Zap size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-black uppercase tracking-tighter">Autonomous Dispatch</h4>
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Lead: {selectedLead.company}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end">
                      {!isManualOverride && dispatchType !== 'dialer' ? (
                        <div className="relative w-16 h-16 flex items-center justify-center">
                          <svg className="w-full h-full -rotate-90">
                            <circle
                              cx="32" cy="32" r="28"
                              fill="none" stroke="currentColor" strokeWidth="4"
                              className="text-white/5"
                            />
                            <motion.circle
                              cx="32" cy="32" r="28"
                              fill="none" stroke="currentColor" strokeWidth="4"
                              strokeDasharray="175.93"
                              animate={{ strokeDashoffset: 175.93 - (175.93 * countdown / 20) }}
                              className="text-red-500"
                            />
                          </svg>
                          <span className="absolute text-sm font-black text-white">{countdown}s</span>
                        </div>
                      ) : (
                        <Badge className="bg-amber-500/10 text-amber-500 border border-amber-500/20 py-1.5 px-3 uppercase tracking-[0.1em] text-[10px] font-black">
                          Manual Override Active
                        </Badge>
                      )}
                      {!isManualOverride && dispatchType !== 'dialer' && (
                        <span className="text-[10px] font-black text-red-500 uppercase animate-pulse mt-2 tracking-widest">Auto-sending in {countdown}s...</span>
                      )}
                    </div>
                  </div>

                  {dispatchType === 'dialer' ? (
                    <div className="bg-zinc-900/50 rounded-3xl border border-white/10 p-12 text-center space-y-8">
                      <div className="flex justify-center">
                        <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center animate-pulse shadow-2xl shadow-blue-600/50">
                          <Users size={40} className="text-white" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-black uppercase mb-1">Calling {selectedLead.contact}</h3>
                        <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Secure VoIP Line Encrypted</p>
                      </div>
                      <div className="flex justify-center gap-6">
                        <Button className="rounded-full w-16 h-16 bg-red-500 hover:bg-red-600 p-0" onClick={() => setDispatchType('email')}>
                          <X size={24} />
                        </Button>
                        <Button className="rounded-full w-16 h-16 bg-emerald-500 hover:bg-emerald-600 p-0 animate-bounce">
                          <CheckCircle2 size={24} />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="bg-white/5 rounded-3xl border border-white/10 p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4">
                          <Sparkles size={16} className="text-blue-500/30" />
                        </div>
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Draft Follow-up ({dispatchType.toUpperCase()})</p>
                        <textarea 
                          className="w-full bg-transparent border-none text-zinc-300 font-medium leading-relaxed resize-none focus:outline-none min-h-[150px]"
                          defaultValue={dispatchType === 'email' 
                            ? `Hi ${selectedLead.contact.split(' ')[0]},\n\nI just finalized the proposal for ${selectedLead.company}. Based on our Strategy AI analysis, I believe the ProcessPilot module will deliver the 22% efficiency gain we discussed.\n\nShall we lock this in for Q3?`
                            : `Hey ${selectedLead.contact.split(' ')[0]}, just sent over that proposal for ${selectedLead.company}. Take a look and let me know if you want to hop on a quick call!`
                          }
                          onChange={() => setIsManualOverride(true)}
                        />
                      </div>

                      <div className="bg-blue-600/5 border border-blue-500/10 rounded-3xl p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                            <Sparkles size={18} />
                          </div>
                          <div>
                            <p className="text-xs font-black uppercase tracking-tight">Nexus Strategy Pivot</p>
                            <p className="text-[10px] text-zinc-500 font-bold">Would you rather text or call {selectedLead.contact.split(' ')[0]} right now?</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button 
                            variant="outline" 
                            className="bg-white/5 border-white/10 text-[10px] font-black uppercase py-5"
                            onClick={() => setDispatchType('sms')}
                          >
                            Draft SMS
                          </Button>
                          <Button 
                            className="bg-blue-600 hover:bg-blue-500 text-[10px] font-black uppercase py-5"
                            onClick={() => setDispatchType('dialer')}
                          >
                            Launch Dialer
                          </Button>
                        </div>
                      </div>

                      <Button 
                        onClick={handleAutoSend}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-8 rounded-2xl uppercase tracking-widest text-sm shadow-xl shadow-emerald-600/20"
                      >
                        {isManualOverride ? 'Dispatch Manual Follow-up' : `Send now (or wait ${countdown}s)`}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
