'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { claimBounty, submitBountyForQA } from '@/app/bounties/actions';
import { Zap, CheckCircle2, AlertCircle, Briefcase, FileText, Lock } from 'lucide-react';
import { toast } from 'sonner';

type Bounty = {
  id: string;
  proposal_id: string;
  developer_id: string | null;
  bounty_amount: number;
  status: 'open' | 'claimed' | 'in_qa' | 'deployed';
  client_bottleneck: string | null;
  proposals?: {
    leads?: {
      company_name: string;
      industry: string;
    }
  }
};

export default function BountyBoard({ initialBounties }: { initialBounties: Bounty[] }) {
  const [bounties, setBounties] = useState<Bounty[]>(initialBounties);

  useEffect(() => {
    setBounties(initialBounties);
  }, [initialBounties]);
  const [isClaiming, setIsClaiming] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<string | null>(null);
  
  // Mock logged-in developer with a valid UUID to satisfy Supabase constraints
  const developer = {
    id: '00000000-0000-0000-0000-000000000777', // In a real app, this comes from auth
    name: 'Alex Coder'
  };

  // In a demo environment without real auth users, we'll just check if ANY bounty is claimed
  // since we can't reliably update developer_id without foreign key violations on the mock users.
  const hasActiveBounty = bounties.some(b => b.status === 'claimed' || b.status === 'in_progress');

  const handleClaim = async (bountyId: string) => {
    setIsClaiming(bountyId);
    try {
      // Optimistic update
      setBounties(prev => prev.map(b => 
        b.id === bountyId 
          ? { ...b, status: 'claimed' } // removed developer_id: developer.id to prevent FK errors
          : b
      ));
      
      await claimBounty(bountyId, developer.id, developer.name);
      
      toast.success('Bounty Claimed', {
        description: 'The contract has been assigned to you. Get to work!',
      });
    } catch (error) {
      // Revert on failure
      setBounties(prev => prev.map(b => 
        b.id === bountyId 
          ? { ...b, status: 'open' } // removed developer_id null
          : b
      ));
      toast.error('Failed to claim bounty');
    } finally {
      setIsClaiming(null);
    }
  };

  const handleSubmitQA = async (bountyId: string) => {
    setIsSubmitting(bountyId);
    try {
      setBounties(prev => prev.map(b => 
        b.id === bountyId ? { ...b, status: 'in_qa' } : b
      ));
      
      await submitBountyForQA(bountyId, developer.id, developer.name);
      
      toast.success('Submitted for QA', {
        description: 'Your build is in review. Great work!',
      });
    } catch (error) {
      setBounties(prev => prev.map(b => 
        b.id === bountyId ? { ...b, status: 'claimed' } : b
      ));
      toast.error('Failed to submit for QA');
    } finally {
      setIsSubmitting(null);
    }
  };

  // Scoreboard calculations based on client state
  const completedBuilds = bounties.filter(b => b.status === 'in_qa' || b.status === 'deployed').length;
  const baseEarnings = bounties
    .filter(b => b.status === 'in_qa' || b.status === 'deployed')
    .reduce((sum, b) => sum + (Number(b.bounty_amount) || 0), 0);

  let currentBonus = 0;
  let nextBonusAmount = 500;
  let buildsUntilNext = 5;
  let tier = 0;
  let progressPercentage = 0;

  if (completedBuilds >= 20) {
    currentBonus = 3000;
    nextBonusAmount = 0;
    buildsUntilNext = 0;
    tier = 3;
    progressPercentage = 100;
  } else if (completedBuilds >= 10) {
    currentBonus = 1250;
    nextBonusAmount = 3000;
    buildsUntilNext = 20 - completedBuilds;
    tier = 2;
    progressPercentage = ((completedBuilds - 10) / 10) * 100;
  } else if (completedBuilds >= 5) {
    currentBonus = 500;
    nextBonusAmount = 1250;
    buildsUntilNext = 10 - completedBuilds;
    tier = 1;
    progressPercentage = ((completedBuilds - 5) / 5) * 100;
  } else {
    currentBonus = 0;
    nextBonusAmount = 500;
    buildsUntilNext = 5 - completedBuilds;
    tier = 0;
    progressPercentage = (completedBuilds / 5) * 100;
  }

  const totalEarnings = baseEarnings + currentBonus;

  const columns = [
    { id: 'open', title: 'Available Bounties', icon: Briefcase, color: 'text-blue-400' },
    { id: 'claimed', title: 'In Progress', icon: Zap, color: 'text-emerald-400' },
    { id: 'in_qa', title: 'Awaiting QA', icon: CheckCircle2, color: 'text-amber-400' }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">Nexus <span className="text-blue-500">Bounty Board</span></h1>
          <p className="text-zinc-500 font-medium mb-8">Claim your next build and earn active commission.</p>
          
          {/* Gamified Scoreboard */}
          <div className={`p-6 rounded-[2rem] border relative overflow-hidden transition-all duration-500 ${tier > 0 ? 'border-amber-500/30 bg-amber-500/5' : 'border-white/10 bg-white/5'}`}>
            {tier > 0 && (
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[80px] rounded-full pointer-events-none" />
            )}
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
              {/* Left Side: Earnings */}
              <div className="flex-1 space-y-2 text-center md:text-left">
                <p className="text-sm font-black uppercase tracking-widest text-zinc-500">Monthly Earnings</p>
                <div className="flex items-end gap-3 justify-center md:justify-start">
                  <h2 className="text-5xl font-black text-emerald-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.4)] tracking-tighter">
                    ${totalEarnings.toLocaleString()}
                  </h2>
                  <span className="text-sm font-bold text-zinc-400 mb-2">
                    (Base + Bonus)
                  </span>
                </div>
                <p className="text-sm font-bold text-zinc-400">
                  Builds Completed: <span className="text-white">{completedBuilds}</span>
                </p>
              </div>

              {/* Right Side: Bonus Tracker */}
              <div className="flex-1 w-full max-w-md space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    {tier > 0 ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-black uppercase tracking-widest border border-amber-500/30 mb-2">
                        <Zap size={12} className="fill-amber-400" />
                        Tier {tier} Unlocked
                      </span>
                    ) : (
                      <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest border border-blue-500/30 mb-2">
                        Bonus Tracker
                      </span>
                    )}
                    <h3 className="text-lg font-black uppercase tracking-widest">
                      {tier === 3 ? 'Max Tier Reached!' : `Next Tier: +$${nextBonusAmount.toLocaleString()}`}
                    </h3>
                  </div>
                </div>

                {tier < 3 && (
                  <>
                    <div className="h-3 bg-black/50 rounded-full overflow-hidden border border-white/10 relative">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercentage}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`absolute top-0 left-0 h-full rounded-full ${tier > 0 ? 'bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.6)]' : 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]'}`}
                      />
                    </div>
                    <p className="text-[11px] font-bold text-zinc-400 text-center md:text-right uppercase tracking-wider">
                      <span className="text-white">{completedBuilds}</span> completed. <span className="text-white">{buildsUntilNext}</span> more builds to unlock the ${nextBonusAmount.toLocaleString()} Tier {tier + 1} Bonus!
                    </p>
                  </>
                )}
                {tier === 3 && (
                  <p className="text-sm font-bold text-amber-400 text-center md:text-right">
                    Incredible work! You've maxed out the monthly bonus structure.
                  </p>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {columns.map(col => (
            <div key={col.id} className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <col.icon size={20} className={col.color} />
                  <h2 className="text-lg font-black uppercase tracking-widest">{col.title}</h2>
                </div>
                <div className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold">
                  {bounties.filter(b => b.status === col.id).length}
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <AnimatePresence>
                  {bounties.filter(b => b.status === col.id).map(bounty => (
                    <motion.div
                      layoutId={`bounty-${bounty.id}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={bounty.id}
                      className={`glass-morphism p-6 rounded-[2rem] border relative group overflow-hidden transition-all duration-300 ${
                        col.id === 'open' 
                          ? 'border-blue-500/30 hover:border-blue-500/60 bg-blue-500/5' 
                          : 'border-white/10 bg-white/5'
                      }`}
                    >
                      {/* Premium Contract Look */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[50px] rounded-full pointer-events-none" />
                      
                      <div className="relative z-10 flex flex-col h-full gap-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <div className="flex gap-2 items-center mb-1">
                              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
                                {bounty.proposals?.leads?.industry || 'General Operations'}
                              </span>
                              <span className="px-2 py-0.5 rounded-sm bg-blue-500/20 text-blue-400 text-[8px] font-black uppercase tracking-widest border border-blue-500/30">
                                ProcessPilot
                              </span>
                            </div>
                            <h3 className="text-xl font-black text-white leading-tight">
                              {bounty.proposals?.leads?.company_name || 'Classified Client'}
                            </h3>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Payout</p>
                            <p className="text-2xl font-black text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]">
                              +${bounty.bounty_amount.toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2 flex items-center gap-1">
                            <AlertCircle size={12} />
                            Client I.L.O.
                          </p>
                          <p className="text-sm font-medium text-zinc-300 line-clamp-3">
                            "{bounty.client_bottleneck || 'Requires automation and efficiency upgrades.'}"
                          </p>
                        </div>

                        {col.id === 'open' && (
                          <div className="mt-4">
                            <button
                              onClick={() => handleClaim(bounty.id)}
                              disabled={isClaiming === bounty.id || hasActiveBounty}
                              className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all relative overflow-hidden group/btn ${
                                hasActiveBounty
                                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                                  : 'bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.3)]'
                              }`}
                            >
                              {!hasActiveBounty && (
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                              )}
                              <span className="relative z-10">
                                {hasActiveBounty 
                                  ? 'LOCKED: FINISH ACTIVE BUILD' 
                                  : isClaiming === bounty.id 
                                    ? 'Claiming...' 
                                    : 'Claim Build'}
                              </span>
                            </button>
                          </div>
                        )}

                        {col.id === 'claimed' && (
                          <div className="mt-4 space-y-3">
                            <div className="flex items-center justify-between p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                              <div className="flex items-center gap-2 text-emerald-400">
                                <Lock size={14} />
                                <span className="text-[10px] font-black uppercase tracking-widest">Locked to you</span>
                              </div>
                              <span className="text-[10px] font-bold text-zinc-400">Est. 48h</span>
                            </div>
                            <button
                              onClick={() => handleSubmitQA(bounty.id)}
                              disabled={isSubmitting === bounty.id}
                              className="w-full py-4 rounded-xl bg-emerald-600 text-white font-black uppercase tracking-widest text-xs hover:bg-emerald-500 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] relative overflow-hidden group/btn"
                            >
                              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                              <span className="relative z-10">
                                {isSubmitting === bounty.id ? 'Submitting...' : 'Submit for QA'}
                              </span>
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {bounties.filter(b => b.status === col.id).length === 0 && (
                  <div className="text-center py-12 border-2 border-dashed border-white/5 rounded-3xl">
                    <p className="text-zinc-600 text-sm font-bold uppercase tracking-widest">Empty</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
