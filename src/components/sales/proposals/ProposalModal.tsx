'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { Proposal } from '@/types/proposals';
import ReactMarkdown from 'react-markdown';

interface ProposalModalProps {
  proposal: Proposal | null;
  onClose: () => void;
  onSend: (id: string) => void;
}

export default function ProposalModal({ proposal, onClose, onSend }: ProposalModalProps) {
  if (!proposal) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-4xl bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] shadow-2xl relative z-10 flex flex-col max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="px-10 py-8 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-blue-600/5 to-purple-600/5">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Sparkles size={16} className="text-blue-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">AI Generated Proposal</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight">{proposal.title}</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-3 hover:bg-white/5 rounded-full transition-colors text-zinc-500 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
            <div className="prose prose-invert prose-blue max-w-none">
              <ReactMarkdown 
                components={{
                  h1: ({node, ...props}) => <h1 className="text-3xl font-black tracking-tighter mb-8 border-b border-white/10 pb-4" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-xl font-black tracking-tight mt-10 mb-4 text-blue-400" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-lg font-bold mt-6 mb-2" {...props} />,
                  p: ({node, ...props}) => <p className="text-zinc-400 leading-relaxed mb-4" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc list-inside space-y-2 mb-6 text-zinc-400" {...props} />,
                  li: ({node, ...props}) => <li className="marker:text-blue-500" {...props} />,
                  strong: ({node, ...props}) => <strong className="text-white font-black" {...props} />,
                }}
              >
                {proposal.content}
              </ReactMarkdown>
            </div>
          </div>

          {/* Footer */}
          <div className="px-10 py-8 border-t border-white/5 bg-[#080808] flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Target ROI</p>
                <p className="text-lg font-black text-emerald-400">+{proposal.estimated_roi}%</p>
              </div>
              <div className="h-8 w-px bg-white/5" />
              <div className="text-center">
                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Status</p>
                <div className="flex items-center gap-1.5 text-blue-400">
                  <CheckCircle2 size={14} />
                  <span className="text-xs font-black uppercase tracking-widest">{proposal.status}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all font-bold text-sm border border-white/5">
                <Download size={18} />
                Download PDF
              </button>
              <button 
                onClick={() => onSend(proposal.id)}
                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition-all font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-600/20"
              >
                <Send size={18} />
                Send Proposal
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
