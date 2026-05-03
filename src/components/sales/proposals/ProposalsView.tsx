'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Sparkles, 
  Loader2,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Proposal } from '@/types/proposals';
import { getAllProposals, generateProposal, updateProposalStatus } from '@/app/proposals/actions';
import ProposalCard from './ProposalCard';
import ProposalModal from './ProposalModal';
import { toast } from 'sonner';

export default function ProposalsView() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'draft' | 'sent'>('all');

  useEffect(() => {
    fetchProposals();
  }, []);

  const fetchProposals = async () => {
    setIsLoading(true);
    try {
      const data = await getAllProposals();
      setProposals(data);
    } catch (error) {
      toast.error("Failed to load proposals");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      // For demo, we use a mock lead "Acme Corp"
      const newProposal = await generateProposal({
        leadId: 'acme',
        companyName: 'Acme Corp',
        industry: 'Global Logistics',
        painPoints: 'Manual entry bottlenecks, 45% customer churn due to late updates, $28k monthly operational drain.',
        annualBurn: 336000,
        recommendedModule: 'SupportForge'
      });
      
      setProposals(prev => [newProposal, ...prev]);
      setSelectedProposal(newProposal);
      toast.success("Proposal Generated", {
        description: "Gemini 2.0 Flash has synthesized a custom transformation strategy."
      });
    } catch (error) {
      toast.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSend = async (id: string) => {
    try {
      await updateProposalStatus(id, 'sent');
      setProposals(prev => prev.map(p => p.id === id ? { ...p, status: 'sent' as const } : p));
      if (selectedProposal?.id === id) {
        setSelectedProposal(prev => prev ? { ...prev, status: 'sent' as const } : null);
      }
      toast.success("Proposal Sent", {
        description: "Strategy document dispatched via Nexus Secure Gateway."
      });
    } catch (error) {
      toast.error("Failed to send proposal");
    }
  };

  const filteredProposals = proposals.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 pb-20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tighter mb-2">PROPOSALS ARCHIVE</h1>
          <p className="text-zinc-500 font-medium max-w-md">
            Manage your AI-generated transformation strategies and high-stakes executive documents.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-blue-400 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-6 text-sm font-bold text-white focus:outline-none focus:border-blue-500/50 transition-all w-64"
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 transition-all font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-600/20 active:scale-95 group"
          >
            {isGenerating ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
            )}
            {isGenerating ? 'Synthesizing...' : 'New Proposal'}
          </button>
        </div>
      </div>

      {/* Stats Quick-View */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-morphism p-6 rounded-[2rem] border border-white/5 bg-gradient-to-br from-blue-600/5 to-transparent">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
              <span className="text-[10px] font-black text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">+12% vs last month</span>
            </div>
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Total Proposals</p>
            <h3 className="text-3xl font-black mt-1">{proposals.length}</h3>
         </div>

         <div className="glass-morphism p-6 rounded-[2rem] border border-white/5 bg-gradient-to-br from-purple-600/5 to-transparent">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-purple-500/10 text-purple-400 rounded-xl flex items-center justify-center">
                <Clock size={20} />
              </div>
              <span className="text-[10px] font-black text-zinc-500 bg-white/5 px-2 py-0.5 rounded-full">3 awaiting review</span>
            </div>
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Sent Documents</p>
            <h3 className="text-3xl font-black mt-1">{proposals.filter(p => p.status === 'sent').length}</h3>
         </div>

         <div className="glass-morphism p-6 rounded-[2rem] border border-white/5 bg-gradient-to-br from-emerald-600/5 to-transparent">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center">
                <CheckCircle2 size={20} />
              </div>
              <span className="text-[10px] font-black text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">85% success rate</span>
            </div>
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Closed Wins</p>
            <h3 className="text-3xl font-black mt-1">14</h3>
         </div>
      </div>

      {/* Main Grid */}
      <div className="min-h-[400px]">
        {isLoading ? (
          <div className="h-[400px] flex flex-col items-center justify-center gap-4">
            <Loader2 size={48} className="text-blue-500 animate-spin" />
            <p className="text-zinc-500 font-black uppercase tracking-widest text-xs">Accessing Nexus Vault...</p>
          </div>
        ) : filteredProposals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProposals.map((proposal) => (
              <ProposalCard 
                key={proposal.id} 
                proposal={proposal} 
                onClick={setSelectedProposal} 
              />
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-[400px] border-2 border-dashed border-white/5 rounded-[3rem] flex flex-col items-center justify-center text-center p-10"
          >
            <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-6">
              <AlertCircle size={32} className="text-zinc-700" />
            </div>
            <h3 className="text-xl font-black tracking-tight mb-2 uppercase">No Proposals Found</h3>
            <p className="text-zinc-500 text-sm font-medium max-w-xs mx-auto">
              You haven't generated any strategies yet. Click "New Proposal" to harness Gemini 2.0 Flash for your first lead.
            </p>
          </motion.div>
        )}
      </div>

      {/* Modals */}
      <ProposalModal 
        proposal={selectedProposal} 
        onClose={() => setSelectedProposal(null)}
        onSend={handleSend}
      />
    </div>
  );
}
