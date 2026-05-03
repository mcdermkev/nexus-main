"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, Info } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DemoLayoutProps {
  children: React.ReactNode;
  title: string;
  tagline: string;
  description: string;
}

export default function DemoLayout({ children, title, tagline, description }: DemoLayoutProps) {
  const { setViewMode, setActiveDemo } = useStore();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = (e: any) => {
      if (e.target.scrollTop > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    // Capture phase listener to catch scrolls in sub-elements
    window.addEventListener('scroll', handleScroll, true);
    return () => window.removeEventListener('scroll', handleScroll, true);
  }, []);

  return (
    <div className="h-full flex flex-col bg-[#050505]">
      {/* Demo Header */}
      <motion.header 
        initial={false}
        animate={{ 
          height: isScrolled ? '60px' : '80px',
          backgroundColor: isScrolled ? 'rgba(9, 9, 11, 0.9)' : 'rgba(9, 9, 11, 0.5)'
        }}
        className="border-b border-zinc-800 backdrop-blur-md sticky top-0 z-50 flex items-center overflow-hidden transition-colors"
      >
        <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link 
              href="/"
              onClick={() => {
                setActiveDemo(null);
                setViewMode('portfolio');
              }}
              className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
            >
              <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 border border-white/10 transition-all">
                <ArrowLeft size={16} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest hidden md:block">Back</span>
            </Link>

            <div className="flex flex-col">
              <h1 className={cn("font-bold flex items-center gap-2 transition-all", isScrolled ? "text-lg" : "text-xl")}>
                {title}
                <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">Live Demo</span>
              </h1>
              <AnimatePresence>
                {!isScrolled && (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-xs text-zinc-500"
                  >
                    {tagline}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <button className="hidden sm:flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors">
                <Info size={14} />
                Demo Info
             </button>
             <div className="hidden sm:block h-4 w-px bg-zinc-800" />
             <button className={cn("bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition-all flex items-center gap-2", isScrolled ? "px-3 py-1.5 text-[10px]" : "px-4 py-2 text-xs")}>
               Get Started
               <ExternalLink size={12} />
             </button>
          </div>
        </div>
      </motion.header>

      {/* Demo Content */}
      <main className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={title}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

