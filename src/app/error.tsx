'use client'; // Error components must be Client Components

import { useEffect } from 'react';
import { Terminal, AlertTriangle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden font-mono">
      {/* Background grids and glows */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl bg-black border border-red-500/30 p-8 rounded-xl shadow-[0_0_50px_rgba(239,68,68,0.15)] relative z-10"
      >
        <div className="flex items-center gap-4 border-b border-red-500/20 pb-6 mb-6">
          <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center border border-red-500/20 shrink-0">
            <AlertTriangle className="text-red-500" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-red-500 uppercase tracking-widest">System Fault</h1>
            <h2 className="text-sm font-bold text-red-400 uppercase tracking-[0.2em] opacity-80">Module Offline</h2>
          </div>
        </div>

        <div className="bg-zinc-950 p-6 rounded-lg border border-white/5 mb-8 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50" />
          <p className="text-red-400 text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
            <Terminal size={12} />
            Diagnostics Output
          </p>
          <p className="text-zinc-400 text-sm font-medium break-words">
            {error.message || 'A critical exception occurred within the frontend application layer.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 border border-white/10 hover:border-white/20"
          >
            <RefreshCw size={14} />
            Reboot Module
          </button>
          
          <button
            onClick={() => window.location.href = '/'}
            className="w-full sm:w-auto px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-red-600/20"
          >
            Return to Command Center
          </button>
        </div>
      </motion.div>
    </div>
  );
}
