"use client"

import Link from "next/link"

import * as React from "react"
import { 
  Shield, 
  Zap, 
  Globe, 
  Lock, 
  Cpu, 
  CheckCircle, 
  TrendingUp, 
  AlertTriangle,
  Activity,
  Terminal,
  ShieldCheck,
  ChevronLeft,
  Settings,
  CreditCard,
  Link as LinkIcon
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { useStore } from "@/lib/store"
import { toast } from "sonner"

export default function VibeGuardDemo() {
  const [activeView, setActiveView] = React.useState('dashboard')
  const [isAutoFix, setIsAutoFix] = React.useState(false)
  const [status, setStatus] = React.useState<'OPERATIONAL' | 'CRITICAL' | 'HEALING'>('OPERATIONAL')
  const [incidents, setIncidents] = React.useState([
    {
      id: 1,
      time: "2 mins ago",
      type: "HEAL",
      message: "REASONED: API 500 error in Auth-Shield.",
      details: "ACTION: Rollback & Patch applied. Fixed null pointer exception in payment intent handler.",
      status: "fixed"
    },
    {
      id: 2,
      time: "15 mins ago",
      type: "HEARTBEAT",
      message: "All systems nominal.",
      details: "SIGNAL STRENGTH: 98% • Latency: 12ms",
      status: "fixed"
    }
  ])
  const [thinkingSteps, setThinkingSteps] = React.useState<string[]>([])
  const { setActiveDemo } = useStore()

  const handleTrigger = async (type: string) => {
    setStatus('CRITICAL')
    setThinkingSteps(["Initializing Nexus Sentry log analysis..."])
    
    const steps = [
      "Capturing log stream context at T+0ms...",
      "Analyzing stack trace for root cause patterns...",
      "Cross-referencing against Protected Files...",
      "Generating unified diff for remediation..."
    ]

    for (const step of steps) {
      await new Promise(r => setTimeout(r, 800))
      setThinkingSteps(prev => [...prev, step])
    }

    await new Promise(r => setTimeout(r, 1000))
    
    if (isAutoFix) {
      setStatus('HEALING')
      await new Promise(r => setTimeout(r, 1500))
      setStatus('OPERATIONAL')
      setIncidents(prev => [
        {
          id: Date.now(),
          time: "Just now",
          type: "HEAL",
          message: `AUTONOMOUS FIX: ${type} resolved.`,
          details: "AI initiated a zero-downtime container restart and applied hotfix V2.4.1",
          status: "fixed"
        },
        ...prev
      ])
      toast.success("Autonomous Heal Successful")
    } else {
      setIncidents(prev => [
        {
          id: Date.now(),
          time: "Just now",
          type: "ALERT",
          message: `CRITICAL: ${type} detected.`,
          details: "Awaiting manual approval for AI-proposed patch.",
          status: "pending"
        },
        ...prev
      ])
      toast.error("Critical Anomaly Detected")
    }
    
    setThinkingSteps([])
  }

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden selection:bg-emerald-500/30">
      {/* Sidebar */}
      <aside className="w-72 border-r border-zinc-900 bg-black flex flex-col h-full overflow-hidden">
        <div className="p-6 flex items-center gap-2 font-black text-emerald-500 text-xl border-b border-zinc-900 tracking-tighter">
          <ShieldCheck className="h-6 w-6" />
          VIBE GUARD
          <Badge className="bg-emerald-500/10 text-emerald-500 border-none font-bold text-[8px] px-1.5 h-4">v1.2</Badge>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-8">
            <section>
              <h3 className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4">Command Center</h3>
              <div className="space-y-1">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: Activity },
                  { id: 'connect', label: 'Connect SDK', icon: LinkIcon },
                  { id: 'billing', label: 'Guardian Plan', icon: CreditCard },
                  { id: 'settings', label: 'Security Polices', icon: Settings },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 text-left font-bold text-xs",
                      activeView === item.id 
                        ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" 
                        : "text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-300 border border-transparent"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4">Protected Assets</h3>
              <div className="space-y-2">
                {['Production API', 'Web Core v4', 'Auth Service'].map((asset, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/30 border border-zinc-900">
                    <span className="text-[10px] font-bold text-zinc-400">{asset}</span>
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t border-zinc-900">
          <Link 
            href="/"
            onClick={() => setActiveDemo(null)}
            className="flex w-full items-center justify-center rounded-md text-zinc-600 hover:text-white hover:bg-zinc-900 text-xs font-bold py-2 px-4 transition-colors"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Portfolio
          </Link>
        </div>
      </aside>

      {/* Main View */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Background Atmosphere */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[150px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100" />
        </div>

        <header className="h-20 border-b border-zinc-900/50 bg-black/40 backdrop-blur-2xl flex items-center justify-between px-10 shrink-0 relative z-10">
          <div className="flex items-center gap-6">
            <h2 className="text-2xl font-black tracking-tighter">
              {activeView.toUpperCase()}
            </h2>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800">
              <div className={cn(
                "h-2 w-2 rounded-full",
                status === 'OPERATIONAL' ? "bg-emerald-500" : status === 'HEALING' ? "bg-blue-500" : "bg-rose-500 animate-ping"
              )} />
              <span className="text-[10px] font-black tracking-widest text-zinc-400">
                {status === 'OPERATIONAL' ? 'SYSTEM OPERATIONAL' : status === 'HEALING' ? 'AI HEALING IN PROGRESS' : 'CRITICAL ANOMALY'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="bg-emerald-500/5 border-emerald-500/20 text-emerald-500 font-bold hover:bg-emerald-500/10">
              Live Logs
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-6">
              Deploy Patch
            </Button>
          </div>
        </header>

        <ScrollArea className="flex-1 relative z-10">
          <div className="p-10 max-w-7xl mx-auto space-y-10">
            {activeView === 'dashboard' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left Column: Pulse & Reasoning */}
                <div className="lg:col-span-8 space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      { label: "Build Velocity", value: "128", unit: "Builds/Hr", icon: Activity, trend: "+16%", color: "text-emerald-500" },
                      { label: "Success Rate", value: "98.4%", unit: "12K Success", icon: CheckCircle, trend: "Nominal", color: "text-blue-500" },
                      { label: "Assets Protected", value: "65.2K", unit: "Nodes", icon: Globe, trend: "Active", color: "text-purple-500" },
                    ].map((stat, i) => (
                      <Card key={i} className="bg-zinc-950 border-zinc-900 p-6 flex flex-col justify-between group overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex items-center justify-between relative z-10">
                          <span className="text-[10px] font-black tracking-widest text-zinc-500 uppercase">{stat.label}</span>
                          <stat.icon className={cn("h-4 w-4", stat.color)} />
                        </div>
                        <div className="mt-4 flex items-baseline gap-2 relative z-10">
                          <span className="text-3xl font-black italic">{stat.value}</span>
                          <span className="text-[10px] font-bold text-zinc-600 uppercase">{stat.unit}</span>
                        </div>
                        <div className="mt-4 flex items-center gap-2 relative z-10">
                           <Badge variant="outline" className="text-[8px] font-black border-zinc-800 bg-zinc-900/50 text-zinc-400">
                             {stat.trend}
                           </Badge>
                           <div className="h-1 flex-1 bg-zinc-900 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: '70%' }}
                                className={cn("h-full", stat.color.replace('text', 'bg'))} 
                              />
                           </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  <div className="relative aspect-video rounded-[3rem] bg-zinc-950 border border-zinc-900 shadow-2xl flex items-center justify-center overflow-hidden group">
                    {/* Animated Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
                    
                    {/* The Pulse Orbit */}
                    <div className="relative z-10 flex items-center justify-center">
                      <motion.div 
                        animate={{ 
                          scale: status === 'CRITICAL' ? [1, 1.1, 1] : status === 'HEALING' ? [1, 1.05, 1] : [1, 1.02, 1],
                          opacity: [0.8, 1, 0.8] 
                        }}
                        transition={{ repeat: Infinity, duration: status === 'CRITICAL' ? 0.5 : 3 }}
                        className={cn(
                          "w-64 h-64 rounded-full border-2 flex items-center justify-center relative",
                          status === 'OPERATIONAL' ? "border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.1)]" : 
                          status === 'HEALING' ? "border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.2)]" : 
                          "border-rose-500/50 shadow-[0_0_80px_rgba(244,63,94,0.3)]"
                        )}
                      >
                        <Shield className={cn(
                          "h-20 w-20 transition-colors duration-500",
                          status === 'OPERATIONAL' ? "text-emerald-500" : 
                          status === 'HEALING' ? "text-blue-500" : "text-rose-500"
                        )} />
                        
                        {/* Orbital Nodes */}
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                          className="absolute inset-[-40px] rounded-full border border-zinc-800/50"
                        >
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-zinc-800 rounded-full" />
                        </motion.div>
                        <motion.div 
                          animate={{ rotate: -360 }}
                          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                          className="absolute inset-[-80px] rounded-full border border-zinc-800/30"
                        >
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 bg-emerald-500/40 rounded-full blur-[2px]" />
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Reasoning Overlay */}
                    <AnimatePresence>
                      {thinkingSteps.length > 0 && (
                        <motion.div 
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="absolute bottom-10 right-10 w-80 p-6 rounded-2xl bg-black/80 backdrop-blur-xl border border-zinc-800 shadow-2xl space-y-4 z-20"
                        >
                          <div className="flex items-center gap-2 text-xs font-black text-emerald-500 tracking-widest uppercase">
                            <Terminal className="h-3 w-3" />
                            AI Sentry Analysis
                          </div>
                          <div className="space-y-2">
                            {thinkingSteps.map((step, i) => (
                              <div key={i} className="text-[10px] text-zinc-400 font-bold flex gap-2">
                                <span className="text-emerald-500 shrink-0">→</span>
                                {step}
                              </div>
                            ))}
                            <motion.div 
                              animate={{ opacity: [0, 1, 0] }}
                              transition={{ repeat: Infinity, duration: 0.8 }}
                              className="w-2 h-4 bg-emerald-500/50 inline-block align-middle ml-1"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="bg-zinc-950 border-zinc-900 p-8 space-y-6">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-black tracking-widest text-zinc-500 uppercase">Autonomous Mode</h4>
                        <button 
                          onClick={() => setIsAutoFix(!isAutoFix)}
                          className={cn(
                            "w-12 h-6 rounded-full transition-all relative p-1",
                            isAutoFix ? "bg-emerald-600" : "bg-zinc-800"
                          )}
                        >
                          <motion.div 
                            animate={{ x: isAutoFix ? 24 : 0 }}
                            className="w-4 h-4 bg-white rounded-full shadow-lg"
                          />
                        </button>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                        When active, Nexus AI will automatically reason about and resolve production crashes without requiring manual human approval.
                      </p>
                      <div className="pt-4 border-t border-zinc-900 grid grid-cols-2 gap-4">
                        <Button onClick={() => handleTrigger('DB_TIMEOUT')} disabled={status !== 'OPERATIONAL'} variant="outline" className="text-[10px] h-10 font-bold border-zinc-800 hover:bg-zinc-900">
                          Simulate DB Lag
                        </Button>
                        <Button onClick={() => handleTrigger('API_500')} disabled={status !== 'OPERATIONAL'} variant="outline" className="text-[10px] h-10 font-bold border-zinc-800 hover:bg-rose-500/10 hover:text-rose-500">
                          Trigger API Crash
                        </Button>
                      </div>
                    </Card>

                    <Card className="bg-gradient-to-br from-emerald-600/10 to-blue-600/10 border-emerald-500/10 p-8 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-black tracking-widest text-emerald-400 uppercase mb-4">Security Insights</h4>
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <Zap className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                            <p className="text-[10px] font-bold text-zinc-300">
                              Average Time-to-Resolution: <span className="text-emerald-400 underline decoration-emerald-500/30">14.2s</span> (Industry Avg: 45m)
                            </p>
                          </div>
                          <div className="flex items-start gap-3">
                            <Shield className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                            <p className="text-[10px] font-bold text-zinc-300">
                              4 Protected Files verified in last scan. No unauthorized blips detected.
                            </p>
                          </div>
                        </div>
                      </div>
                      <Button className="w-full mt-6 bg-zinc-950 border border-zinc-800 text-[10px] font-bold h-10 hover:bg-zinc-900">
                        View Detailed Audit
                      </Button>
                    </Card>
                  </div>
                </div>

                {/* Right Column: Incident Feed */}
                <div className="lg:col-span-4 flex flex-col h-full">
                  <Card className="bg-black border-zinc-900 flex-1 flex flex-col min-h-[600px] shadow-2xl">
                    <CardHeader className="border-b border-zinc-900 pb-6">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-black tracking-widest text-zinc-500 uppercase">Live Feed</CardTitle>
                        <Activity className="h-4 w-4 text-emerald-500" />
                      </div>
                    </CardHeader>
                    <ScrollArea className="flex-1">
                      <CardContent className="p-0">
                        {incidents.map((inc, i) => (
                          <div key={inc.id} className={cn(
                            "p-6 border-b border-zinc-900/50 hover:bg-zinc-900/20 transition-colors group relative",
                            i === 0 && status !== 'OPERATIONAL' ? "bg-rose-500/5" : ""
                          )}>
                            <div className="flex items-center justify-between mb-3">
                              <Badge className={cn(
                                "border-none text-[8px] font-black uppercase tracking-tighter h-5 px-1.5",
                                inc.type === 'HEAL' ? "bg-emerald-500/10 text-emerald-500" : 
                                inc.type === 'ALERT' ? "bg-rose-500/10 text-rose-500" : "bg-zinc-800 text-zinc-400"
                              )}>
                                {inc.type}
                              </Badge>
                              <span className="text-[9px] font-bold text-zinc-600">{inc.time}</span>
                            </div>
                            <h5 className="text-xs font-bold mb-1 text-zinc-200">{inc.message}</h5>
                            <p className="text-[10px] text-zinc-500 leading-relaxed line-clamp-2 italic">
                              {inc.details}
                            </p>
                            {inc.status === 'pending' && (
                              <div className="mt-4 grid grid-cols-2 gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                <Button size="sm" className="bg-emerald-600 h-7 text-[9px] font-bold">Approve Fix</Button>
                                <Button size="sm" variant="outline" className="border-zinc-800 h-7 text-[9px] font-bold">Archive</Button>
                              </div>
                            )}
                          </div>
                        ))}
                      </CardContent>
                    </ScrollArea>
                    <CardFooter className="border-t border-zinc-900 p-6 flex justify-center bg-zinc-950/30">
                      <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">End of stream • Monitoring 24/7</p>
                    </CardFooter>
                  </Card>
                </div>
              </div>
            ) : (
              <div className="h-[600px] flex flex-col items-center justify-center space-y-8">
                <div className="p-10 rounded-full bg-emerald-500/5 border border-emerald-500/10 text-emerald-500 animate-pulse">
                  <ShieldCheck className="h-16 w-16" />
                </div>
                <div className="text-center space-y-4">
                  <h3 className="text-4xl font-black tracking-tighter italic">Enterprise Resilience Suite</h3>
                  <p className="text-zinc-500 max-w-lg mx-auto leading-relaxed text-sm font-medium">
                    This module is currently being synchronized with our global build sentries. 
                    Explore the <span className="text-emerald-500 font-bold">Command Center Dashboard</span> to see real-time autonomous healing.
                  </p>
                </div>
                <Button 
                  onClick={() => setActiveView('dashboard')}
                  className="bg-white text-black hover:bg-zinc-200 font-black px-12 py-7 rounded-3xl text-base shadow-2xl shadow-emerald-500/10"
                >
                  Enter Command Center
                </Button>
              </div>
            )}
          </div>
        </ScrollArea>
      </main>
    </div>
  )
}
