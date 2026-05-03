"use client";

import { InsightFlowSidebar } from "./Sidebar";
import { InsightFlowCSVUpload } from "../dashboard/CSVUpload";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { ChevronLeft } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function InsightFlowDashboardLayout({ children }: DashboardLayoutProps) {
  const { setActiveDemo } = useStore();

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden selection:bg-indigo-500/30">
      <InsightFlowSidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-sm font-bold tracking-widest uppercase text-zinc-400 hidden md:block">
              InsightFlow <span className="text-indigo-500">Analytics</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            <InsightFlowCSVUpload />
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg shadow-indigo-900/20">
              Book Consulting
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-hidden bg-[#050505]">
          {children}
        </main>
        
        <footer className="h-8 border-t border-zinc-800 bg-zinc-950 flex items-center justify-between px-6 shrink-0">
          <p className="text-[10px] text-zinc-600 font-bold tracking-widest uppercase">
            Proof of Concept — Engineered by Nexus AI Solutions
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[8px] border-zinc-800 text-zinc-700 bg-transparent">v1.2 — Generative Mock Active</Badge>
          </div>
        </footer>
      </div>
    </div>
  );
}
