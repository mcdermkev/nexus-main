"use client";

import { useDataStore } from "@/lib/demos/insight-flow/stores";
import { InsightFlowDashboardLayout } from "./layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Info, 
  Sparkles, 
  LayoutDashboard, 
  PlayCircle,
  BarChart,
  ArrowRight,
  Database
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { InsightFlowChatInterface } from "./dashboard/ChatInterface";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { generateSampleData, getAutoInsights, generateForecast, getNaturalLanguageInsight } from "@/lib/demos/insight-flow/data-utils";
import { motion, AnimatePresence } from "framer-motion";

export default function InsightFlowDemo() {
  const { 
    data, 
    insights, 
    isLoading, 
    setIsLoading, 
    recommendations, 
    setRecommendations,
    setData,
    setInsights,
    setForecastData,
    addMessage,
    setIsDemoRunning,
    isDemoRunning,
    setTypingText
  } = useDataStore();

  const handleGenerateRecommendations = async () => {
    if (!data.length || isLoading) return;
    setIsLoading(true);
    
    // Simulate complex strategy synthesis
    await new Promise(r => setTimeout(r, 2000));
    
    const actionPlan = [
      {
        type: 'inventory',
        title: 'Inventory Alert',
        content: 'Increase Cold Brew supplies in Store B by 40% to meet viral demand.'
      },
      {
        type: 'marketing',
        title: 'Marketing Pivot',
        content: "Redirect $5k from Latte ads to Cold Brew social media 'boosts'."
      },
      {
        type: 'staffing',
        title: 'Staffing',
        content: 'Increase morning shift overlap in downtown locations for the next 7 days.'
      }
    ];
    
    setRecommendations(actionPlan);
    setIsLoading(false);
    toast.success("Strategic action plan synthesized.");
  };

  const runAutonomousDemo = async () => {
    if (isDemoRunning) return;
    setIsDemoRunning(true);
    
    // 1. Loading sequence
    setIsLoading(true);
    toast.info("Connecting to BigQuery Measures API...");
    
    await new Promise(r => setTimeout(r, 1500));
    
    const sampleData = generateSampleData();
    setData(sampleData, "urban-brew-sales.csv");
    setInsights(getAutoInsights(sampleData));
    setForecastData(generateForecast(sampleData));
    
    setIsLoading(false);
    toast.success("Data ingested and indexed.");

    // 2. Typing sequence
    const insightText = getNaturalLanguageInsight(sampleData);
    let currentText = "";
    
    for (let i = 0; i < insightText.length; i++) {
      currentText += insightText[i];
      setTypingText(currentText);
      await new Promise(r => setTimeout(r, 15 + Math.random() * 20));
    }

    // 3. Add to chat history
    addMessage({
      role: 'assistant',
      content: insightText
    });
    
    setTypingText("");
    setIsDemoRunning(false);
  };

  return (
    <InsightFlowDashboardLayout>
      <div className="h-full flex flex-col md:flex-row gap-6 p-6">
        {/* Left Column: Chat & Main Visualization */}
        <div className="flex-1 flex flex-col gap-6 min-w-0 h-full">
          {!data.length ? (
            <WelcomeState onRunDemo={runAutonomousDemo} />
          ) : (
            <InsightFlowChatInterface />
          )}
        </div>

        {/* Right Column: Auto-Insights & Recommendations */}
        <div className="w-full md:w-80 flex flex-col gap-6 shrink-0 h-full">
          <section className="flex flex-col gap-4">
            <h2 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-indigo-500" />
              Auto-Insights
            </h2>
            <ScrollArea className="h-[calc(100vh-250px)]">
              <div className="flex flex-col gap-4 pr-4 pb-12">
                <AnimatePresence mode="popLayout">
                  {!insights.length ? (
                    <Card className="border-dashed border-zinc-800 bg-transparent">
                      <CardContent className="pt-6 text-center text-xs text-zinc-500">
                        Upload data to see insights
                      </CardContent>
                    </Card>
                  ) : (
                    insights.map((insight, i) => (
                      <motion.div
                        key={insight.title}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <InsightCard {...insight} />
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
                
                {data.length > 0 && (
                  <div className="space-y-4">
                    <Card className="bg-gradient-to-br from-indigo-600 to-indigo-700 text-white border-none shadow-lg shadow-indigo-900/20 overflow-hidden relative">
                      <div className="absolute top-0 right-0 p-2 opacity-20">
                        <LayoutDashboard className="w-12 h-12" />
                      </div>
                      <CardHeader className="pb-2 relative z-10">
                        <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest">
                          Next Steps
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 relative z-10">
                        <p className="text-xs text-indigo-100 leading-relaxed">
                          Analyze your data deeper to generate a custom strategic action plan.
                        </p>
                        <Button 
                          onClick={handleGenerateRecommendations}
                          disabled={isLoading}
                          className="w-full bg-white text-indigo-600 hover:bg-zinc-100 text-[10px] font-bold uppercase tracking-widest py-4"
                        >
                          {isLoading ? "Synthesizing Strategy..." : "Generate Action Plan"}
                        </Button>
                      </CardContent>
                    </Card>

                    {recommendations && (
                      <div className="flex flex-col gap-3">
                        <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest px-1">Strategic Plan</h3>
                        {recommendations.map((rec, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`flex items-start gap-3 p-3 rounded-xl border ${
                              rec.type === 'inventory' ? 'bg-rose-500/10 border-rose-500/20' :
                              rec.type === 'marketing' ? 'bg-indigo-500/10 border-indigo-500/20' :
                              'bg-emerald-500/10 border-emerald-500/20'
                            }`}
                          >
                            <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                              rec.type === 'inventory' ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' :
                              rec.type === 'marketing' ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' :
                              'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                            }`} />
                            <div className="flex-1 min-w-0">
                              <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${
                                rec.type === 'inventory' ? 'text-rose-400' :
                                rec.type === 'marketing' ? 'text-indigo-400' :
                                'text-emerald-400'
                              }`}>{rec.title}</p>
                              <p className="text-[11px] text-zinc-300 leading-snug">{rec.content}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </ScrollArea>
          </section>
        </div>
      </div>
    </InsightFlowDashboardLayout>
  );
}

function WelcomeState({ onRunDemo }: { onRunDemo: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="relative">
        <div className="absolute -inset-12 bg-indigo-500/10 blur-3xl rounded-full" />
        <motion.div 
          animate={{ 
            rotate: [0, 5, 0, -5, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-[2rem] flex items-center justify-center relative shadow-2xl shadow-indigo-500/10"
        >
          <Sparkles className="w-12 h-12 text-indigo-400" />
        </motion.div>
      </div>

      <div className="space-y-4">
        <Badge variant="outline" className="border-indigo-500/30 text-indigo-400 bg-indigo-500/5 px-4 py-1 uppercase tracking-[0.2em] text-[10px] font-bold">
          Autonomous Business Intelligence
        </Badge>
        <h2 className="text-5xl font-bold tracking-tight text-white">InsightFlow <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600 italic">BI</span></h2>
        <p className="text-zinc-400 text-lg leading-relaxed max-w-lg mx-auto">
          Nexus AI's flagship analytics engine. Experience autonomous data discovery and reasoning.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 w-full max-w-sm">
        <Button 
          size="lg" 
          onClick={onRunDemo}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-14 rounded-2xl group transition-all shadow-xl shadow-indigo-900/40 border-t border-indigo-400/30"
        >
          <PlayCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
          Run Autonomous Demo
          <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </Button>
        <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold">
          OR UPLOAD YOUR OWN CSV
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 w-full pt-8">
        {[
          { label: "Predictive", icon: BarChart, desc: "AI-driven forecasting" },
          { label: "Automated", icon: Sparkles, desc: "Anomaly detection" },
          { label: "Scalable", icon: Database, desc: "BigQuery Integration" }
        ].map((item, i) => (
          <div key={i} className="p-4 rounded-2xl border border-zinc-800/50 bg-zinc-900/30 text-center space-y-2 group hover:border-indigo-500/30 transition-colors">
            <item.icon className="w-5 h-5 text-indigo-500 mx-auto group-hover:scale-110 transition-transform" />
            <p className="text-xs font-bold text-white uppercase tracking-wider">{item.label}</p>
            <p className="text-[9px] text-zinc-600 uppercase tracking-widest">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function InsightCard({ title, value, description, trend }: any) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trend === "up" ? "text-emerald-400" : trend === "down" ? "text-rose-400" : "text-zinc-500";

  return (
    <Card className="overflow-hidden border-zinc-800 bg-zinc-900/30 group hover:border-zinc-700 transition-colors relative">
      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/20 group-hover:bg-indigo-500 transition-colors" />
      <CardHeader className="p-4 pb-0 flex flex-row items-center justify-between space-y-0">
        <CardDescription className="text-[9px] font-bold uppercase tracking-widest text-zinc-500">{title}</CardDescription>
        <div className={`p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 ${trendColor}`}>
          <TrendIcon className="w-3.5 h-3.5" />
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <div className="text-2xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{value}</div>
        <p className="text-[10px] text-zinc-500 flex items-center gap-1">
          <Info className="w-3 h-3 text-zinc-600" />
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
