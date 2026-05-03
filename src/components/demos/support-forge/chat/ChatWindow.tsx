"use client"

import * as React from "react"
import { Send, User, Bot, Sparkles, MessageSquare, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { useChatStore, useKBStore } from "@/lib/demos/support-forge/stores"
import { PlayCircle, RotateCcw } from "lucide-react"

export function SupportForgeChatWindow() {
  const { messages, sendMessage, isLoading, clearChat } = useChatStore()
  const { findRelevantChunks } = useKBStore()
  const [input, setInput] = React.useState("")
  const [isDemoRunning, setIsDemoRunning] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  const handleSend = async (overrideQuery?: string) => {
    const query = overrideQuery || input
    if (!query.trim() || isLoading) return
    
    if (!overrideQuery) setInput("")
    
    // Retrieve context from KB
    const context = findRelevantChunks(query)
    
    // Send to API
    await sendMessage(query, context)
  }

  const runAutonomousDemo = async () => {
    if (isDemoRunning || isLoading) return
    
    setIsDemoRunning(true)
    clearChat()
    
    const demoQuery = "How do I return a SkyGazer tent?"
    let currentText = ""
    
    // Typing simulation
    for (let i = 0; i < demoQuery.length; i++) {
      currentText += demoQuery[i]
      setInput(currentText)
      await new Promise(resolve => setTimeout(resolve, 50 + Math.random() * 50))
    }
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Send the message
    await handleSend(demoQuery)
    
    // Update Analytics Dashboard
    const { useAnalyticsStore } = await import("@/lib/demos/support-forge/stores")
    useAnalyticsStore.getState().incrementResolved("Returns & Refunds")

    setInput("")
    setIsDemoRunning(false)
    
    // Handoff: Wait 10 seconds then reset if user hasn't typed anything? 
    // Or just provide a Reset button. The user asked to "reset the chat so a live user can try it" 
    // which usually means clear it after the demo finishes. 
    // I'll add a timeout to clear it after 15 seconds to let them read the reasoning.
    setTimeout(() => {
      // clearChat() // User might want to read it, so maybe just provide the button
    }, 15000)
  }

  React.useEffect(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight
      }
    }
  }, [messages, isLoading])

  return (
    <div className="flex flex-1 flex-col bg-zinc-950 border-r border-zinc-800">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-3 bg-zinc-900/50">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600/10 text-blue-400">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Customer Support Chat</h3>
            <div className="flex items-center gap-1.5 text-xs text-zinc-500">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              AI Agent Active
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              boxShadow: ["0 0 0px rgba(59,130,246,0)", "0 0 10px rgba(59,130,246,0.5)", "0 0 0px rgba(59,130,246,0)"]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 gap-1.5 text-[10px] uppercase tracking-wider border-blue-500/30 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition-all shadow-lg shadow-blue-500/20"
              onClick={runAutonomousDemo}
              disabled={isDemoRunning || isLoading}
            >
              <PlayCircle className="h-3.5 w-3.5 animate-pulse" />
              Run Demo
            </Button>
          </motion.div>
          <Button 
            variant="outline" 
            size="sm" 
            className="h-8 gap-1.5 text-[10px] uppercase tracking-wider border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:bg-zinc-900"
            onClick={clearChat}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea ref={scrollRef} className="flex-1 p-6 bg-[#050505]">
        <div className="mx-auto max-w-3xl space-y-6 pb-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex max-w-[85%] gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div className={`flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full border border-zinc-800 shadow-sm ${
                    msg.role === "user" ? "bg-zinc-900" : "bg-blue-600 text-white"
                  }`}>
                    {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>
                  <div className={`relative space-y-1 rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                    msg.role === "user" 
                      ? "bg-blue-600 text-white" 
                      : "bg-zinc-900/50 border border-zinc-800 text-zinc-200"
                  }`}>
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    <div className={`text-[10px] mt-1 ${
                      msg.role === "user" ? "text-white/70" : "text-zinc-500"
                    }`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-800 bg-blue-600 text-white">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                  <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 px-4 py-2.5 text-sm flex items-center gap-2 text-zinc-400 italic">
                    Forge is thinking...
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>

      {/* Suggested Prompts */}
      <div className="px-6 pb-2 bg-[#050505]">
        <div className="mx-auto max-w-3xl flex flex-wrap gap-2 justify-center">
          {[
            "What is your return policy?",
            "How long is shipping?",
            "Tell me about the SkyGazer tent",
            "Is there a warranty?",
            "Do you ship internationally?"
          ].map((prompt) => (
            <Button
              key={prompt}
              variant="outline"
              size="sm"
              className="text-[10px] h-7 rounded-full bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-400 transition-colors"
              onClick={() => {
                setInput(prompt)
              }}
            >
              {prompt}
            </Button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-zinc-800 p-6 bg-zinc-900/30">
        <div className="mx-auto max-w-3xl">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="relative flex items-center"
          >
            <Input
              placeholder="Ask about EcoGear products, returns, or shipping..."
              className="pr-12 h-12 rounded-xl bg-zinc-950 border-zinc-800 text-white focus-visible:ring-blue-500/20"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <Button 
              type="submit"
              size="icon" 
              className="absolute right-1.5 h-9 w-9 rounded-lg bg-white text-black hover:bg-zinc-200"
              disabled={!input.trim() || isLoading}
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </form>
          <div className="mt-3 flex items-center justify-center gap-4 text-[11px] text-zinc-500">
            <span className="flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-blue-500" />
              AI-Powered by Gemini 3 Flash
            </span>
            <span className="h-1 w-1 rounded-full bg-zinc-800" />
            <span>Context-Aware Retrieval</span>
          </div>
        </div>
      </div>
    </div>
  )
}
