"use client"

import { BarChart3, Clock, Smile, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { useAnalyticsStore } from "@/lib/demos/support-forge/stores"

export function SupportForgeSummaryStats() {
  const { resolvedCount, totalCount } = useAnalyticsStore()
  
  const resolutionRate = ((resolvedCount / totalCount) * 100).toFixed(1)

  const stats = [
    {
      label: "Queries Resolved",
      value: `${resolutionRate}%`,
      subtext: `${resolvedCount}/${totalCount} resolved by AI`,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10"
    },
    {
      label: "Avg Response Time",
      value: "2.4s",
      subtext: "90% faster than human",
      icon: Clock,
      color: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    {
      label: "Customer Satisfaction",
      value: "94%",
      subtext: "Based on 1.2k reviews",
      icon: Smile,
      color: "text-amber-400",
      bg: "bg-amber-500/10"
    },
    {
      label: "Cost Savings",
      value: `$${(resolvedCount * 5).toLocaleString()}`,
      subtext: "Estimated this month",
      icon: BarChart3,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    }
  ]

  return (
    <div className="bg-zinc-900/30 rounded-xl overflow-hidden border border-zinc-800">
      <div className="px-6 pt-4 flex items-center justify-between">
        <div className="space-y-0.5">
          <h4 className="text-sm font-semibold flex items-center gap-2 text-white">
            <BarChart3 className="h-4 w-4 text-blue-500" />
            Performance Metrics
          </h4>
          <p className="text-xs text-zinc-500">
            This demo shows how SupportForge can resolve <span className="text-blue-400 font-bold">{resolutionRate}% of support tickets</span> autonomously.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 pt-4">
        {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <Card className="border-none shadow-none bg-zinc-950/50 hover:bg-zinc-900 transition-colors duration-300">
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] font-medium text-zinc-500 uppercase tracking-widest">
                  {stat.label}
                </p>
                <div className="flex items-baseline gap-2">
                  <AnimatePresence mode="wait">
                    <motion.span 
                      key={stat.value}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xl font-bold text-white"
                    >
                      {stat.value}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-[10px] text-zinc-600">{stat.subtext}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
      </div>
    </div>
  )
}
