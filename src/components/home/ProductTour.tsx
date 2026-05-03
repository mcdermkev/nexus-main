"use client";

import React, { useEffect, useMemo, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { 
  ChevronRight, 
  ChevronLeft, 
  X, 
  Sparkles,
  Bot,
  Rocket,
  Zap,
  MousePointer2,
  Layers,
  BarChart3,
  Target,
  Globe
} from 'lucide-react';

import type { PersonalizationData } from '@/lib/personalization';

interface ProductTourProps {
  personalization: PersonalizationData | null;
}

export default function ProductTour({ personalization }: ProductTourProps) {
  const { 
    isTourActive, 
    setIsTourActive, 
    tourStep, 
    setTourStep, 
    setViewMode,
    setActiveDemo,
    setIsGuideOpen,
    setSelectedSolutionId
  } = useStore();

  const [dimensions, setDimensions] = useState({ width: 560, height: 400 });
  const [isResizing, setIsResizing] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    
    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = cardRef.current?.offsetWidth || 560;
    const startHeight = cardRef.current?.offsetHeight || 400;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const newWidth = Math.max(400, Math.min(900, startWidth + (moveEvent.clientX - startX)));
      const newHeight = Math.max(300, Math.min(700, startHeight + (moveEvent.clientY - startY)));
      setDimensions({ width: newWidth, height: newHeight });
    };

    const onMouseUp = () => {
      setIsResizing(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const tourSteps = useMemo(() => {
    const company = personalization?.company || "Nexus Client";
    
    const baseSteps = [
      {
        id: 'welcome',
        title: `HOW ${company.toUpperCase()} WINS`,
        description: "Let's explore the bespoke autonomous architectures we've designed for your specific operations.",
        icon: <Bot className="w-6 h-6 text-blue-400" />,
        viewMode: 'portfolio',
        activeDemo: null,
        isGuideOpen: false,
        selectedId: null
      },
      {
        id: 'methodology',
        title: 'OUR METHODOLOGY',
        description: "Everything starts with our 3-Pillar Autonomous Framework: Context, Reason, and Action.",
        icon: <Layers className="w-6 h-6 text-purple-400" />,
        viewMode: 'methodology',
        activeDemo: null,
        isGuideOpen: false,
        selectedId: null,
        target: 'tour-methodology-header'
      },
    ];

    const products = [
      { id: 'support-forge', title: 'SupportForge', icon: <Zap className="w-6 h-6 text-cyan-400" /> },
      { id: 'insight-flow', title: 'InsightFlow', icon: <Rocket className="w-6 h-6 text-purple-400" /> },
      { id: 'process-pilot', title: 'ProcessPilot', icon: <Sparkles className="w-6 h-6 text-emerald-400" /> },
      { id: 'talent-flow', title: 'TalentFlow', icon: <MousePointer2 className="w-6 h-6 text-orange-400" /> },
      { id: 'persona-forge', title: 'PersonaForge', icon: <Sparkles className="w-6 h-6 text-pink-400" /> },
      { id: 'nexus-crm', title: 'Nexus OS CRM', icon: <Globe className="w-6 h-6 text-blue-400" /> }
    ];

    const solutionSteps: any[] = [];
    products.forEach(p => {
      const pData = personalization?.tourSteps[p.id];
      
      solutionSteps.push({
        id: `${p.id}-guide`,
        title: `${p.title.toUpperCase()} GUIDE`,
        description: pData ? pData.steps[0] : `Explore the core capabilities of ${p.title} and how it handles complex business logic.`,
        icon: p.icon,
        viewMode: 'portfolio',
        activeDemo: null,
        isGuideOpen: true,
        selectedId: p.id,
        target: `tour-${p.id}`
      });

      solutionSteps.push({
        id: `${p.id}-demo`,
        title: `${p.title.toUpperCase()} IN ACTION`,
        description: pData ? pData.steps.slice(1).join(' ') : `Watch as ${p.title} autonomously processes requests and syncs data in real-time.`,
        icon: <PlayCircle className="w-6 h-6 text-white" />,
        viewMode: 'demo',
        activeDemo: p.id,
        isGuideOpen: false,
        selectedId: p.id
      });
    });

    const finalSteps = [
      {
        id: 'analysis',
        title: 'STRATEGIC ANALYSIS',
        description: `Our deep-dive into ${company}'s industry bottlenecks and projected annual ROI.`,
        icon: <BarChart3 className="w-6 h-6 text-blue-500" />,
        viewMode: 'analysis',
        activeDemo: null,
        isGuideOpen: false,
        selectedId: null,
        target: 'tour-analysis-header'
      },
      {
        id: 'pricing',
        title: 'INVESTMENT TIERS',
        description: "Value-based pricing designed for rapid deployment and sustainable ROI.",
        icon: <Target className="w-6 h-6 text-emerald-500" />,
        viewMode: 'pricing',
        activeDemo: null,
        isGuideOpen: false,
        selectedId: null,
        target: 'tour-pricing-header'
      },
      {
        id: 'conclusion',
        title: 'READY FOR VELOCITY?',
        description: "Deploy your bespoke autonomous architecture in under 4 weeks.",
        icon: <Bot className="w-6 h-6 text-blue-400" />,
        viewMode: 'portfolio',
        activeDemo: null,
        isGuideOpen: false,
        selectedId: null
      }
    ];

    return [...baseSteps, ...solutionSteps, ...finalSteps];
  }, [personalization]);

  useEffect(() => {
    if (!isTourActive) return;

    const currentStep = tourSteps[tourStep];
    if (currentStep) {
      setViewMode(currentStep.viewMode as any);
      setActiveDemo(currentStep.activeDemo);
      setIsGuideOpen(currentStep.isGuideOpen);
      setSelectedSolutionId(currentStep.selectedId);
      
      if (currentStep.target) {
        const element = document.getElementById(currentStep.target);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 300);
        }
      }
    }
  }, [tourStep, isTourActive, tourSteps, setViewMode, setActiveDemo, setIsGuideOpen, setSelectedSolutionId]);

  if (!isTourActive) return null;

  const currentStep = tourSteps[tourStep];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] pointer-events-none flex items-end justify-center p-8">
        <motion.div
          ref={cardRef}
          drag
          dragMomentum={false}
          dragElastic={0}
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          style={{ width: dimensions.width, height: dimensions.height }}
          className="pointer-events-auto glass-morphism rounded-[2.5rem] border border-white/10 p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] relative overflow-hidden flex flex-col cursor-move active:cursor-grabbing"
        >
          {/* Resize Handle */}
          <div 
            className="absolute bottom-0 right-0 w-8 h-8 cursor-nwse-resize z-[110] flex items-center justify-center group/resize"
            onMouseDown={handleResizeStart}
          >
            <div className="w-4 h-1 bg-white/20 rounded-full rotate-[135deg] translate-x-1 translate-y-1 group-hover/resize:bg-blue-500 transition-colors" />
            <div className="w-2 h-1 bg-white/20 rounded-full rotate-[135deg] translate-x-2 translate-y-2 group-hover/resize:bg-blue-500 transition-colors" />
          </div>

          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
            <motion.div 
              className="h-full bg-blue-500"
              initial={{ width: 0 }}
              animate={{ width: `${((tourStep + 1) / tourSteps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-6 right-6 text-zinc-500 hover:text-white pointer-events-auto z-20"
            onClick={() => setIsTourActive(false)}
          >
            <X className="w-5 h-5" />
          </Button>

          {/* Animated Content Wrapper */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tourStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col min-h-0"
            >
              <div className="flex items-center gap-6 mb-8 shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 shadow-inner">
                  {currentStep.icon}
                </div>
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-blue-400 font-black mb-2">
                    NEXUS GUIDED TOUR • STEP {tourStep + 1}
                  </p>
                  <h3 className="text-2xl font-black text-white leading-tight tracking-tighter uppercase italic">
                    {currentStep.title}
                  </h3>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <p className="text-zinc-400 text-lg leading-relaxed mb-6 font-medium">
                  {currentStep.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between gap-4 mt-8 shrink-0 relative z-20">
            <div className="flex gap-3">
              {tourStep > 0 && (
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="w-14 h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 pointer-events-auto"
                  onClick={() => setTourStep(tourStep - 1)}
                >
                  <ChevronLeft className="w-6 h-6" />
                </Button>
              )}
            </div>
            
            <Button 
              className="flex-1 h-14 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-sm hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center gap-3 shadow-xl shadow-white/5 group pointer-events-auto"
              onClick={() => {
                if (tourStep < tourSteps.length - 1) {
                  setTourStep(tourStep + 1);
                } else {
                  setIsTourActive(false);
                  setTourStep(0);
                  setViewMode('portfolio');
                  setActiveDemo(null);
                  setIsGuideOpen(false);
                }
              }}
            >
              {tourStep === tourSteps.length - 1 ? 'Complete Ecosystem' : 'Proceed to Next Step'}
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function PlayCircle({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" />
    </svg>
  );
}
