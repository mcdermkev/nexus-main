"use client"

import Link from "next/link"

import * as React from 'react'
import { 
  Users, 
  Briefcase, 
  TrendingUp, 
  Clock, 
  ChevronRight,
  UserPlus,
  Search,
  FileText,
  CheckCircle2,
  AlertCircle,
  Plus,
  Loader2,
  LayoutDashboard,
  MessageSquare,
  Sparkles,
  ChevronLeft,
  Rocket,
  Archive,
  Calendar,
  Download,
  RefreshCcw,
  ShieldCheck
} from 'lucide-react'
import { motion, AnimatePresence } from "framer-motion"
import { useTalentStore } from '@/lib/demos/talent-flow/stores'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { useStore } from '@/lib/store'
import { toast } from 'sonner'

export default function TalentFlowDemo() {
  const { 
    viewMode, 
    setViewMode, 
    jobs, 
    candidates, 
    activeJobId, 
    setActiveJob,
    activeCandidateId,
    setActiveCandidate,
    loadSamples,
    isLoading,
    addCandidate,
    archiveCandidate,
    updateCandidateStatus,
    hoursSaved,
    incrementHoursSaved,
    archivedCandidates,
    isIngesting,
    ingestionText,
    pipelineCount,
    startIngestion,
    setIngestionText,
    completeIngestion,
    incrementPipeline,
    incrementRoles,
    roleCount
  } = useTalentStore()
  const { setActiveDemo } = useStore()
  const [isRoadmapLoading, setIsRoadmapLoading] = React.useState(false)
  const [showRoadmapModal, setShowRoadmapModal] = React.useState(false)
  const [isScheduling, setIsScheduling] = React.useState(false)
  const [warpingId, setWarpingId] = React.useState<string | null>(null)
  const [isForging, setIsForging] = React.useState(false)
  const [isRefining, setIsRefining] = React.useState(false)
  const [isTakingDown, setIsTakingDown] = React.useState(false)
  const [generatedJD, setGeneratedJD] = React.useState<string | null>(null)
  const [activeRoles, setActiveRoles] = React.useState([
    { id: 'role-ai', label: 'Senior AI Engineer', count: 12 },
    { id: 'role-design', label: 'Senior Designer', count: 8 },
  ])
  const [chatInput, setChatInput] = React.useState('')
  const [isTyping, setIsTyping] = React.useState(false)
  const [isEmailSent, setIsEmailSent] = React.useState(false)
  const [chatMessages, setChatMessages] = React.useState<{role: 'user' | 'assistant', content: string, hasEmail?: boolean}[]>([
    { 
      role: 'assistant', 
      content: "Hello! I've analyzed your current pipeline for Senior AI Engineer. Sarah Chen is your strongest match, but she hasn't responded to the initial outreach. Should I draft a follow-up or move to the next candidate?" 
    }
  ])
  const [roleTitle, setRoleTitle] = React.useState('')
  const [requirements, setRequirements] = React.useState('')
  const [sprintTasks, setSprintTasks] = React.useState([
    { id: 1, title: 'Finalize JD: MLOps Architect', type: 'Generation', status: 'Pending', column: 'To Do' },
    { id: 2, title: 'Screening: Alex Rivera', type: 'Technical', status: 'Scheduled', column: 'To Do' },
    { id: 3, title: 'Technical Screener: Sarah Chen', type: 'Grounding', status: 'Running', column: 'In Progress' },
    { id: 4, title: 'Market Salary Benchmarking', type: 'Intelligence', status: 'Simulating', column: 'In Progress' },
    { id: 5, title: 'Provision Equipment: Jordan Lee', type: 'Ops', status: 'Success', column: 'Completed' },
    { id: 6, title: 'Draft Offer: Samantha Wu', type: 'Legal', status: 'Review', column: 'Completed' }
  ])
  const [isSprintAnimating, setIsSprintAnimating] = React.useState(false)

  React.useEffect(() => {
    if (viewMode === 'sprint' && !isSprintAnimating) {
      const timer = setTimeout(() => {
        setIsSprintAnimating(true)
        
        // Completion Magic: Move Sarah Chen to Completed
        setSprintTasks(prev => prev.map(task => 
          task.id === 3 ? { ...task, column: 'Completed', status: 'Success' } : task
        ))

        // Small delay for the next action magic
        setTimeout(() => {
          // Next Action Magic: Move MLOps JD to In Progress
          setSprintTasks(prev => prev.map(task => 
            task.id === 1 ? { ...task, column: 'In Progress', status: 'Running' } : task
          ))
        }, 800)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [viewMode])

  React.useEffect(() => {
    if (jobs.length === 0) {
      loadSamples()
    }
  }, [])

  const activeJob = jobs.find(j => j.id === activeJobId)
  const activeCandidate = candidates.find(c => c.id === activeCandidateId)

  const onFileUpload = async () => {
    // We'll bypass the real file picker for the demo to ensure instant "wow" factor
    startIngestion()
    
    const stages = [
      'Extracting: System Architecture...',
      'Verifying: Vertex AI Certification...',
      'Calculating Semantic Match...',
      'Grounding against Nexus KB...',
      'Finalizing Match Intelligence...'
    ]
    
    for (let i = 0; i < stages.length; i++) {
      setIngestionText(stages[i])
      await new Promise(r => setTimeout(r, 500))
    }

    const newMatches = [
      {
        id: 'new-1',
        name: 'Elena Rodriguez',
        email: 'elena.r@ml-ops.io',
        experience: 8,
        education: 'M.S. Artificial Intelligence, Stanford',
        skills: ['Vertex AI', 'Kubernetes', 'Python', 'TensorFlow'],
        summary: 'Expert in scaling LLM infrastructure and MLOps pipelines.',
        matchScore: 94,
        matchExplanation: 'Exceptional match. Elena has direct experience with Vertex AI architecture and high-scale production deployments.',
        strengths: ['Vertex AI Master', 'Scalability Expert', 'Team Lead Experience'],
        redFlags: [],
        cultureFit: 'High',
        status: 'screened' as const,
        isNew: true
      },
      {
        id: 'new-2',
        name: 'Marcus Thorne',
        email: 'm.thorne@tech-cloud.com',
        experience: 6,
        education: 'B.S. Computer Science, MIT',
        skills: ['Python', 'Docker', 'Google Cloud', 'PyTorch'],
        summary: 'Senior Backend Engineer specializing in cloud-native AI services.',
        matchScore: 91,
        matchExplanation: 'Strong technical background with deep Google Cloud expertise. Fits the Senior AI Engineer profile perfectly.',
        strengths: ['Cloud Native', 'Fast Learner', 'Clean Code'],
        redFlags: [],
        cultureFit: 'Medium',
        status: 'screened' as const,
        isNew: true
      },
      {
        id: 'new-3',
        name: 'Sarah Kim',
        email: 'skim@ai-solutions.net',
        experience: 5,
        education: 'Ph.D. Computer Science, CMU',
        skills: ['Machine Learning', 'Java', 'Vertex AI', 'SQL'],
        summary: 'Research-oriented engineer with practical deployment experience.',
        matchScore: 88,
        matchExplanation: 'High academic pedigree with strong practical skills in Vertex AI. Very high growth potential.',
        strengths: ['Theoretical Depth', 'ML Research', 'Analytical Mind'],
        redFlags: [],
        cultureFit: 'High',
        status: 'screened' as const,
        isNew: true
      }
    ]

    completeIngestion(newMatches as any)
    incrementPipeline(50)
    incrementHoursSaved(12)
    toast.success("Successfully ingested and analyzed 50 resumes")
  }

  const handleBuildRoadmap = async () => {
    setIsRoadmapLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setIsRoadmapLoading(false)
    setShowRoadmapModal(true)
  }

  const handleSchedule = async (id: string, name: string) => {
    setIsScheduling(true)
    await new Promise(r => setTimeout(r, 1500))
    updateCandidateStatus(id, 'interviewed')
    incrementHoursSaved(2)
    setIsScheduling(false)
    toast.success(`AI Agent scheduled technical interview for ${name}`)
  }

  const handleArchive = async (id: string) => {
    setWarpingId(id)
    await new Promise(r => setTimeout(r, 800))
    archiveCandidate(id)
    incrementHoursSaved(0.5)
    setWarpingId(null)
    setActiveCandidate(null)
    toast.success("Candidate archived to Auditable Trail")
  }

  const handleGenerateJD = async () => {
    setIsForging(true)
    setGeneratedJD(null)
    await new Promise(r => setTimeout(r, 1500))
    setIsForging(false)
    
    const title = roleTitle || 'Senior Backend Engineer'
    const reqs = requirements || 'Go, Kubernetes, AWS'
    const lowerTitle = title.toLowerCase()

    // Dynamic extraction of years from requirements
    const yearsMatch = reqs.match(/(\d+\+?\s*years)/i)
    const experienceLevel = yearsMatch ? yearsMatch[1] : '5+ years'
    const filteredReqs = reqs.replace(/(\d+\+?\s*years)/i, '').replace(/^,\s*|,\s*$/g, '').trim()

    let template = ""
    if (lowerTitle.includes('sale') || lowerTitle.includes('account')) {
      template = `
**The Role**
We are seeking a high-performing **${title}** to drive revenue growth and expand our market presence. You will be responsible for managing the full sales cycle and building lasting client relationships.

**What You'll Do**
- Identify and close new business opportunities within targeted accounts.
- Develop and execute strategic territory plans.
- Utilize CRM tools to track pipeline and forecast revenue accurately.

**What You Bring**
- ${experienceLevel} of experience in enterprise software sales.
- Proven track record of meeting or exceeding quotas.
- Strong negotiation and communication skills with experience in **${filteredReqs || 'B2B Sales'}**.

**Why Us**
Join a fast-paced sales team with an uncapped commission structure and world-class product support.
      `
    } else if (lowerTitle.includes('design') || lowerTitle.includes('ui') || lowerTitle.includes('ux')) {
      template = `
**The Role**
We are looking for a **${title}** to lead our product design initiatives. You will be responsible for creating intuitive user experiences and maintaining our design system.

**What You'll Do**
- Design high-fidelity interfaces and prototypes in **Figma**.
- Conduct user research and translate insights into actionable design improvements.
- Maintain and evolve the company-wide design system.

**What You Bring**
- ${experienceLevel} of experience in product design or UI/UX.
- Mastery of design tools with a focus on **${filteredReqs || 'Design Systems'}**.
- Portfolio showcasing clean, accessible, and user-centric designs.

**Why Us**
Work at a design-driven company where your creative vision directly shapes the product roadmap.
      `
    } else {
      template = `
**The Role**
We are looking for a **${title}** to join our core platform team. You will be responsible for designing and implementing high-scale systems and pipelines.

**What You'll Do**
- Architect and deploy production-grade applications.
- Optimize system performance and scalability using **${filteredReqs.split(',')[0] || 'Modern Tech'}**.
- Collaborate with product teams to ground AI insights in business logic.

**What You Bring**
- ${experienceLevel} of software engineering experience.
- Deep expertise in **${filteredReqs || 'Cloud Infrastructure'}**.
- A passion for building bias-free, ethical AI systems.

**Why Us**
Join a team that is redefining the future of intelligence. We offer competitive compensation, a remote-first culture, and the opportunity to work on the cutting edge.
      `
    }

    setGeneratedJD(template.trim())
    toast.success("Job Description forged and bias-verified")
  }

  const handleRefine = async () => {
    setIsRefining(true)
    await new Promise(r => setTimeout(r, 1000))
    if (generatedJD) {
      setGeneratedJD(generatedJD + "\n\n*Updated for startup tone: Leaner, punchier, and outcome-focused.*")
    }
    setIsRefining(false)
    toast.info("Tone refined for startup environment")
  }

  const handlePublish = () => {
    toast.success("Success: JD Published to Active Roles", {
      className: "bg-emerald-500 text-white border-none font-bold"
    })
    
    // Add new role to activeRoles state
    if (roleTitle) {
      setActiveRoles(prev => [
        ...prev,
        { id: `role-${Date.now()}`, label: roleTitle, count: 0 }
      ])
    }
    
    incrementRoles(1)
    incrementPipeline(1)
    setRoleTitle('')
    setRequirements('')
    setGeneratedJD(null)
    setViewMode('dashboard')
  }

  const handleTakedown = async () => {
    setIsTakingDown(true)
    await new Promise(r => setTimeout(r, 2000))
    setIsTakingDown(false)
    if (activeJobId) {
      setActiveRoles(prev => prev.filter(r => r.id !== activeJobId))
    }
    incrementRoles(-1)
    toast.success("Requisition Terminated: Data archived to audit trail", {
      className: "bg-zinc-900 text-white border border-zinc-800 font-bold"
    })
    setViewMode('dashboard')
  }

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return
    
    const userMsg = chatInput
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setChatInput('')
    setIsTyping(true)

    // Simulate AI response
    await new Promise(r => setTimeout(r, 1500))
    setIsTyping(false)

    if (userMsg.toLowerCase().includes('yes') || userMsg.toLowerCase().includes('follow-up')) {
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Here is a personalized follow-up based on her GitHub activity. I noticed she's been active in the open-source LLM space recently.",
        hasEmail: true 
      }])
    } else {
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Understood. I'll hold on that for now. Is there anything else you'd like me to assist with?" 
      }])
    }
  }

  const handleApproveEmail = async () => {
    setIsEmailSent(true)
    await new Promise(r => setTimeout(r, 1000))
    setChatMessages(prev => [...prev, { 
      role: 'assistant', 
      content: "Follow-up dispatched via Gmail. I will notify you the moment she replies. Shall we review Alex Rivera in the meantime?" 
    }])
  }

  const getOptimizationTips = () => {
    const title = roleTitle.toLowerCase()
    if (title.includes('design') || title.includes('ui') || title.includes('ux')) {
      return [
        "Figma expertise is currently trending for designers.",
        "Include a link to your portfolio for 5x more clicks.",
        "Market rate for this role is $130k-$160k."
      ]
    }
    if (title.includes('sale')) {
      return [
        "Highlight uncapped commission structures.",
        "Mention specific target markets (EMEA/APAC).",
        "Current sales cycles are averaging 45 days."
      ]
    }
    if (title.includes('market')) {
      return [
        "Focus on brand storytelling and voice.",
        "Include social media engagement metrics.",
        "Content conversion rates are up 15% this quarter."
      ]
    }
    return [
      "Highlight 'Remote-First' for 3x more applicants.",
      "Nexus detected a 22% skill gap in DevOps.",
      "Market rate for this role is $165k-$190k."
    ]
  }

  return (
    <div className="flex h-screen bg-[#09090b] text-white overflow-hidden selection:bg-blue-500/30">
      {/* Sidebar */}
      <aside className="w-72 border-r border-zinc-800 bg-zinc-950 flex flex-col h-full overflow-hidden">
        <div className="p-6 flex items-center gap-2 font-bold text-blue-400 text-xl border-b border-zinc-800">
          <Sparkles className="h-6 w-6" />
          TalentFlow
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-8">
            <section>
              <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Core Workflow</h3>
              <div className="space-y-1">
                {[
                  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
                  { id: 'resume-screener', label: 'AI Screener', icon: Users },
                  { id: 'job-generator', label: 'JD Forge', icon: Briefcase },
                  { id: 'assistant', label: 'Recruiting AI', icon: MessageSquare },
                  { id: 'sprint', label: 'Active Sprint', icon: Rocket },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setViewMode(item.id as any)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 text-left font-bold text-xs",
                      viewMode === item.id 
                        ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" 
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
              <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Enterprise Storage</h3>
              <div 
                onClick={() => setViewMode('archive')}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer group",
                  viewMode === 'archive' 
                    ? "bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-900/20" 
                    : "border-zinc-800 bg-zinc-900/20 hover:border-blue-500/50"
                )}
              >
                <div className={cn(
                  "h-8 w-8 rounded-lg flex items-center justify-center transition-colors",
                  viewMode === 'archive' ? "bg-white/20 text-white" : "bg-zinc-950 text-zinc-500 group-hover:text-blue-400"
                )}>
                  <Archive className="h-4 w-4" />
                </div>
                <div>
                  <p className={cn(
                    "text-[10px] font-bold transition-colors",
                    viewMode === 'archive' ? "text-white" : "text-zinc-400"
                  )}>Processed Archive</p>
                  <p className={cn(
                    "text-[9px] font-bold",
                    viewMode === 'archive' ? "text-blue-200" : "text-zinc-600"
                  )}>{archivedCandidates.length} CANDIDATES</p>
                </div>
              </div>
            </section>
          </div>
        </ScrollArea>
        
            <section>
              <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Active Roles</h3>
              <div className="space-y-1">
                {activeRoles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => {
                      setActiveJob(role.id)
                      setViewMode('command-center')
                    }}
                    className={cn(
                      "w-full flex items-center justify-between p-2 rounded-lg transition-colors group",
                      activeJobId === role.id && viewMode === 'command-center' ? "bg-blue-600/10 border border-blue-500/20" : "hover:bg-zinc-900"
                    )}
                  >
                    <span className={cn(
                      "text-xs font-medium transition-colors",
                      activeJobId === role.id && viewMode === 'command-center' ? "text-blue-400" : "text-zinc-400 group-hover:text-blue-400"
                    )}>{role.label}</span>
                    <Badge variant="secondary" className="text-[8px] bg-zinc-900 text-zinc-500 border-zinc-800">{role.count}</Badge>
                  </button>
                ))}
                {activeRoles.length === 0 && (
                  <p className="text-[10px] text-zinc-600 italic px-2">No active roles</p>
                )}
              </div>
            </section>

            <div className="pt-4 border-t border-zinc-800">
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

      {/* Main View */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#020203] relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
        
        <header className="h-16 border-b border-zinc-800/50 bg-zinc-950/20 backdrop-blur-md flex items-center justify-between px-8 shrink-0 relative z-10">
          <h2 className="text-xl font-bold tracking-tight">
            {viewMode === 'dashboard' ? 'Talent Intelligence' : 
             viewMode === 'resume-screener' ? 'AI Resumé Screening' : 
             viewMode === 'job-generator' ? 'JD Forge' : 
             viewMode === 'sprint' ? 'Hiring Sprint' : 
             viewMode === 'archive' ? 'Enterprise Archive' : 'Recruiting Assistant'}
          </h2>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="bg-blue-500/5 border-blue-500/20 text-blue-400 font-bold px-3">
              Nexus Recruitment v2.4
            </Badge>
          </div>
        </header>

        <ScrollArea className="flex-1 relative z-10">
          <div className="p-8 max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {viewMode === 'dashboard' && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { label: 'Time Saved', value: `${hoursSaved} Hours`, desc: 'Auto-screening performance', icon: Clock, color: 'text-blue-400' },
                      { label: 'Avg. Match', value: '76.4%', desc: 'Candidate quality index', icon: TrendingUp, color: 'text-emerald-400' },
                      { label: 'Active Pipeline', value: `${pipelineCount} Candidates`, desc: `Across ${roleCount} active role${roleCount > 1 ? 's' : ''}`, icon: Users, color: 'text-purple-400' },
                    ].map((stat, i) => (
                      <Card 
                        key={i} 
                        onClick={stat.label === 'Active Pipeline' ? () => setViewMode('command-center') : undefined}
                        className={cn(
                          "bg-zinc-900/40 border-zinc-800/50 backdrop-blur-sm group hover:border-blue-500/30 transition-all duration-500",
                          stat.label === 'Active Pipeline' && "cursor-pointer hover:bg-blue-500/5"
                        )}
                      >
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{stat.label}</CardDescription>
                            <stat.icon className={cn("h-4 w-4", stat.color)} />
                          </div>
                          <CardTitle className="text-3xl font-extrabold">{stat.value}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-[10px] text-zinc-500 font-medium">{stat.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card className="bg-zinc-900/40 border-zinc-800/50">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">Active Recruiting Context</CardTitle>
                          <CardDescription className="text-[10px] uppercase font-bold text-zinc-500">Across {roleCount} active role{roleCount > 1 ? 's' : ''}</CardDescription>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-blue-400 text-xs font-bold hover:bg-blue-500/10"
                          onClick={() => setViewMode('resume-screener')}
                        >
                          View Pipeline
                        </Button>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {candidates.slice(0, 3).map(candidate => (
                          <motion.div 
                            key={candidate.id}
                            layoutId={candidate.id}
                            animate={warpingId === candidate.id ? {
                              scale: [1, 0.8, 0],
                              x: [0, -300],
                              y: [0, 400],
                              opacity: [1, 1, 0],
                            } : {}}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            className="flex items-center justify-between p-4 rounded-2xl bg-zinc-950 border border-zinc-800/50 hover:border-blue-500/30 transition-all group"
                          >
                            <div className="flex items-center gap-4">
                              <Avatar className="h-10 w-10 border border-zinc-800 shadow-xl">
                                <AvatarFallback className="bg-blue-500/10 text-blue-400 font-bold text-xs">
                                  {candidate.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="text-sm font-bold">{candidate.name}</p>
                                <div className="flex items-center gap-2">
                                  <p className="text-[10px] text-zinc-500 font-medium">Match: {candidate.matchScore}%</p>
                                  {candidate.status === 'interviewed' && (
                                    <Badge className="h-3 text-[7px] bg-blue-500/10 text-blue-400 border-blue-500/20 px-1 font-bold">SCHEDULED</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            <Button 
                              size="sm" 
                              onClick={() => setActiveCandidate(candidate.id)}
                              className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-8 text-[10px] opacity-0 group-hover:opacity-100 transition-all"
                            >
                              Review
                            </Button>
                          </motion.div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-blue-600/20 to-indigo-900/20 border-blue-500/20 p-8 flex flex-col justify-center relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <Users className="h-48 w-48" />
                      </div>
                      <div className="relative z-10">
                        <h3 className="text-2xl font-extrabold mb-3 italic">Scaling a High-Growth Team?</h3>
                        <p className="text-zinc-400 text-sm mb-6 leading-relaxed max-w-sm">
                          Our "Talent-as-a-Service" model combines Nexus AI with our expert human recruiters to build your dream team 3x faster.
                        </p>
                        <Button 
                          onClick={handleBuildRoadmap}
                          disabled={isRoadmapLoading}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 shadow-xl shadow-blue-900/20 min-w-[180px]"
                        >
                          {isRoadmapLoading ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Generating Strategy...
                            </>
                          ) : "Build Your Roadmap"}
                        </Button>
                      </div>
                    </Card>
                  </div>

                  {/* Right Slide-out Panel for Overview Review */}
                  <AnimatePresence>
                    {activeCandidate && (
                      <motion.div 
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 w-[450px] bg-zinc-950 border-l border-zinc-800 z-50 shadow-2xl p-8 overflow-y-auto"
                      >
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setActiveCandidate(null)}
                          className="absolute top-4 left-4 text-zinc-500 hover:text-white"
                        >
                          <ChevronLeft className="h-4 w-4 mr-2" />
                          Close
                        </Button>

                        <div className="mt-12 space-y-8">
                          <div className="flex items-center gap-6">
                            <Avatar className="h-24 w-24 border-2 border-blue-500/30">
                              <AvatarFallback className="bg-blue-600 text-2xl font-bold">
                                {activeCandidate.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="text-2xl font-bold">{activeCandidate.name}</h4>
                              <p className="text-zinc-500">{activeCandidate.email}</p>
                              <Badge className="mt-2 bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-3 font-bold">
                                {activeCandidate.matchScore}% Match
                              </Badge>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <h5 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Grounded Agent Insights</h5>
                              <Badge variant="outline" className="text-[8px] border-blue-500/30 text-blue-400">Gemini Enterprise</Badge>
                            </div>
                            <div className="bg-blue-500/5 border border-blue-500/10 rounded-2xl p-6 relative overflow-hidden group">
                              <div className="absolute top-0 right-0 p-2 opacity-10">
                                <Sparkles className="h-12 w-12 text-blue-400" />
                              </div>
                              <p className="text-sm text-zinc-300 leading-relaxed italic relative z-10">
                                <span className="text-blue-400 font-bold block mb-2 not-italic">Bias-Free Reasoning:</span>
                                "{activeCandidate.matchExplanation}"
                              </p>
                              <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-[8px] font-bold text-zinc-500 uppercase">Grounding Source</p>
                                  <p className="text-[10px] text-zinc-400">Nexus Knowledge Base v2.4</p>
                                </div>
                                <div>
                                  <p className="text-[8px] font-bold text-zinc-500 uppercase">MLOps Gap Analysis</p>
                                  <p className="text-[10px] text-emerald-500 font-bold">+14% Above Threshold</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <h6 className="text-[10px] font-bold text-zinc-600 uppercase">Top Strengths</h6>
                              <ul className="space-y-2">
                                {activeCandidate.strengths.map((s, i) => (
                                  <li key={i} className="text-xs text-zinc-400 flex items-center gap-2">
                                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                                    {s}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="space-y-3">
                              <h6 className="text-[10px] font-bold text-zinc-600 uppercase">Key Skills</h6>
                              <div className="flex flex-wrap gap-1.5">
                                {activeCandidate.skills.map((s, i) => (
                                  <Badge key={i} variant="secondary" className="bg-zinc-900 text-[9px] border-zinc-800">
                                    {s}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="pt-8 border-t border-zinc-800 space-y-4">
                            <Button 
                              onClick={() => handleSchedule(activeCandidate.id)}
                              disabled={isScheduling || activeCandidate.status === 'interviewed'}
                              className="w-full bg-blue-600 hover:bg-blue-700 font-bold h-12 shadow-xl shadow-blue-900/20 relative overflow-hidden"
                            >
                              {isScheduling ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Connecting to Calendar...
                                </>
                              ) : activeCandidate.status === 'interviewed' ? (
                                <>
                                  <Calendar className="h-4 w-4 mr-2" />
                                  Interview Scheduled
                                </>
                              ) : (
                                "Schedule Technical Interview"
                              )}
                            </Button>
                            <Button 
                              onClick={() => handleArchive(activeCandidate.id)}
                              variant="outline" 
                              className="w-full border-zinc-800 hover:bg-zinc-900 font-bold h-12 text-zinc-400"
                            >
                              Move to Auditable Archive
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}



              {viewMode === 'resume-screener' && (
                <motion.div
                  key="screener"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="space-y-8"
                >
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight">Active Screening: {activeJob?.title}</h3>
                      <p className="text-zinc-500 text-sm">Upload resumes to get instant AI-powered matching and technical vetting.</p>
                    </div>
                    <div className="relative">
                      <Button 
                        onClick={onFileUpload}
                        className="bg-blue-600 hover:bg-blue-700 font-bold px-6"
                      >
                        <UserPlus className="h-4 w-4 mr-2" />
                        Bulk Upload
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* List */}
                    <Card className="lg:col-span-7 bg-zinc-950 border-zinc-800 shadow-2xl overflow-hidden min-h-[500px] relative">
                      <AnimatePresence>
                        {isIngesting && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center p-8 text-center"
                          >
                            <div className="relative mb-6">
                              <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl animate-pulse" />
                              <Loader2 className="h-16 w-16 text-blue-500 animate-spin relative z-10" />
                            </div>
                            <h4 className="text-xl font-bold mb-2 tracking-tight">Ingesting & Analyzing 50 Resumes...</h4>
                            <motion.p 
                              key={ingestionText}
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-blue-400 font-mono text-[10px] uppercase tracking-[0.2em]"
                            >
                              {ingestionText}
                            </motion.p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <Table>
                        <TableHeader className="bg-zinc-900/50">
                          <TableRow className="border-zinc-800">
                            <TableHead className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Candidate</TableHead>
                            <TableHead className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-center">Score</TableHead>
                            <TableHead className="text-right text-[10px] font-bold text-zinc-500 uppercase tracking-widest pr-6">Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {candidates.map(candidate => (
                            <TableRow 
                              key={candidate.id} 
                              onClick={() => setActiveCandidate(candidate.id)}
                              className={cn(
                                "border-zinc-800 cursor-pointer transition-all",
                                activeCandidateId === candidate.id ? "bg-blue-500/5" : "hover:bg-white/[0.02]"
                              )}
                            >
                              <TableCell className="py-4">
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-9 w-9 border border-zinc-800">
                                    <AvatarFallback className="bg-zinc-800 text-zinc-400 text-[10px] font-bold">
                                      {candidate.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="text-xs font-bold text-zinc-200">{candidate.name}</p>
                                    <p className="text-[9px] text-zinc-600 font-medium uppercase tracking-tighter mt-0.5">{candidate.education}</p>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-col items-center">
                                  <span className={cn(
                                    "text-xs font-black",
                                    candidate.matchScore > 80 ? "text-emerald-400" : "text-amber-400"
                                  )}>{candidate.matchScore}%</span>
                                  <div className="w-12 h-1 bg-zinc-800 rounded-full mt-1 overflow-hidden">
                                    <div className={cn(
                                      "h-full",
                                      candidate.matchScore > 80 ? "bg-emerald-500" : "bg-amber-500"
                                    )} style={{ width: `${candidate.matchScore}%` }} />
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="text-right pr-6">
                                {candidate.status === 'interviewed' ? (
                                  <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 text-[9px] font-bold uppercase">
                                    SCHEDULED
                                  </Badge>
                                ) : (candidate as any).isNew ? (
                                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[9px] font-bold animate-pulse">
                                    NEW MATCH
                                  </Badge>
                                ) : (
                                  <Badge className="bg-zinc-800 text-zinc-500 text-[9px] font-bold uppercase border-none">
                                    {candidate.status}
                                  </Badge>
                                )}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </Card>

                    {/* Detail Panel */}
                    <Card className="lg:col-span-5 bg-zinc-900/30 border-zinc-800/50 backdrop-blur-xl h-full sticky top-8">
                      {activeCandidate ? (
                        <div className="p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                          <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16 border-2 border-blue-500/20 shadow-2xl">
                              <AvatarFallback className="bg-blue-600 text-white text-xl font-bold">
                                {activeCandidate.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="text-xl font-bold">{activeCandidate.name}</h4>
                              <p className="text-xs text-zinc-500 font-medium">{activeCandidate.email}</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h5 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">AI Verdict</h5>
                            <p className="text-xs text-zinc-400 leading-relaxed italic border-l-2 border-blue-500/30 pl-4 py-1">
                              "{activeCandidate.matchExplanation}"
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-4">
                              <h5 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                                <CheckCircle2 className="h-3 w-3 text-emerald-500" /> Key Strengths
                              </h5>
                              <ul className="space-y-2">
                                {activeCandidate.strengths.map((s, i) => (
                                  <li key={i} className="text-[10px] text-zinc-300 font-medium flex items-start gap-2">
                                    <div className="h-1 w-1 rounded-full bg-emerald-500 mt-1 shrink-0" />
                                    {s}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="space-y-4">
                              <h5 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                                <AlertCircle className="h-3 w-3 text-rose-500" /> Constraints
                              </h5>
                              <ul className="space-y-2">
                                {activeCandidate.redFlags.length > 0 ? activeCandidate.redFlags.map((rf, i) => (
                                  <li key={i} className="text-[10px] text-zinc-300 font-medium flex items-start gap-2">
                                    <div className="h-1 w-1 rounded-full bg-rose-500 mt-1 shrink-0" />
                                    {rf}
                                  </li>
                                )) : (
                                  <li className="text-[10px] text-zinc-600 italic">No flags detected.</li>
                                )}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-6 border-t border-zinc-800 grid grid-cols-2 gap-4">
                            <Button 
                              onClick={() => handleSchedule(activeCandidate.id, activeCandidate.name)}
                              disabled={isScheduling}
                              className="bg-blue-600 hover:bg-blue-700 font-bold text-xs h-10"
                            >
                              {isScheduling ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Connecting...
                                </>
                              ) : (
                                'Schedule Interview'
                              )}
                            </Button>
                            <Button 
                              onClick={() => handleArchive(activeCandidate.id)}
                              variant="outline" 
                              className="border-zinc-800 hover:bg-zinc-900 text-xs h-10 font-bold text-zinc-400"
                            >
                              Move to Archive
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="h-[500px] flex flex-col items-center justify-center text-center p-8 space-y-4">
                          <Users className="h-12 w-12 text-zinc-800" />
                          <div>
                            <p className="text-sm font-bold text-zinc-500">No Candidate Selected</p>
                            <p className="text-[10px] text-zinc-600 max-w-xs mx-auto">Select a candidate from the pipeline to see detailed AI-powered matching metrics.</p>
                          </div>
                        </div>
                      )}
                    </Card>
                  </div>
                </motion.div>
              )}

              {viewMode === 'job-generator' && (
                <motion.div
                  key="job-forge"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col md:flex-row gap-8">
                    <Card className="flex-1 bg-zinc-950 border-zinc-800 p-8 space-y-6">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold">Forge New Opportunity</h3>
                        <p className="text-zinc-500 text-sm">Generate hyper-targeted job descriptions using Nexus AI.</p>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-zinc-500 uppercase">Role Title</label>
                          <input 
                            value={roleTitle}
                            onChange={(e) => setRoleTitle(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors" 
                            placeholder="e.g. Senior Backend Engineer" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-zinc-500 uppercase">Key Requirements</label>
                          <textarea 
                            value={requirements}
                            onChange={(e) => setRequirements(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors min-h-[120px]" 
                            placeholder="e.g. 5+ years Go, Kubernetes, AWS..." 
                          />
                        </div>
                        <Button 
                          onClick={handleGenerateJD}
                          disabled={isForging}
                          className="w-full bg-blue-600 hover:bg-blue-700 font-bold h-12"
                        >
                          {isForging ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Forging...
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-4 w-4 mr-2" />
                              Generate JD
                            </>
                          )}
                        </Button>
                      </div>

                      <AnimatePresence>
                        {generatedJD && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden border-t border-zinc-800 pt-8 mt-8 space-y-6"
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-bold text-blue-400 flex items-center gap-2">
                                <Sparkles className="h-4 w-4" />
                                AI-Generated Output
                              </h4>
                              <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 font-bold text-[9px] animate-pulse">
                                <ShieldCheck className="h-3 w-3 mr-1" />
                                AI Bias Check: 100% Neutral Language Verified
                              </Badge>
                            </div>

                            <div className="relative group">
                              <textarea 
                                value={generatedJD}
                                onChange={(e) => setGeneratedJD(e.target.value)}
                                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap font-mono min-h-[300px] focus:outline-none focus:border-blue-500/50 transition-all resize-none"
                              />
                              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 text-[8px] font-bold">EDITABLE CANVAS</Badge>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <Button 
                                onClick={handleRefine}
                                disabled={isRefining}
                                variant="outline" 
                                className="border-zinc-800 text-zinc-400 font-bold text-[10px]"
                              >
                                {isRefining ? (
                                  <>
                                    <Loader2 className="h-3 w-3 mr-2 animate-spin" />
                                    Refining...
                                  </>
                                ) : (
                                  <>
                                    <RefreshCcw className="h-3 w-3 mr-2" />
                                    Refine Tone (Startup)
                                  </>
                                )}
                              </Button>
                              <Button 
                                onClick={handlePublish}
                                className="bg-blue-600 hover:bg-blue-700 font-bold text-[10px]"
                              >
                                Publish to Pipeline
                              </Button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Card>

                    <div className="w-full md:w-1/3 space-y-6">
                      <AnimatePresence>
                        {generatedJD && (
                          <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                          >
                            <Card className="bg-blue-500/5 border-blue-500/20 p-6">
                              <h4 className="text-xs font-bold text-blue-400 uppercase mb-4">AI Optimization Tips</h4>
                              <ul className="space-y-4">
                                {getOptimizationTips().map((tip, i) => (
                                  <li key={i} className="text-xs text-zinc-400 flex items-start gap-3">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </Card>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              )}

              {viewMode === 'assistant' && (
                <motion.div
                  key="recruiting-assistant"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="h-[600px] flex flex-col"
                >
                  <Card className="flex-1 bg-zinc-950 border-zinc-800 flex flex-col overflow-hidden">
                    <div className="p-4 border-b border-zinc-800 bg-zinc-900/20 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                          <MessageSquare className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <p className="text-xs font-bold">Talent Intelligence Assistant</p>
                          <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Active</p>
                        </div>
                      </div>
                    </div>
                    
                    <ScrollArea className="flex-1 p-6">
                      <div className="space-y-6">
                        {chatMessages.map((msg, i) => (
                          <div key={i} className={cn("flex gap-4", msg.role === 'user' ? "flex-row-reverse" : "")}>
                            <div className={cn(
                              "h-8 w-8 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold",
                              msg.role === 'assistant' ? "bg-blue-600" : "bg-zinc-800"
                            )}>
                              {msg.role === 'assistant' ? 'AI' : 'ME'}
                            </div>
                            <div className="space-y-4 max-w-[80%]">
                              <div className={cn(
                                "rounded-2xl p-4 text-sm transition-all",
                                msg.role === 'assistant' ? "bg-zinc-900 border border-zinc-800 text-zinc-300" : "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                              )}>
                                {msg.content}
                              </div>

                              {msg.hasEmail && (
                                <Card className="bg-zinc-950 border-zinc-800 overflow-hidden shadow-2xl">
                                  <div className="bg-zinc-900/50 px-4 py-2 border-b border-zinc-800 flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Draft: Follow-up (Sarah Chen)</span>
                                    <Badge className="bg-blue-600/10 text-blue-400 border-blue-500/20 text-[8px]">GMAIL WIDGET</Badge>
                                  </div>
                                  <div className="p-4 space-y-3">
                                    <div className="text-[11px] text-zinc-500 flex gap-2">
                                      <span className="font-bold">Subject:</span>
                                      <span className="text-zinc-300 italic">Following up on your LLM project commits</span>
                                    </div>
                                    <textarea 
                                      className="w-full bg-transparent text-xs text-zinc-400 leading-relaxed min-h-[120px] focus:outline-none resize-none"
                                      defaultValue={`Hi Sarah,\n\nI saw your recent commits on that open-source LLM project—really impressive work on the context window optimization. We're building something similar for our core platform and would love to chat about your architecture vision.\n\nBest,\nTalent Team`}
                                    />
                                    <Button 
                                      disabled={isEmailSent}
                                      onClick={handleApproveEmail}
                                      className={cn(
                                        "w-full font-bold h-10 transition-all",
                                        isEmailSent ? "bg-emerald-600 hover:bg-emerald-600 text-white" : "bg-white text-black hover:bg-zinc-200"
                                      )}
                                    >
                                      {isEmailSent ? (
                                        <>
                                          <ShieldCheck className="h-4 w-4 mr-2" />
                                          Sent!
                                        </>
                                      ) : (
                                        'Approve & Send via Gmail'
                                      )}
                                    </Button>
                                  </div>
                                </Card>
                              )}
                            </div>
                          </div>
                        ))}
                        {isTyping && (
                          <div className="flex gap-4">
                            <div className="h-8 w-8 rounded-full bg-blue-600 shrink-0 flex items-center justify-center text-[10px] font-bold">AI</div>
                            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex gap-1 items-center">
                              <div className="h-1.5 w-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                              <div className="h-1.5 w-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                              <div className="h-1.5 w-1.5 bg-zinc-500 rounded-full animate-bounce" />
                            </div>
                          </div>
                        )}
                      </div>
                    </ScrollArea>

                    <div className="p-4 border-t border-zinc-800 bg-zinc-900/20">
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault()
                          handleSendMessage()
                        }}
                        className="relative"
                      >
                        <input 
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors pr-24" 
                          placeholder="Ask about your pipeline or specific candidates..." 
                        />
                        <Button 
                          type="submit"
                          className="absolute right-2 top-2 h-8 bg-blue-600 hover:bg-blue-700 text-[10px] font-bold"
                        >
                          Send
                        </Button>
                      </form>
                    </div>
                  </Card>
                </motion.div>
              )}

              {viewMode === 'sprint' && (
                <motion.div
                  key="sprint-board"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-8"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-black italic">Hiring Sprint Task Board</h3>
                      <p className="text-zinc-500 text-sm">Autonomous orchestration of the Q4 Expansion roadmap.</p>
                    </div>
                    <motion.div
                      animate={isSprintAnimating ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      <Badge className="bg-blue-600/10 text-blue-400 border-blue-500/20 font-bold">7 Tasks Active</Badge>
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {['To Do', 'In Progress', 'Completed'].map(colTitle => (
                      <div key={colTitle} className="space-y-4">
                        <div className="flex items-center gap-2 mb-6">
                          <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{colTitle}</h4>
                        </div>
                        <div className="space-y-3 min-h-[400px]">
                          <AnimatePresence mode="popLayout">
                            {sprintTasks.filter(t => t.column === colTitle).map(task => (
                              <motion.div
                                key={task.id}
                                layout
                                layoutId={`task-${task.id}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                              >
                                <Card className="bg-zinc-950 border-zinc-800 p-4 hover:border-blue-500/30 transition-all cursor-pointer group">
                                  <div className="flex items-center justify-between mb-3">
                                    <Badge variant="secondary" className="text-[8px] bg-zinc-900 text-zinc-400 border-zinc-800">{task.type}</Badge>
                                    <div className={cn(
                                      "h-1 w-1 rounded-full animate-pulse",
                                      task.status === 'Success' ? "bg-emerald-500" : "bg-blue-500"
                                    )} />
                                  </div>
                                  <p className="text-xs font-bold text-zinc-200 group-hover:text-white transition-colors">{task.title}</p>
                                  <div className="mt-4 flex items-center justify-between">
                                    <p className={cn(
                                      "text-[9px] font-bold uppercase",
                                      task.status === 'Success' ? "text-emerald-500" : task.status === 'Running' ? "text-blue-400" : "text-zinc-600"
                                    )}>{task.status}</p>
                                    <Avatar className="h-5 w-5 border border-zinc-800">
                                      <AvatarFallback className={cn(
                                        "text-[8px] font-bold transition-all duration-1000",
                                        task.column === 'In Progress' ? "bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)] animate-pulse text-white" : "bg-blue-600/20 text-blue-400"
                                      )}>AI</AvatarFallback>
                                    </Avatar>
                                  </div>
                                </Card>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {viewMode === 'archive' && (
                <motion.div
                  key="archive-view"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-8"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-black italic">Enterprise Audit Trail</h3>
                      <p className="text-zinc-500 text-sm">Secure storage of all AI-processed candidates and outcome grounding.</p>
                    </div>
                    <div className="flex gap-4">
                      <Button variant="outline" className="border-zinc-800 text-zinc-400 text-xs font-bold">
                        <Download className="h-4 w-4 mr-2" />
                        Export Log
                      </Button>
                      <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 font-bold">Immutable Record</Badge>
                    </div>
                  </div>

                  <Card className="bg-zinc-950 border-zinc-800 overflow-hidden">
                    <div className="p-0">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-zinc-800 bg-zinc-900/30">
                            <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase">Candidate</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase">Outcome</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase">AI Grounding</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase text-right">Processed At</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                          {archivedCandidates.length === 0 ? (
                            <tr>
                              <td colSpan={4} className="px-6 py-20 text-center text-zinc-600 italic">
                                No candidates have been processed yet.
                              </td>
                            </tr>
                          ) : (
                            archivedCandidates.map(candidate => (
                              <tr key={candidate.id} className="hover:bg-zinc-900/50 transition-colors">
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                    <Avatar className="h-8 w-8 border border-zinc-800">
                                      <AvatarFallback className="text-[10px] bg-zinc-800 text-zinc-400">
                                        {candidate.name.split(' ').map(n => n[0]).join('')}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <p className="text-xs font-bold">{candidate.name}</p>
                                      <p className="text-[9px] text-zinc-600">{candidate.email}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <Badge className="bg-blue-600/10 text-blue-400 border-blue-500/20 text-[9px] font-bold">
                                    ARCHIVED
                                  </Badge>
                                </td>
                                <td className="px-6 py-4">
                                  <p className="text-[10px] text-zinc-500 truncate max-w-[300px]">
                                    {candidate.matchExplanation}
                                  </p>
                                </td>
                                <td className="px-6 py-4 text-right text-[10px] text-zinc-600 font-mono">
                                  {new Date().toLocaleDateString()}
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </Card>
                </motion.div>
              )}
               {viewMode === 'command-center' && (
                <motion.div
                  key="command-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <Card className="bg-zinc-950 border-zinc-800 overflow-hidden relative">
                    {isTakingDown && (
                      <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center space-y-4">
                        <div className="h-12 w-12 rounded-full border-2 border-red-500/30 border-t-red-500 animate-spin" />
                        <p className="text-red-500 font-bold text-sm tracking-widest uppercase animate-pulse">Terminating external job board APIs...</p>
                      </div>
                    )}

                    <CardHeader className="border-b border-zinc-800 bg-zinc-900/20 p-10">
                      <div className="flex items-center justify-between">
                        <div>
                          <Badge className="bg-blue-600/10 text-blue-400 border-blue-500/20 mb-4">ACTIVE REQUISITION</Badge>
                          <CardTitle className="text-4xl font-black italic">
                            {activeJobId === 'role-design' ? 'Senior Designer' : 'Senior AI Engineer'}
                          </CardTitle>
                          <CardDescription className="text-zinc-500 mt-2">Hiring Manager: Sarah Mitchell • Posted 14 days ago</CardDescription>
                        </div>
                        <Button 
                          onClick={handleTakedown}
                          variant="destructive" 
                          className="bg-red-600 hover:bg-red-700 font-bold h-12 px-8 shadow-lg shadow-red-900/20"
                        >
                          Close Requisition (Takedown)
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-10">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                          { label: 'New Applicants', value: 12, color: 'text-blue-400' },
                          { label: 'AI Screened', value: 28, color: 'text-emerald-400' },
                          { label: 'Interviewing', value: 3, color: 'text-purple-400' },
                        ].map((metric, i) => (
                          <div key={i} className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 text-center">
                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">{metric.label}</p>
                            <p className={cn("text-5xl font-black italic", metric.color)}>{metric.value}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-12 p-8 rounded-3xl bg-blue-600/5 border border-blue-500/10 flex items-center justify-between">
                        <div className="flex items-center gap-6">
                          <div className="h-16 w-16 rounded-2xl bg-blue-600 flex items-center justify-center">
                            <Sparkles className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold italic">Nexus Recommendation</h4>
                            <p className="text-sm text-zinc-400">Sarah Chen is ranked as the optimal fit for this role. 94% Semantic Match.</p>
                          </div>
                        </div>
                        <Button 
                          onClick={() => setViewMode('resume-screener')}
                          className="bg-blue-600 hover:bg-blue-700 font-bold"
                        >
                          View Recommended Candidates
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </main>

      {/* Roadmap Modal */}
      <AnimatePresence>
        {showRoadmapModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setShowRoadmapModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-[2rem] p-10 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <TrendingUp className="h-40 w-40 text-blue-500" />
              </div>

              <div className="relative z-10 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Rocket className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black italic">30-Day Hiring Sprint</h3>
                    <p className="text-blue-400 text-xs font-bold uppercase tracking-widest">Optimized for: Senior AI Engineer</p>
                  </div>
                </div>

                <div className="grid gap-6">
                  {[
                    { day: "Day 1-7", task: "AI Sourcing & Screening", detail: "Automated ranking of 500+ candidates from GitHub and LinkedIn." },
                    { day: "Day 8-14", task: "Technical Assessment", detail: "AI-conducted technical interviews for top 5% matches." },
                    { day: "Day 15-21", task: "Human Alignment", detail: "On-site panel focused on cultural fit and architecture vision." },
                    { day: "Day 22-30", task: "Offer & Onboarding", detail: "Contract generation and automated equipment provisioning." },
                  ].map((phase, i) => (
                    <div key={phase.day} className="flex gap-6 group">
                      <div className="flex flex-col items-center">
                        <div className="h-6 w-6 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-[10px] font-bold text-blue-400">
                          {i + 1}
                        </div>
                        {i < 3 && <div className="w-0.5 h-full bg-zinc-800 my-1" />}
                      </div>
                      <div className="pb-4">
                        <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">{phase.day}</p>
                        <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{phase.task}</h4>
                        <p className="text-xs text-zinc-500 mt-1">{phase.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button 
                  onClick={() => setShowRoadmapModal(false)}
                  className="w-full bg-white text-black hover:bg-zinc-200 font-bold h-12 rounded-xl"
                >
                  Activate Sprint
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
