'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Clock, ChevronRight, CheckCircle2, Send, Trash2 } from 'lucide-react';
import { Proposal } from '@/types/proposals';
import { formatDistanceToNow } from 'date-fns';

interface ProposalCardProps {
  proposal: Proposal;
  onClick: (proposal: Proposal) => void;
}

export default function ProposalCard({ proposal, onClick }: ProposalCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'text-emerald-400 bg-emerald-400/10';
      case 'published': return 'text-blue-400 bg-blue-400/10';
      default: return 'text-amber-400 bg-amber-400/10';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      onClick={() => onClick(proposal)}
      className="glass-morphism p-6 rounded-[2rem] border border-white/5 cursor-pointer group hover:border-blue-500/30 transition-all relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-600/5 blur-[40px] rounded-full group-hover:bg-blue-600/10 transition-all" />
      
      <div className="flex items-start justify-between mb-6">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${getStatusColor(proposal.status)}`}>
          <FileText size={24} />
        </div>
        <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${getStatusColor(proposal.status)}`}>
          {proposal.status}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-black tracking-tight group-hover:text-blue-400 transition-colors line-clamp-2">
          {proposal.title}
        </h3>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
          {proposal.target_module || 'Nexus AI Suite'} • ROI: {proposal.estimated_roi}%
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-zinc-500">
          <Clock size={12} />
          <span className="text-[10px] font-black uppercase tracking-widest">
            {formatDistanceToNow(new Date(proposal.created_at), { addSuffix: true })}
          </span>
        </div>
        <div className="flex items-center gap-2 text-blue-400 group-hover:translate-x-1 transition-transform">
          <span className="text-[10px] font-black uppercase tracking-widest">Review</span>
          <ChevronRight size={14} />
        </div>
      </div>
    </motion.div>
  );
}
