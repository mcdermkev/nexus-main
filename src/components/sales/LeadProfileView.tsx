"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Mail, 
  MessageSquare, 
  Calculator, 
  FileText, 
  Send, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  Zap,
  ChevronRight,
  History,
  TrendingUp,
  X
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface LeadProfileViewProps {
  onBack: () => void;
  onBuildQuote: () => void;
  status?: string;
  onStatusUpdate: (status: string) => void;
  isDemoMode: boolean;
}

export default function LeadProfileView({ onBack, onBuildQuote, status, onStatusUpdate, isDemoMode }: LeadProfileViewProps) {
  const [isCommunicateOpen, setIsCommunicateOpen] = useState(false);
  const [isInvoicing, setIsInvoicing] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "I am monitoring Acme Corp's engagement. They recently spent 12 minutes on the TalentFlow pricing page. Shall I prioritize an ROI breakdown?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isDraftingEmail, setIsDraftingEmail] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAssistantOpen]);

  const handleSendInvoice = () => {
    setIsInvoicing(true);
    toast.info("Drafting Invoice...", {
      description: "Aggregating module costs and generating tax-compliant PDF.",
    });
    
    if (isDemoMode) {
      setTimeout(() => {
        setIsInvoicing(false);
        onStatusUpdate('Payment Pending');
        toast.success("Simulation Success", {
          description: "Demo Invoice generated and sent to simulated Acme Corp portal.",
          icon: <CheckCircle2 className="h-4 w-4 text-amber-500" />
        });
      }, 1500);
      return;
    }

    setTimeout(() => {
      setIsInvoicing(false);
      onStatusUpdate('Payment Pending');
      toast.success("Invoice Sent", {
        description: "INV-2026-042 has been dispatched to Acme Corp accounts payable.",
        icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />
      });
    }, 2000);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInputValue('');

    // AI Logic for specific question
    setTimeout(() => {
      if (userMsg.toLowerCase().includes('objections')) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: "Last Tuesday, the client raised concerns about the TalentFlow monthly retainer. Specifically, Sarah (Procurement) mentioned that the $1,000/mo OpEx needs clear ROI justification before Q3 budget approval." 
        }]);
      } else {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: "I've logged that. I am continuing to monitor Acme's intent signals across the Nexus ecosystem." 
        }]);
      }
    }, 1000);
  };

  const handleDraftEmail = () => {
    setIsDraftingEmail(true);
    toast.info("Drafting ROI Email...", {
      description: "Synthesizing TalentFlow case studies for Acme Corp's specific vertical.",
    });
    
    if (isDemoMode) {
      setTimeout(() => {
        setIsDraftingEmail(false);
        setIsCommunicateOpen(true);
        toast.success("Simulation Success", {
          description: "Personalized ROI proposal drafted in Sandbox mode.",
        });
      }, 1000);
      return;
    }

    setTimeout(() => {
      setIsDraftingEmail(false);
      setIsCommunicateOpen(true);
      toast.success("Draft Ready", {
        description: "Personalized ROI proposal loaded into compose drawer.",
      });
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-20 relative">
      {/* Back & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-500 hover:text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
          <span>Active Leads</span>
          <ChevronRight size={12} />
          <span className="text-white">Acme Corp</span>
        </div>
      </div>

      {/* Task 1: The Command Strip */}
      <Card className="bg-zinc-950 border-white/5 p-4 rounded-[2rem] shadow-2xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center border border-white/10 relative overflow-hidden group">
              <Building2 className="text-blue-400 relative z-10" size={32} />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 opacity-0 group-hover:opacity-20 transition-opacity" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-3xl font-black tracking-tighter uppercase">Acme Corp</h2>
                {status && (
                  <Badge className="bg-amber-500/20 text-amber-400 border-none px-3 py-0.5 text-[10px] font-black uppercase tracking-widest">
                    {status}
                  </Badge>
                )}
              </div>
              <p className="text-zinc-500 text-sm font-medium">Enterprise Logistics • Seattle, WA</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              onClick={() => setIsCommunicateOpen(true)}
              variant="outline" 
              className="border-white/10 hover:bg-white/5 px-6 h-12 rounded-xl font-bold flex items-center gap-2 transition-all"
            >
              <Mail size={18} className="text-blue-400" />
              Communicate
            </Button>
            <Button 
              onClick={onBuildQuote}
              variant="outline" 
              className="border-white/10 hover:bg-white/5 px-6 h-12 rounded-xl font-bold flex items-center gap-2 transition-all"
            >
              <Calculator size={18} className="text-purple-400" />
              Build Quote
            </Button>
            <Button 
              onClick={handleSendInvoice}
              disabled={isInvoicing}
              className="bg-white text-black hover:bg-zinc-200 px-6 h-12 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-xl shadow-white/5"
            >
              {isInvoicing ? (
                <>
                  <div className="w-4 h-4 border-2 border-zinc-300 border-t-black rounded-full animate-spin" />
                  Drafting...
                </>
              ) : (
                <>
                  <FileText size={18} />
                  Send Invoice
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Task 2: The Intelligence Panel */}
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Column: The History */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-3">
              <History size={16} className="text-blue-400" />
              Intelligence Timeline
            </h3>
            <Button variant="ghost" size="sm" className="text-[10px] font-bold text-zinc-500 hover:text-white uppercase tracking-widest">
              View All Activity
            </Button>
          </div>

          <div className="space-y-4 relative">
            <div className="absolute left-8 top-4 bottom-4 w-px bg-white/5" />
            
            {[
              { 
                type: 'Call', 
                time: 'Yesterday, 2:15 PM', 
                summary: 'AI Summary of Tuesday Call: Client is hesitant about the TalentFlow monthly retainer; needs to see ROI data.',
                sentiment: 'Neutral',
                icon: <MessageSquare size={14} />
              },
              { 
                type: 'Engagement', 
                time: 'Oct 24, 10:30 AM', 
                summary: 'Nexus Insights: Acme Corp visited the TalentFlow Pricing page 3 times in the last 48 hours.',
                sentiment: 'Positive',
                icon: <Sparkles size={14} />
              },
              { 
                type: 'Proposal', 
                time: 'Oct 22, 4:00 PM', 
                summary: 'Initial Estimator draft shared. Client specifically engaged with the ProcessPilot automation breakdown.',
                sentiment: 'Positive',
                icon: <FileText size={14} />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16 group"
              >
                <div className="absolute left-[26px] top-1 w-3 h-3 rounded-full bg-zinc-900 border-2 border-blue-500 group-hover:scale-125 transition-transform z-10" />
                <div className="bg-white/5 border border-white/5 p-5 rounded-2xl group-hover:border-white/10 transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-blue-400">{item.icon}</div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{item.type}</span>
                    </div>
                    <span className="text-[10px] font-bold text-zinc-600 uppercase">{item.time}</span>
                  </div>
                  <p className="text-sm font-medium text-zinc-300 leading-relaxed italic">
                    "{item.summary}"
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <Badge variant="outline" className={cn(
                      "text-[9px] border-none px-2 py-0",
                      item.sentiment === 'Positive' ? "bg-emerald-500/10 text-emerald-400" : "bg-zinc-800 text-zinc-400"
                    )}>
                      {item.sentiment}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: The Next Best Action */}
        <div className="lg:col-span-5 space-y-6">
          <div className="px-2">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-3">
              <Zap size={16} className="text-amber-400" />
              Strategic Next Best Action
            </h3>
          </div>

          <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 p-8 rounded-[2.5rem] relative overflow-hidden group shadow-2xl">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-700">
              <Sparkles size={120} />
            </div>
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/40">
                  <TrendingUp size={20} />
                </div>
                <h4 className="text-lg font-black uppercase tracking-tighter text-white">AI Recommendation</h4>
              </div>

              <p className="text-zinc-200 font-bold leading-relaxed text-lg">
                "Based on recent hesitations, I recommend sending the <span className="text-blue-400 underline decoration-2 underline-offset-4 cursor-pointer">TalentFlow ROI Case Study</span>. Shall I draft the email?"
              </p>

              <div className="space-y-3 pt-4">
                <Button 
                  onClick={handleDraftEmail}
                  disabled={isDraftingEmail}
                  className="w-full bg-white text-black hover:bg-zinc-200 h-14 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-white/5 active:scale-95 transition-all"
                >
                  {isDraftingEmail ? (
                    <>
                      <div className="w-5 h-5 border-2 border-zinc-300 border-t-black rounded-full animate-spin mr-3" />
                      Drafting Proposal...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} className="mr-2" />
                      Draft & Send
                    </>
                  )}
                </Button>
                <Button variant="ghost" className="w-full text-zinc-400 hover:text-white font-bold text-[10px] uppercase tracking-widest">
                  View Case Study First
                </Button>
              </div>
            </div>
          </Card>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-zinc-950 border-white/5 p-5 rounded-2xl">
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Lead Score</p>
              <h5 className="text-2xl font-black text-emerald-400">88/100</h5>
            </Card>
            <Card className="bg-zinc-950 border-white/5 p-5 rounded-2xl">
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Est. Close</p>
              <h5 className="text-2xl font-black text-white">12 Days</h5>
            </Card>
          </div>
        </div>
      </div>

      {/* Task 3: The 'Nexus Insider' Assistant */}
      <AnimatePresence>
        {isAssistantOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-8 w-96 glass-morphism rounded-[2.5rem] border border-blue-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[60] flex flex-col overflow-hidden"
          >
            <div className="p-6 border-b border-white/5 bg-blue-500/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest text-white">Nexus Insider</h4>
                  <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-tighter">Live Agent Intelligence</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAssistantOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-500 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <ScrollArea className="flex-1 p-6 h-80">
              <div className="space-y-4" ref={scrollRef}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "flex flex-col max-w-[85%]",
                      msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                    )}
                  >
                    <div className={cn(
                      "p-4 rounded-2xl text-sm font-medium leading-relaxed",
                      msg.role === 'user' 
                        ? "bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-600/10" 
                        : "bg-white/10 text-zinc-200 rounded-tl-none border border-white/5"
                    )}>
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>

            <form 
              onSubmit={handleSendMessage}
              className="p-4 border-t border-white/5 bg-zinc-950/50 flex items-center gap-3"
            >
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about Acme's objections..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-medium text-white focus:outline-none focus:border-blue-500/50 transition-all"
              />
              <button 
                type="submit"
                className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsAssistantOpen(!isAssistantOpen)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-blue-500/40 hover:scale-110 active:scale-95 transition-all z-[60] group"
      >
        <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
      </button>

      {/* Communicate Drawer (Mock) */}
      <AnimatePresence>
        {isCommunicateOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCommunicateOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-[#0a0a0a] border-l border-white/10 z-[80] shadow-2xl flex flex-col"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between text-white">
                <div>
                  <h3 className="text-xl font-black tracking-tight uppercase mb-1">Compose Message</h3>
                  <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                    To: Acme Corp • <span className="text-blue-400">sarah.j@acme.com</span>
                  </p>
                </div>
                <button 
                  onClick={() => setIsCommunicateOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 p-8 space-y-6 overflow-y-auto">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Channel</label>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-blue-600 text-white rounded-lg px-6">Email</Button>
                    <Button size="sm" variant="outline" className="border-white/10 text-zinc-400 rounded-lg px-6">SMS</Button>
                    <Button size="sm" variant="outline" className="border-white/10 text-zinc-400 rounded-lg px-6">WhatsApp</Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Subject</label>
                  <div className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm font-bold text-white">
                    TalentFlow ROI Analysis & Q3 Projections for Acme Corp
                  </div>
                </div>

                <div className="space-y-2 flex-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Message Body</label>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-sm font-medium text-zinc-300 leading-relaxed h-[300px] overflow-y-auto whitespace-pre-wrap italic">
                    {`Hi Sarah,

Following up on our conversation yesterday regarding the TalentFlow integration. I understand the importance of clear ROI metrics for your Q3 budget approval.

I've synthesized a specific case study for enterprise logistics companies of your scale who saw a 22% reduction in time-to-hire and a $14k average monthly OpEx savings within the first 90 days.

Would you like to review the full breakdown tomorrow?

Best,
John Sterling
Nexus AI Partner`}
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-white/5 bg-zinc-950/50 flex gap-4">
                <Button 
                  onClick={() => {
                    setIsCommunicateOpen(false);
                    if (isDemoMode) {
                      toast.success("Simulation Success", {
                        description: "Email dispatched via simulated SMTP server.",
                      });
                    } else {
                      toast.success("Email Dispatched", {
                        description: "Strategic ROI proposal sent to Acme Corp.",
                      });
                    }
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-black py-7 rounded-2xl uppercase tracking-widest shadow-xl shadow-blue-600/20"
                >
                  Send Message
                  <Send size={18} className="ml-2" />
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function Building2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  );
}
