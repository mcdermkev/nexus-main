"use client"

import { Zap, Target, BrainCircuit, MessageSquareQuote, ShieldAlert, Sparkles, ClipboardList } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { motion, AnimatePresence } from "framer-motion"
import { useChatStore } from "@/lib/demos/support-forge/stores"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import * as React from "react"

export function SupportForgeAgentPanel() {
  const { insights, escalate } = useChatStore()
  const [open, setOpen] = React.useState(false)

  const handleEscalate = () => {
    escalate()
    setOpen(false)
  }

  return (
    <aside className="hidden xl:flex w-96 flex-col border-l border-zinc-800 bg-zinc-950 h-full overflow-hidden">
      <ScrollArea className="flex-1">
        <div className="p-6">
          <h2 className="text-lg font-semibold tracking-tight mb-6 flex items-center gap-2 text-white">
            <BrainCircuit className="h-5 w-5 text-blue-500" />
            Agent Insights
          </h2>
          
          <AnimatePresence mode="wait">
            {!insights ? (
              <motion.div
                key="no-insights"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center space-y-4 py-20"
              >
                <div className="h-12 w-12 rounded-full bg-blue-500/5 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-blue-500/40" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-zinc-400">Waiting for interaction</p>
                  <p className="text-xs text-zinc-600 px-8">
                    Insights about the AI's reasoning will appear here after the first message.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="has-insights"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Intent Detection */}
                <section>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-zinc-400 flex items-center gap-1.5">
                      <Target className="h-4 w-4" />
                      Detected Intent
                    </span>
                    <Badge variant="outline" className="bg-blue-600/10 text-blue-400 border-blue-500/20 capitalize">
                      {insights.intent}
                    </Badge>
                  </div>
                </section>

                {/* Confidence Score */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between text-sm font-medium">
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      <Zap className="h-4 w-4" />
                      Confidence Score
                    </span>
                    <span className={insights.confidence > 80 ? "text-emerald-400" : "text-amber-400"}>
                      {insights.confidence}%
                    </span>
                  </div>
                  <Progress value={insights.confidence} className="h-1.5 bg-zinc-900" />
                </section>

                {/* Context Summary */}
                <Card className="bg-zinc-900/30 border-zinc-800 border-dashed">
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-xs font-semibold flex items-center gap-2 text-blue-400 uppercase tracking-wider">
                      <MessageSquareQuote className="h-4 w-4" />
                      Context Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <p className="text-xs text-zinc-400 leading-relaxed italic">
                      "{insights.contextSummary}"
                    </p>
                  </CardContent>
                </Card>

                {/* Thought Process / Reasoning Steps */}
                {insights.thoughtProcess && insights.thoughtProcess.length > 0 && (
                  <section className="space-y-3">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                      <Sparkles className="h-3 w-3" />
                      Autonomous Reasoning
                    </span>
                    <div className="space-y-2">
                      {insights.thoughtProcess.map((step, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-start gap-3 text-[11px] text-zinc-400 border-l border-blue-500/30 pl-3 py-1"
                        >
                          <div className="mt-1 h-1 w-1 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                          <span>{step}</span>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Escalation Suggestion */}
                {insights.needsEscalation && (
                  <Card className="border-red-500/20 bg-red-500/5">
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-sm font-semibold flex items-center gap-2 text-red-400">
                        <ShieldAlert className="h-4 w-4" />
                        Action Required
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 space-y-3">
                      <p className="text-xs text-zinc-500 leading-relaxed">
                        AI confidence is low or query is complex. Manual intervention recommended.
                      </p>
                      
                      <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                          <Button variant="destructive" size="sm" className="w-full text-xs h-8 bg-red-600 hover:bg-red-700">
                            Escalate to Human
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2 text-white">
                              <ClipboardList className="h-5 w-5 text-red-500" />
                              Escalation Summary
                            </DialogTitle>
                            <DialogDescription className="text-zinc-500">
                              The following context will be sent to a human agent.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="space-y-2">
                              <h4 className="text-sm font-semibold text-zinc-300">Customer Intent</h4>
                              <Badge variant="outline" className="border-zinc-800 text-zinc-400">{insights.intent}</Badge>
                            </div>
                            <div className="space-y-2">
                              <h4 className="text-sm font-semibold text-zinc-300">AI Reasoning Summary</h4>
                              <div className="p-3 bg-zinc-900 rounded-md text-sm text-zinc-400 italic border border-zinc-800">
                                "{insights.contextSummary}"
                              </div>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" className="border-zinc-800 text-zinc-400 hover:bg-zinc-900" onClick={() => setOpen(false)}>Cancel</Button>
                            <Button variant="destructive" className="bg-red-600 hover:bg-red-700" onClick={handleEscalate}>Confirm Handoff</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </CardContent>
                  </Card>
                )}

                <div className="pt-6 border-t border-zinc-800 space-y-3 pb-6">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-zinc-500">
                    <span>Tokens Used</span>
                    <span className="font-mono text-zinc-400">{insights.tokens}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-zinc-500">
                    <span>API Latency</span>
                    <span className="font-mono text-zinc-400">{insights.latency}s</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </aside>
  )
}
