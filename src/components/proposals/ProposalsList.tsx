'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MoreHorizontal, Link as LinkIcon, FileText, CheckCircle2, CircleDashed } from 'lucide-react';
import { toast } from 'sonner';
import { createManualProposal } from '@/app/proposals/actions';

type Proposal = {
  id: string;
  client_name: string;
  company_name: string;
  module_id: string;
  setup_fee: number;
  monthly_retainer: number;
  status: 'draft' | 'sent' | 'won' | 'lost';
  created_at: string;
  // Also support the old schema fields just in case
  title?: string;
  content?: string;
};

export default function ProposalsList({ initialProposals }: { initialProposals: any[] }) {
  const [proposals, setProposals] = useState<Proposal[]>(initialProposals);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    client_name: '',
    company_name: '',
    module_id: 'SupportForge',
    setup_fee: 4500,
    monthly_retainer: 299,
  });

  const modules = ['SupportForge', 'ProcessPilot', 'LeadGen Engine', 'Custom Agent'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createManualProposal(formData);
      toast.success('Proposal Drafted Successfully', {
        description: 'Your new proposal has been added to the pipeline.'
      });
      setIsModalOpen(false);
      setFormData({
        client_name: '',
        company_name: '',
        module_id: 'SupportForge',
        setup_fee: 4500,
        monthly_retainer: 299,
      });
      // In a real app we'd fetch the updated list or use optimistic UI
      // Revalidation handles the data refresh on the server, but we need a page reload or router.refresh() 
      // if we aren't using router.refresh(), so let's just reload for simplicity since revalidatePath works.
      window.location.reload();
    } catch (error) {
      toast.error('Failed to create proposal');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyLink = (id: string) => {
    const url = `${window.location.origin}/checkout/${id}`;
    navigator.clipboard.writeText(url);
    toast.success('Link Copied!', {
      description: 'Checkout link copied to clipboard.'
    });
    setOpenMenuId(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'won': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'sent': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'lost': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 relative">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">Proposals <span className="text-blue-500">Pipeline</span></h1>
            <p className="text-zinc-500 font-medium">Track active pitches and generate checkout links.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group relative flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold uppercase tracking-widest text-sm transition-transform hover:scale-105 active:scale-95"
          >
            <Plus size={18} className="transition-transform group-hover:rotate-90" />
            Draft New Proposal
          </button>
        </header>

        {/* Data Table */}
        <div className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-black/20">
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-zinc-500">Company Name</th>
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-zinc-500">Module</th>
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-zinc-500">Value</th>
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-zinc-500">Status</th>
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-zinc-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {proposals.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-12 text-center text-zinc-500 font-medium">
                      <div className="flex flex-col items-center gap-3">
                        <FileText size={32} className="text-zinc-700" />
                        <p>No active proposals. Draft one to get started.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  proposals.map((proposal) => (
                    <tr key={proposal.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                      <td className="p-6">
                        <p className="font-bold text-white">{proposal.company_name || proposal.title?.split(' - ')[0] || 'Unknown Company'}</p>
                        <p className="text-sm text-zinc-500">{proposal.client_name || 'No contact specified'}</p>
                      </td>
                      <td className="p-6">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-zinc-900 border border-white/5 text-sm font-medium text-zinc-300">
                          {proposal.module_id || 'Custom Build'}
                        </span>
                      </td>
                      <td className="p-6">
                        <p className="font-bold text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.2)]">
                          ${(proposal.setup_fee || 4500).toLocaleString()} <span className="text-xs text-zinc-500 font-medium uppercase tracking-widest">Setup</span>
                        </p>
                        <p className="text-sm text-zinc-400 font-medium">
                          +${(proposal.monthly_retainer || 299).toLocaleString()}/mo
                        </p>
                      </td>
                      <td className="p-6">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border ${getStatusColor(proposal.status)}`}>
                          {proposal.status === 'won' ? <CheckCircle2 size={12} /> : <CircleDashed size={12} />}
                          {proposal.status || 'draft'}
                        </span>
                      </td>
                      <td className="p-6 text-right relative">
                        <button 
                          onClick={() => setOpenMenuId(openMenuId === proposal.id ? null : proposal.id)}
                          className="p-2 rounded-full hover:bg-white/10 text-zinc-400 transition-colors"
                        >
                          <MoreHorizontal size={20} />
                        </button>

                        {/* Dropdown Menu */}
                        <AnimatePresence>
                          {openMenuId === proposal.id && (
                            <motion.div
                              initial={{ opacity: 0, y: -10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10, scale: 0.95 }}
                              transition={{ duration: 0.15 }}
                              className="absolute right-12 top-6 w-48 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
                            >
                              <button
                                onClick={() => copyLink(proposal.id)}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-white hover:bg-blue-500/20 hover:text-blue-400 transition-colors"
                              >
                                <LinkIcon size={16} />
                                Copy Checkout Link
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Creation Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                onClick={() => setIsModalOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.95 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-[2rem] shadow-2xl z-50 overflow-hidden"
              >
                <div className="p-8 border-b border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />
                  <h2 className="text-2xl font-black uppercase tracking-tight relative z-10">Draft Proposal</h2>
                  <p className="text-sm text-zinc-500 mt-1 relative z-10">Configure the AI module and financial terms.</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Client Name</label>
                        <input
                          required
                          type="text"
                          value={formData.client_name}
                          onChange={(e) => setFormData({...formData, client_name: e.target.value})}
                          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Company Name</label>
                        <input
                          required
                          type="text"
                          value={formData.company_name}
                          onChange={(e) => setFormData({...formData, company_name: e.target.value})}
                          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                          placeholder="Acme Corp"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-zinc-500">AI Module</label>
                      <select
                        value={formData.module_id}
                        onChange={(e) => setFormData({...formData, module_id: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                      >
                        {modules.map(m => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Setup Fee ($)</label>
                        <input
                          required
                          type="number"
                          value={formData.setup_fee}
                          onChange={(e) => setFormData({...formData, setup_fee: Number(e.target.value)})}
                          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Monthly Retainer ($)</label>
                        <input
                          required
                          type="number"
                          value={formData.monthly_retainer}
                          onChange={(e) => setFormData({...formData, monthly_retainer: Number(e.target.value)})}
                          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 px-6 py-3 rounded-xl border border-white/10 text-white font-bold hover:bg-white/5 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? 'Saving...' : 'Generate Proposal'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
