"use client"

import Link from "next/link"

import React, { useState, useEffect } from "react"
import { 
  Users, 
  Target, 
  Zap, 
  BarChart3, 
  MousePointer2, 
  Clock,
  Sparkles,
  ArrowRight,
  Database,
  Upload,
  TrendingUp,
  LayoutDashboard,
  Mail,
  ChevronLeft,
  MessageSquare,
  Search,
  CheckCircle2,
  AlertCircle
} from "lucide-react"
import { motion, AnimatePresence, useAnimation } from "framer-motion"
import { usePersonaStore } from "@/lib/demos/persona-forge/stores"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis 
} from "recharts"
import { useStore } from "@/lib/store"

export default function PersonaForgeDemo() {
  const { 
    customers, 
    personas, 
    campaigns, 
    isProcessing, 
    activeTab, 
    setActiveTab, 
    loadSamples,
    selectedPersonaId,
    setSelectedPersonaId,
    addCampaign,
    setPersonas
  } = usePersonaStore()
  const { setActiveDemo } = useStore()
  const [isSynthesizing, setIsSynthesizing] = React.useState(false)
  const [showAssistant, setShowAssistant] = React.useState(false)
  const [assistantMessage, setAssistantMessage] = React.useState("")
  const [segmentsKPI, setSegmentsKPI] = React.useState(0)

  React.useEffect(() => {
    if (customers.length === 0) {
      loadSamples()
    }
  }, [])

  const [isInsightScanning, setIsInsightScanning] = useState(false)
  const [dynamicInsights, setDynamicInsights] = useState([
    { id: 1, type: 'High Value', color: 'text-amber-500', title: 'High Value Opportunity', content: 'Your "Tech Enthusiast" segment is showing a 22% interest spike in sustainability. Recommend shifting campaign creative to highlight eco-friendly specs.' },
    { id: 2, type: 'Channel', color: 'text-purple-400', title: 'Channel Optimization', content: 'Instagram CTR has dropped for "Mindful Martha". AI suggests pivoting to high-value email sequences with long-form storytelling.' }
  ])
  const [showRefinement, setShowRefinement] = useState(false)
  const [refinement, setRefinement] = useState({ engagement: 50, recency: 50 })
  const [isAssistantOpen, setIsAssistantOpen] = useState(false)
  const [preLoadedCreative, setPreLoadedCreative] = useState<string | null>(null)

  const activePersona = personas.find(p => p.id === selectedPersonaId)

  const stats = [
    { label: "Total Customers", value: customers.length || 0, icon: Users, color: "text-blue-400" },
    { label: "AI Segments", value: segmentsKPI > 0 ? segmentsKPI : (personas.length || 0), icon: Target, color: "text-amber-400" },
    { label: "Content Generated", value: campaigns.length || 0, icon: Sparkles, color: "text-purple-400" },
    { label: "Avg. Conversion Uplift", value: "+32%", icon: TrendingUp, color: "text-emerald-400" },
  ]

  const chartData = [
    { name: "Week 1", revenue: 4000, uplift: 2400 },
    { name: "Week 2", revenue: 3000, uplift: 3398 },
    { name: "Week 3", revenue: 2000, uplift: 4800 },
    { name: "Week 4", revenue: 2780, uplift: 5908 },
    { name: "Week 5", revenue: 1890, uplift: 6800 },
    { name: "Week 6", revenue: 2390, uplift: 7800 },
    { name: "Week 7", revenue: 3490, uplift: 9300 },
  ]

  return (
    <div className="flex h-screen bg-[#0c0c0c] text-white overflow-hidden selection:bg-amber-500/30">
      {/* Sidebar */}
      <aside className="w-72 border-r border-zinc-800 bg-zinc-950 flex flex-col h-full overflow-hidden">
        <div className="p-6 flex items-center gap-2 font-black text-amber-500 text-2xl border-b border-zinc-800 tracking-tighter">
          <Target className="h-7 w-7" />
          PersonaForge
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-8">
            <section>
              <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Marketing Suite</h3>
              <div className="space-y-1">
                {[
                  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
                  { id: 'data', label: 'Customer Data', icon: Database },
                  { id: 'personas', label: 'AI Personas', icon: Target },
                  { id: 'campaigns', label: 'Campaign Engine', icon: Mail },
                  { id: 'chat', label: 'Strategy AI', icon: MessageSquare },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 text-left font-bold text-xs",
                      activeTab === item.id 
                        ? "bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-lg shadow-amber-500/5" 
                        : "text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300 border border-transparent"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Core Segments</h3>
              <div className="space-y-2">
                {personas.map(persona => (
                  <button
                    key={persona.id}
                    onClick={() => {
                      setSelectedPersonaId(persona.id)
                      setActiveTab('personas')
                    }}
                    className={cn(
                      "w-full p-3 rounded-xl border transition-all text-left group",
                      selectedPersonaId === persona.id 
                        ? "bg-zinc-900 border-zinc-700" 
                        : "bg-transparent border-transparent hover:bg-zinc-900/50"
                    )}
                  >
                    <p className={cn(
                      "text-xs font-bold transition-colors",
                      selectedPersonaId === persona.id ? "text-white" : "text-zinc-400"
                    )}>{persona.name}</p>
                    <p className="text-[9px] text-zinc-600 font-medium mt-0.5 uppercase tracking-tighter">
                      ${(persona.revenueContribution / 1000).toFixed(0)}k Revenue • {persona.segmentSize} users
                    </p>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t border-zinc-800">
          <Link 
            href="/"
            onClick={() => setActiveDemo(null)}
            className="flex w-full items-center justify-center rounded-md text-zinc-500 hover:text-white hover:bg-zinc-900 text-xs font-bold py-2 px-4 transition-colors"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Portfolio
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#050505] relative">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-600/5 rounded-full blur-[120px] pointer-events-none" />
        
        <header className="h-16 border-b border-zinc-800/50 bg-zinc-950/40 backdrop-blur-xl flex items-center justify-between px-8 shrink-0 relative z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold tracking-tight">Marketing Intelligence</h2>
            <Badge className="bg-amber-500/10 text-amber-500 border-none font-bold text-[10px] uppercase">Enterprise Layer</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setActiveTab('data')}
              className="border-zinc-800 text-zinc-400 hover:bg-zinc-900 font-bold"
            >
              <Upload className="h-4 w-4 mr-2" /> Import Data
            </Button>
            <Button 
              size="sm" 
              onClick={() => {
                setIsInsightScanning(true)
                setTimeout(() => {
                  setIsInsightScanning(false)
                  setDynamicInsights(prev => [
                    { 
                      id: Date.now(), 
                      type: 'New Segment', 
                      color: 'text-emerald-400', 
                      title: 'NEW: High-intent cart abandoners', 
                      content: 'Identified in the Mindful Martha segment. Projected recovery value: $12,400.' 
                    },
                    ...prev
                  ])
                  toast.success("Insights Refreshed", {
                    description: "AI identified a new opportunity in the re-engagement layer."
                  })
                }, 1500)
              }}
              className="bg-amber-500 hover:bg-amber-600 text-black font-bold"
            >
              Generate Insights
            </Button>
          </div>
        </header>

        <ScrollArea className="flex-1 relative z-10">
          <div className="p-8 max-w-7xl mx-auto space-y-10">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' ? (
                <motion.div
                  key="dashboard-view"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-10"
                >
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                      <Card key={`dashboard-stat-${i}`} className="bg-zinc-900/40 border-zinc-800/50 group hover:border-amber-500/30 transition-all duration-500 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{stat.label}</CardDescription>
                            <stat.icon className={cn("h-4 w-4", stat.color)} />
                          </div>
                          <CardTitle className="text-3xl font-black">{stat.value}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 mt-1">
                            <TrendingUp className="h-3 w-3" />
                            <span>+14.2% vs last month</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Personas Preview */}
                    <div className="lg:col-span-8 space-y-8">
                      <Card className="bg-zinc-900/20 border-zinc-800/50">
                        <CardHeader className="flex flex-row items-center justify-between">
                          <div>
                            <CardTitle className="text-lg">AI Persona Architecture</CardTitle>
                            <CardDescription className="text-xs text-zinc-500">Synthesized from {customers.length} customer records</CardDescription>
                          </div>
                           <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => setShowRefinement(true)}
                            className="text-amber-500 text-xs font-bold hover:bg-amber-500/10"
                          >
                            Refine Segments
                          </Button>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {personas.slice(0, 4).map(p => {
                            // Task 2: Live-update numbers based on refinement
                            const adjustedSize = Math.floor(p.segmentSize * (1 + (refinement.engagement - 50) / 100))
                            return (
                              <div 
                                key={`dashboard-persona-${p.id}`}
                                onClick={() => {
                                  setSelectedPersonaId(p.id)
                                  setPreLoadedCreative(p.id === 'p2' ? "Generate an ethical tech awareness campaign for Mindful Martha" : `Generate a high-performance productivity campaign for ${p.name}`)
                                  setActiveTab('campaigns')
                                }}
                                className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/30 cursor-pointer transition-all group"
                              >
                                <div className="flex items-center justify-between mb-3">
                                  <Badge className="bg-amber-500/10 text-amber-500 border-none text-[9px] font-bold uppercase tracking-tighter">
                                    {adjustedSize} Customers
                                  </Badge>
                                  <ArrowRight className="h-3 w-3 text-zinc-700 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
                                </div>
                                <h4 className="font-bold text-sm mb-1">{p.name}</h4>
                                <p className="text-[10px] text-zinc-500 line-clamp-2 leading-relaxed">{p.description}</p>
                              </div>
                            )
                          })}
                        </CardContent>
                      </Card>

                      <Card className="bg-zinc-900/20 border-zinc-800/50 overflow-hidden">
                        <CardHeader>
                          <CardTitle className="text-lg">Revenue Uplift Projection</CardTitle>
                          <CardDescription className="text-xs text-zinc-500">Predicted performance of AI-personalized campaigns</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[300px] pr-8">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                              <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} tick={{fill: '#52525b'}} />
                              <YAxis fontSize={10} tickLine={false} axisLine={false} tick={{fill: '#52525b'}} />
                              <Tooltip 
                                contentStyle={{ backgroundColor: '#09090b', borderRadius: '12px', border: '1px solid #27272a', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}
                                itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
                              />
                              <Line type="monotone" dataKey="uplift" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                              <Line type="monotone" dataKey="revenue" stroke="#27272a" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                            </LineChart>
                          </ResponsiveContainer>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Right Panel */}
                    <div className="lg:col-span-4 space-y-8">
                      <Card className="bg-zinc-900/40 border-zinc-800/50 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                          <Zap className="h-32 w-32 text-amber-500" />
                        </div>
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-amber-500" />
                            Dynamic Insights
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 relative z-10">
                          {dynamicInsights.map((insight) => (
                            <div key={insight.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 group/card overflow-hidden relative">
                              <p className={cn("text-[10px] font-bold uppercase tracking-widest", insight.color)}>{insight.type}</p>
                              <p className="text-xs text-zinc-400 leading-relaxed">{insight.content}</p>
                              {insight.id === 1 && (
                                <Button 
                                  variant="link" 
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setPreLoadedCreative('Sustainability Campaign for Tech Enthusiasts')
                                    setSelectedPersonaId('p1')
                                    setActiveTab('campaigns')
                                    toast.success("Creative Forging Initialized", {
                                      description: "Auto-loading sustainability assets for the Tech Enthusiast segment."
                                    })
                                  }}
                                  className="p-0 h-auto text-amber-500 text-[10px] font-bold group"
                                >
                                  Auto-Generate Creative <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-all" />
                                </Button>
                              )}
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      <Card className="bg-gradient-to-br from-amber-600 to-orange-700 border-none p-8 flex flex-col justify-center relative overflow-hidden group shadow-2xl shadow-amber-900/20">
                        <div className="absolute -bottom-8 -right-8 p-4 opacity-10 group-hover:scale-125 transition-transform duration-1000 rotate-12">
                          <Target className="h-48 w-48" />
                        </div>
                        <div className="relative z-10">
                          <h3 className="text-2xl font-black mb-3 italic tracking-tighter">Scale Your ROI</h3>
                          <p className="text-amber-100 text-xs mb-6 leading-relaxed opacity-90 font-medium">
                            Ready to implement this level of personalization in your own tech stack? Let's build a custom marketing engine together.
                          </p>
                          <Button className="bg-white text-amber-700 hover:bg-zinc-100 font-black px-8 py-6 rounded-2xl text-sm shadow-xl shadow-amber-950/20">
                            Book Strategic Audit
                          </Button>
                        </div>
                      </Card>
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === 'campaigns' ? (
                <CampaignEngineView 
                  key="campaigns-view"
                  activePersona={activePersona} 
                  addCampaign={addCampaign}
                  campaignCount={campaigns.length}
                  initialPrompt={preLoadedCreative}
                />
              ) : activeTab === 'chat' ? (
                <StrategyConsultantView 
                  key="strategy-chat-view" 
                  onPushVariants={(prompt) => {
                    setActiveTab('campaigns')
                    setPreLoadedCreative(prompt)
                  }}
                />
              ) : activeTab === 'personas' ? (
                <PersonaProfileView 
                  key="persona-profile-view"
                  activePersona={activePersona}
                  onSendCampaign={(customPrompt) => {
                    setActiveTab('campaigns')
                    setPreLoadedCreative(customPrompt || `Generate a conversion-optimized campaign for ${activePersona?.name || 'Martha'}`)
                  }}
                />
              ) : activeTab === 'data' ? (
                <CustomerDataView 
                  key="customer-data-view"
                  isSynthesizing={isSynthesizing}
                  onUpload={() => {
                    setIsSynthesizing(true)
                    setTimeout(() => {
                      setIsSynthesizing(false)
                      setActiveTab('dashboard')
                      let count = personas.length
                      const target = count + 2
                      const interval = setInterval(() => {
                        count++
                        setSegmentsKPI(count)
                        if (count === target) {
                          clearInterval(interval)
                          toast.success("Synthesis Complete", {
                            description: `New clusters identified. Segment library expanded to ${target} personas.`,
                          })
                        }
                      }, 400)
                    }, 4000)
                  }}
                />
              ) : null}
            </AnimatePresence>
          </div>
        </ScrollArea>

        {/* Overlays & Modals moved outside ScrollArea for full interactivity */}
        <AnimatePresence>
          {isInsightScanning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[100] bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center space-y-4"
            >
              <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
              <p className="text-amber-500 font-black uppercase tracking-widest text-xs">Scanning for Revenue Gaps...</p>
            </motion.div>
          )}

          {showRefinement && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[210] w-full max-w-sm glass-morphism p-10 rounded-[3rem] border border-amber-500/30 shadow-[0_0_100px_rgba(245,158,11,0.15)]"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="font-black text-lg uppercase tracking-tight italic">Refine Segments</h3>
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Global Calibration</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setShowRefinement(false)} className="rounded-full hover:bg-white/5">
                  <ChevronLeft className="h-4 w-4 rotate-90" />
                </Button>
              </div>
              <div className="space-y-10">
                <div className="space-y-5">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-zinc-500">Engagement Strictness</span>
                    <span className="text-amber-500">{refinement.engagement}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" max="100" 
                    value={refinement.engagement}
                    onChange={(e) => setRefinement(prev => ({ ...prev, engagement: parseInt(e.target.value) }))}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500" 
                  />
                </div>
                <div className="space-y-5">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-zinc-500">Purchase Recency</span>
                    <span className="text-amber-500">{refinement.recency} Days</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" max="180" 
                    value={refinement.recency}
                    onChange={(e) => setRefinement(prev => ({ ...prev, recency: parseInt(e.target.value) }))}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500" 
                  />
                </div>
                <Button 
                  onClick={() => {
                    setShowRefinement(false)
                    toast.success("Segments Calibrated", {
                      description: "AI Persona models updated with new strictness parameters."
                    })
                  }}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-black font-black py-7 rounded-2xl uppercase tracking-widest text-xs shadow-xl shadow-amber-900/20"
                >
                  Apply Calibration
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Task 4: Assistant */}
        <div className="fixed bottom-8 right-8 z-[200]">
          <AnimatePresence>
            {isAssistantOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 20, y: 20, transformOrigin: 'bottom right' }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, x: 20, y: 20 }}
                className="absolute bottom-20 right-0 w-96 glass-morphism rounded-[2.5rem] border border-amber-500/30 shadow-2xl overflow-hidden"
              >
                <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-black">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <Sparkles size={16} />
                    </div>
                    <span className="font-black text-sm uppercase tracking-widest">Nexus Strategy AI</span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setIsAssistantOpen(false)} className="text-black/60 hover:text-black">×</Button>
                </div>
                <div className="p-8 space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
                        <Sparkles size={16} className="text-black" />
                      </div>
                      <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-sm font-medium text-zinc-300 leading-relaxed">
                        I’ve identified a <span className="text-amber-500 font-bold">15% revenue leakage</span> in your re-engagement flow. Should I draft a recovery sequence for <span className="text-white font-bold">Mindful Martha</span>?
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      onClick={() => {
                        setSelectedPersonaId('p2')
                        setPreLoadedCreative("Generate a 15% revenue recovery sequence for Mindful Martha")
                        setActiveTab('campaigns')
                        setIsAssistantOpen(false)
                        toast.success("Drafting Sequence", { description: "Initializing re-engagement model for Martha." })
                      }}
                      className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-[10px] font-black uppercase"
                    >
                      Draft Sequence
                    </Button>
                    <Button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-[10px] font-black uppercase">Analyze Leak</Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsAssistantOpen(!isAssistantOpen)}
            className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center shadow-2xl shadow-amber-900/40 relative group"
          >
            <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-110 transition-transform duration-500" />
            <Sparkles className="text-black h-8 w-8 relative z-10" />
          </motion.button>
        </div>
      </main>
    </div>
  )
}

function StrategyConsultantView({ onPushVariants }: { onPushVariants: (prompt: string) => void }) {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: 'Welcome to the Strategy Desk. I am monitoring 4 active segments. I noticed a 12% drop in open rates for the Tech Enthusiast segment this week. Would you like me to run a diagnostic, or do you want to build a new segment?' 
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [typingLabel, setTypingLabel] = useState('Analyzing Data...')
  const [inputValue, setInputValue] = useState('')
  const [activeChips, setActiveChips] = useState([
    'Diagnose Tech Enthusiast drop-off',
    'Forecast Q3 Revenue based on segments',
    'Find new high-value clusters'
  ])

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return

    const newMessages = [...messages, { role: 'user', content: text }]
    setMessages(newMessages)
    setInputValue('')
    
    // Remove chip if it matches the text
    setActiveChips(prev => prev.filter(c => c !== text))

    if (text.includes('Diagnose')) {
      setTypingLabel('Analyzing Data...')
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: 'Diagnostic Complete: The subject lines are fatiguing. I recommend switching from feature-based urgency to exclusivity-based hooks. Shall I generate new A/B tests?' 
        }])
        setActiveChips(['Yes, generate variants', 'No, not right now'])
      }, 1500)
    } else if (text.toLowerCase().includes('yes') || text.includes('generate variants')) {
      setTypingLabel('Forging Variants...')
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          type: 'variants',
          content: 'Variants generated for Tech Enthusiast segment:\n\nVariant A (Exclusivity): "Only 50 units remaining for early-adopter access."\nVariant B (Status): "Upgrade your workstation to the new enterprise standard."' 
        }])
        setActiveChips([])
      }, 2000)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-[calc(100vh-12rem)] flex flex-col bg-zinc-950/50 border border-zinc-800/50 rounded-[3rem] overflow-hidden shadow-2xl relative"
    >
      {/* Header */}
      <div className="p-6 border-b border-zinc-800 bg-zinc-900/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="font-black text-sm uppercase tracking-widest italic">Nexus Strategy Consultant</h3>
            <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Monitoring Real-Time Signals
            </p>
          </div>
        </div>
        <Badge variant="outline" className="border-zinc-700 text-zinc-500 text-[10px] font-bold uppercase py-1">
          Chief Marketing Officer Mode
        </Badge>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-4 max-w-[80%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                msg.role === 'assistant' ? "bg-amber-500 text-black" : "bg-zinc-800 text-white"
              )}>
                {msg.role === 'assistant' ? <Sparkles size={14} /> : <Users size={14} />}
              </div>
              <div className={cn(
                "p-6 rounded-[2rem] text-sm font-medium leading-relaxed shadow-lg",
                msg.role === 'assistant' 
                  ? "bg-zinc-900 border border-zinc-800 text-zinc-300" 
                  : "bg-amber-500 text-black font-bold"
              )}>
                <div className="whitespace-pre-line">{msg.content}</div>
                {msg.type === 'variants' && (
                  <Button 
                    onClick={() => onPushVariants('Generate A/B test campaign for Tech Enthusiasts. A: Exclusivity focus, B: Status focus.')}
                    className="mt-6 w-full bg-white text-black font-black uppercase text-[10px] py-4 rounded-xl hover:bg-zinc-200"
                  >
                    Push Variants to Campaign Engine
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex gap-4 max-w-[80%]">
              <div className="w-8 h-8 rounded-full bg-amber-500 text-black flex items-center justify-center shrink-0">
                <Sparkles size={14} />
              </div>
              <div className="p-6 rounded-[2rem] bg-zinc-900 border border-zinc-800 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" />
                </div>
                <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest animate-pulse">{typingLabel}</p>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-8 border-t border-zinc-800 bg-zinc-900/20 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex flex-wrap gap-3">
            {activeChips.map(chip => (
              <button
                key={chip}
                onClick={() => handleSendMessage(chip)}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:bg-amber-500/10 hover:border-amber-500/30 hover:text-amber-500 transition-all"
              >
                {chip}
              </button>
            ))}
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity rounded-3xl" />
            <div className="relative flex gap-4">
              <Input 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder="Ask the Strategy AI anything..."
                className="flex-1 bg-zinc-950 border-zinc-800 h-14 rounded-2xl px-6 focus:border-amber-500 transition-colors"
              />
              <Button 
                onClick={() => handleSendMessage(inputValue)}
                className="h-14 w-14 rounded-2xl bg-amber-500 hover:bg-amber-600 text-black shadow-xl shadow-amber-500/20"
              >
                <ArrowRight size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function PersonaProfileView({ activePersona, onSendCampaign }: { activePersona: any, onSendCampaign: (prompt?: string) => void }) {
  // Use Martha as default if none selected
  const persona = activePersona || { 
    id: 'p2', 
    name: 'Mindful Martha', 
    description: 'Eco-conscious urban professional prioritizing ethical sourcing and quality over price.',
    segmentSize: 3100
  }

  const isTom = persona.id === 'p1'

  const radarData = isTom ? [
    { subject: 'X (Twitter)', A: 95, fullMark: 100 },
    { subject: 'LinkedIn', A: 90, fullMark: 100 },
    { subject: 'YouTube', A: 60, fullMark: 100 },
    { subject: 'GitHub', A: 85, fullMark: 100 },
    { subject: 'Reddit', A: 80, fullMark: 100 },
    { subject: 'Email', A: 50, fullMark: 100 },
  ] : [
    { subject: 'Email', A: 90, fullMark: 100 },
    { subject: 'Instagram', A: 85, fullMark: 100 },
    { subject: 'Search', A: 70, fullMark: 100 },
    { subject: 'Facebook', A: 30, fullMark: 100 },
    { subject: 'LinkedIn', A: 50, fullMark: 100 },
    { subject: 'TikTok', A: 40, fullMark: 100 },
  ]

  const activities = isTom ? [
    { time: '2m ago', event: 'Read blog post: Automating Workflows with AI', icon: Sparkles, type: 'content' },
    { time: '15m ago', event: 'Abandoned Cart: High-Tactile Mechanical Keyboard', icon: Target, type: 'intent' },
    { time: '1h ago', event: 'Watched 80% of Product Video: The Ultimate Workstation', icon: MousePointer2, type: 'content' },
    { time: '4h ago', event: 'Comparison Searched: MX Master 3S vs Generic', icon: Search, type: 'search' },
  ] : [
    { time: '2m ago', event: 'Browsed Eco-Friendly Packaging page for 4m 12s', icon: MousePointer2, type: 'content' },
    { time: '1h ago', event: 'Engaged with "Ethics in Tech" blog post', icon: CheckCircle2, type: 'content' },
    { time: '5h ago', event: 'Added "Biodegradable Laptop Sleeve" to cart', icon: Target, type: 'intent' },
    { time: '1d ago', event: 'Clicked Instagram Ad for Sustainable Materials', icon: MousePointer2, type: 'intent' },
  ]

  const kpis = isTom ? { clv: '$6,200', loyalty: 'Platinum', retention: '88%' } : { clv: '$4,850', loyalty: 'Gold', retention: '92%' }
  const demographics = isTom ? { age: '35-45', income: '$120k+', location: 'Suburban' } : { age: '28-35', income: '$80k+', location: 'Urban' }
  const psychographics = isTom ? ['Early Adopter', 'High-Spec Focus', 'Productivity Obsessed'] : ['Sustainability', 'Ethical Sourcing', 'Low Friction']

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h2 className="text-4xl font-black tracking-tighter italic uppercase">{persona.name}</h2>
          <p className="text-zinc-500 font-medium max-w-lg">{persona.description}</p>
        </div>
        <Button 
          onClick={onSendCampaign}
          className="bg-amber-500 hover:bg-amber-600 text-black font-black px-8 py-7 rounded-2xl shadow-xl shadow-amber-500/10 uppercase tracking-widest text-xs"
        >
          Send Campaign to Segment
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Identity */}
        <div className="lg:col-span-5 space-y-8">
          <Card className="bg-zinc-900/40 border-zinc-800 overflow-hidden relative group">
             <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             <CardContent className="p-10 flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 p-1 mb-6">
                  <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-amber-500/20 blur-xl animate-pulse" />
                    <Sparkles className="h-12 w-12 text-amber-500 relative z-10" />
                  </div>
                </div>
                <Badge className="bg-amber-500/10 text-amber-500 border-none px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                  High-Value Segment
                </Badge>
                <div className="grid grid-cols-3 gap-8 w-full mt-6 pt-6 border-t border-zinc-800">
                  <div>
                    <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">CLV</p>
                    <p className="text-lg font-black text-white">{kpis.clv}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Loyalty</p>
                    <p className="text-lg font-black text-amber-500">{kpis.loyalty}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Retention</p>
                    <p className="text-lg font-black text-white">{kpis.retention}</p>
                  </div>
                </div>
             </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-6">
            <Card className="bg-zinc-900/20 border-zinc-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Demographics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-zinc-400">Age Range</span>
                  <span className="text-xs font-bold">{demographics.age}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-zinc-400">Income</span>
                  <span className="text-xs font-bold">{demographics.income}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-zinc-400">Location</span>
                  <span className="text-xs font-bold">{demographics.location}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900/20 border-zinc-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Psychographics</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {psychographics.map(tag => (
                  <Badge key={tag} variant="outline" className="text-[8px] border-zinc-700 bg-zinc-900/50">{tag}</Badge>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column: Action Engine */}
        <div className="lg:col-span-7 space-y-8">
          <Card className="bg-zinc-900/20 border-zinc-800 h-[350px]">
            <CardHeader>
              <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Channel Preference Radar</CardTitle>
            </CardHeader>
            <CardContent className="h-full pb-14">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#27272a" />
                  <PolarAngleAxis dataKey="subject" stroke="#71717a" fontSize={10} fontWeight="bold" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Martha"
                    dataKey="A"
                    stroke="#f59e0b"
                    fill="#f59e0b"
                    fillOpacity={0.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/20 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Recent Behavioral Activity</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-zinc-800">
                {activities.map((activity, i) => (
                  <div 
                    key={i} 
                    onClick={() => {
                      if (isTom && activity.event.includes('Abandoned Cart')) {
                        onSendCampaign('Generate an abandoned cart recovery sequence for Tech Enthusiast Tom regarding the Mechanical Keyboard. Emphasize productivity gains.')
                      } else {
                        onSendCampaign()
                      }
                    }}
                    className={cn(
                      "flex items-center gap-4 p-5 hover:bg-white/5 transition-colors group cursor-pointer relative",
                      activity.type === 'intent' ? "bg-amber-500/5" : ""
                    )}
                  >
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                      <activity.icon size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-zinc-300 group-hover:text-amber-500 transition-colors">{activity.event}</p>
                      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{activity.time}</p>
                    </div>
                    {activity.type === 'intent' && (
                       <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-6 top-1/2 -translate-y-1/2 bg-amber-500 text-black text-[8px] font-black uppercase px-2 py-1 rounded-full shadow-lg">
                         Generate Retargeting
                       </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}

function CampaignEngineView({ activePersona, addCampaign, campaignCount, initialPrompt }: { activePersona: any, addCampaign: any, campaignCount: number, initialPrompt?: string | null }) {
  const [goalPrompt, setGoalPrompt] = useState(initialPrompt || '')
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showPreviews, setShowPreviews] = useState(false)
  const [isAdvancedGenerated, setIsAdvancedGenerated] = useState(false)

  useEffect(() => {
    if (initialPrompt) {
      setGoalPrompt(initialPrompt)
      // Auto-execution for recovery or specific campaigns
      if (initialPrompt.toLowerCase().includes('recovery') || initialPrompt.toLowerCase().includes('sustainability')) {
        setTimeout(() => handleGenerate(), 100)
      }
    }
  }, [initialPrompt])

  const handleGenerate = () => {
    setIsGenerating(true)
    setProgress(0)
    setShowPreviews(false)
    setIsAdvancedGenerated(false)

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsGenerating(false)
            setShowPreviews(true)
            if (goalPrompt.toLowerCase().includes('hibernat') || goalPrompt.toLowerCase().includes('recovery')) {
              setIsAdvancedGenerated(true)
            }
            addCampaign({
              id: `c-${Date.now()}`,
              personaId: activePersona?.id,
              type: 'Multi-Channel',
              title: `${activePersona?.name} Launch`,
              status: 'Draft'
            })
          }, 500)
          return 100
        }
        return prev + 5
      })
    }, 100)
  }

  const getPreviews = () => {
    if (goalPrompt.toLowerCase().includes('recovery')) {
      return {
        email: "We miss you, Martha. Here is 15% off your next ethical purchase.",
        social: "Restoring the balance has never been easier. Use code RECOVER15 for a mindful discount. #MindfulMartha",
        web: "A Special Gift for Your Return"
      }
    }
    if (activePersona?.id === 'p1') {
      return {
        email: "Your productivity is about to peak.",
        social: "Level up your workflow. The future of productivity is here. #EarlyAdopter #Nexus",
        web: "The Ultimate Engineering Workstation"
      }
    }
    return {
      email: "Balance, Restored. Discover Mindful Living.",
      social: "Sustainable choices for a better tomorrow. Join the movement. #MindfulMartha #Nexus",
      web: "Ethical Tech for a Balanced Life"
    }
  }

  const previews = getPreviews()

  const forecastData = [
    { name: 'Day 1', baseline: 10, forecast: 15 },
    { name: 'Day 3', baseline: 12, forecast: 22 },
    { name: 'Day 5', baseline: 11, forecast: 35 },
    { name: 'Day 7', baseline: 14, forecast: 48 },
    { name: 'Day 10', baseline: 13, forecast: 62 },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tighter uppercase italic">The Content Factory</h2>
          <p className="text-zinc-500 font-medium">Generating hyper-personalized creative for <span className="text-amber-500">{activePersona?.name || "Target Segment"}</span></p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Active Engine</p>
            <p className="text-xs font-black text-amber-500">GEMINI 1.5 PRO</p>
          </div>
          <div className="h-10 w-px bg-zinc-800" />
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating || !goalPrompt}
            className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black font-black px-8 py-6 rounded-2xl shadow-xl shadow-amber-900/20 active:scale-95 transition-all"
          >
            {isGenerating ? "Synthesizing..." : "Generate Multi-Channel Campaign"}
            <Sparkles className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute inset-0 bg-amber-500/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        <textarea
          value={goalPrompt}
          onChange={(e) => setGoalPrompt(e.target.value)}
          placeholder="What is your goal for this segment? (e.g. Re-engage hibernating customers with a 20% discount)"
          className="w-full h-24 bg-zinc-950 border border-zinc-800 rounded-2xl p-6 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 transition-all relative z-10 font-medium"
        />
      </div>

      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-8 rounded-[2rem] bg-zinc-900/40 border border-amber-500/20 space-y-4"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-bold text-amber-500">Synthesizing Creative...</span>
              <span className="text-xs font-black text-zinc-500">{progress}%</span>
            </div>
            <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-amber-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isAdvancedGenerated && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Email Sequence Card */}
          <Card className="bg-zinc-900/40 border-zinc-800/50 hover:border-amber-500/30 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-2 text-blue-400 mb-2">
                <Mail size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Email Sequence</span>
              </div>
              <CardTitle className="text-lg">3-Step Automated Drip</CardTitle>
              <CardDescription className="text-xs">Optimized for re-engagement</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-900">
                <p className="text-[9px] font-black text-zinc-500 uppercase mb-1">Step 1: The Hook</p>
                <p className="text-xs font-bold italic text-zinc-300">"We've missed you. Here's a 20% gift inside."</p>
              </div>
              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-900">
                <p className="text-[9px] font-black text-zinc-500 uppercase mb-1">Step 2: Urgency</p>
                <p className="text-xs font-bold italic text-zinc-300">"Your exclusive discount expires in 48 hours."</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500">
                <CheckCircle2 size={12} />
                <span>Subject Line Optimized with Gemini 1.5</span>
              </div>
            </CardContent>
          </Card>

          {/* A/B Test Card */}
          <Card className="bg-zinc-900/40 border-zinc-800/50 hover:border-purple-500/30 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-2 text-purple-400 mb-2">
                <Target size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">A/B Test Idea</span>
              </div>
              <CardTitle className="text-lg">Dynamic Copy Test</CardTitle>
              <CardDescription className="text-xs">Testing conversion triggers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-zinc-500">Version A</span>
                  <span className="text-amber-500">Urgency-focused</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-amber-500/20" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-zinc-500">Version B</span>
                  <span className="text-purple-500">Benefit-focused</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-purple-500/20" />
                </div>
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed font-medium">
                Our model predicts Benefit-focused copy will outperform for the 'Hibernator' segment by 12%.
              </p>
            </CardContent>
          </Card>

          {/* Performance Forecast */}
          <Card className="bg-zinc-900/40 border-zinc-800/50 hover:border-emerald-500/30 transition-colors relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader>
              <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <TrendingUp size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Performance Forecast</span>
              </div>
              <CardTitle className="text-lg">+28% Revenue Uplift</CardTitle>
              <CardDescription className="text-xs">Estimated based on segment historicals</CardDescription>
            </CardHeader>
            <CardContent className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#09090b', borderRadius: '12px', border: '1px solid #27272a' }}
                    itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="baseline" fill="#27272a" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="forecast" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {!isAdvancedGenerated && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Preview */}
          <Card className={cn(
            "bg-zinc-900/20 border-zinc-800/50 overflow-hidden transition-all duration-700",
            showPreviews ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            <CardHeader className="border-b border-zinc-800/50 pb-3">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <CardTitle className="text-xs uppercase tracking-widest font-black">Email Blast</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Subject Line</p>
                  <p className="text-sm font-bold text-white italic">"{previews.email}"</p>
                </div>
                <div className="h-24 bg-zinc-950 rounded-xl border border-zinc-900 p-3">
                  <div className="w-full h-2 bg-zinc-900 rounded-full mb-2 opacity-50" />
                  <div className="w-3/4 h-2 bg-zinc-900 rounded-full mb-2 opacity-30" />
                  <div className="w-1/2 h-2 bg-zinc-900 rounded-full opacity-20" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Preview */}
          <Card className={cn(
            "bg-zinc-900/20 border-zinc-800/50 overflow-hidden transition-all duration-700 delay-100",
            showPreviews ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            <CardHeader className="border-b border-zinc-800/50 pb-3">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-500" />
                <CardTitle className="text-xs uppercase tracking-widest font-black">Social Feed</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Copy Segment</p>
                  <p className="text-sm font-bold text-zinc-300 leading-relaxed leading-tight">
                    {previews.social}
                  </p>
                </div>
                <div className="h-24 bg-zinc-950 rounded-xl border border-zinc-900 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10" />
                  <div className="absolute bottom-3 left-3 right-3 h-1 bg-white/20 rounded-full" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Web Hero Preview */}
          <Card className={cn(
            "bg-zinc-900/20 border-zinc-800/50 overflow-hidden transition-all duration-700 delay-200",
            showPreviews ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            <CardHeader className="border-b border-zinc-800/50 pb-3">
              <div className="flex items-center gap-2">
                <MousePointer2 className="h-4 w-4 text-pink-500" />
                <CardTitle className="text-xs uppercase tracking-widest font-black">Web Hero</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Headline Swap</p>
                  <p className="text-xl font-black text-white tracking-tighter uppercase leading-none">
                    {previews.web}
                  </p>
                </div>
                <div className="h-24 bg-zinc-950 rounded-xl border border-zinc-900 p-4 flex flex-col justify-end">
                  <div className="w-12 h-4 bg-amber-500 rounded-md shadow-lg shadow-amber-500/20" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </motion.div>
  )
}

function CustomerDataView({ isSynthesizing, onUpload }: { isSynthesizing: boolean, onUpload: () => void }) {
  return (
    <div className="h-full flex flex-col items-center justify-center space-y-12 min-h-[500px]">
      <AnimatePresence mode="wait">
        {!isSynthesizing ? (
          <motion.div
            key="upload-zone"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="w-full max-w-2xl"
          >
            <div 
              onClick={onUpload}
              className="group relative cursor-pointer"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
              <div className="relative p-12 rounded-[2.5rem] bg-zinc-900 border-2 border-dashed border-zinc-800 group-hover:border-amber-500/50 flex flex-col items-center justify-center text-center space-y-6 transition-all">
                <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                  <Upload size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black tracking-tight uppercase italic">Upload Customer CSV</h3>
                  <p className="text-zinc-500 max-w-sm mx-auto text-sm font-medium">
                    Drop your raw transaction data here. PersonaForge will autonomously synthesize deep behavioral segments.
                  </p>
                </div>
                <Badge variant="outline" className="border-zinc-800 text-zinc-500 px-4 py-1">Supports .csv, .xlsx up to 50MB</Badge>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="synthesis-zone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center space-y-12"
          >
            {/* Radar Animation */}
            <div className="relative w-64 h-64">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-amber-500/20"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-32 bg-gradient-to-b from-amber-500 to-transparent origin-bottom shadow-[0_0_20px_rgba(245,158,11,0.5)]" />
              </motion.div>
              
              <div className="absolute inset-0 rounded-full border border-amber-500/10" />
              <div className="absolute inset-8 rounded-full border border-amber-500/10" />
              <div className="absolute inset-16 rounded-full border border-amber-500/10" />
              <div className="absolute inset-24 rounded-full border border-amber-500/10" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <Target size={48} className="text-amber-500 animate-pulse" />
              </div>

              {/* Data Points */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`radar-dot-${i}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0], 
                    scale: [0, 1, 0.5],
                    x: Math.cos(i) * 100,
                    y: Math.sin(i) * 100
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 2, 
                    delay: i * 0.2,
                    ease: "easeInOut"
                  }}
                  className="absolute left-1/2 top-1/2 w-2 h-2 bg-amber-400 rounded-full blur-[2px]"
                />
              ))}
            </div>
            
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black tracking-tight uppercase animate-pulse text-amber-500">Scanning Architecture...</h3>
              <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-[10px]">Processing 42,810 Data Points</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
