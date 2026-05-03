'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MapPin, Sparkles } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-morphism rounded-[3rem] p-12 md:p-20 border border-white/5 relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full -mr-20 -mt-20" />
          
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 text-blue-400 font-bold uppercase tracking-widest text-xs"
              >
                <MapPin size={16} />
                Local Tri-State Advantage
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-tight italic"
              >
                WE AREN'T A <span className="text-blue-500">SILICON VALLEY</span> SUBSCRIPTION FACTORY.
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-zinc-400 text-lg md:text-xl leading-relaxed font-medium"
              >
                We are local tech partners. We look at the exact bottlenecks slowing your business down, and we build custom AI solutions to fix them. If we can't save you time and money, we don't build it.
              </motion.p>

              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                    <ShieldCheck size={20} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-zinc-300">No Waste Policy</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                    <Sparkles size={20} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-zinc-300">Custom Built</span>
                </div>
              </div>
            </div>

            <div className="relative group">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="aspect-video bg-zinc-950 rounded-[2rem] border border-white/10 overflow-hidden relative shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 mix-blend-overlay" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="text-center space-y-2">
                     <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Nexus Core Logic</p>
                     <p className="text-2xl font-black text-white italic tracking-tighter uppercase">Serving NY, NJ, & CT</p>
                   </div>
                </div>
                {/* Visual "HUD" Elements */}
                <div className="absolute top-6 left-6 w-24 h-px bg-white/20" />
                <div className="absolute top-6 left-6 w-px h-24 bg-white/20" />
                <div className="absolute bottom-6 right-6 w-24 h-px bg-white/20" />
                <div className="absolute bottom-6 right-6 w-px h-24 bg-white/20" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
