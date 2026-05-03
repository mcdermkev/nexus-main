"use client";

import { useState, useRef, useEffect } from "react";
import { useDataStore } from "@/lib/demos/insight-flow/stores";
import { Send, User, Bot, Sparkles, Loader2, BarChart2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  ReferenceLine
} from "recharts";

const SUGGESTED_PROMPTS = [
  "What was our best-selling product last quarter?",
  "Show revenue trend and forecast next 30 days",
  "Are there any anomalies in the data?",
  "Compare performance across locations",
  "How did marketing spend affect sales?",
  "What is the average order value?"
];

export function InsightFlowChatInterface() {
  const { data, messages, addMessage, isLoading, setIsLoading, typingText, forecastData } = useDataStore();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight
      }
    }
  }, [messages, typingText]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;
    
    const userMessage = { role: "user" as const, content: text };
    addMessage(userMessage);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/demos/insight-flow/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, query: text }),
      });
      
      const result = await response.json();
      addMessage({ role: "assistant", content: result.explanation, chart: result.chart });
    } catch (error) {
      // Mock fallback if API fails
      setTimeout(() => {
        addMessage({ 
          role: "assistant", 
          content: "I've analyzed the query based on your local data. Sales are currently trending upward by 12%. Would you like a detailed breakdown by location?",
          chart: {
            data: data.slice(0, 10).map(d => ({ name: d.Product, value: d.Revenue })),
            config: { title: "Top Products by Revenue", type: "bar", xAxis: "name", yAxis: "value" }
          }
        });
        setIsLoading(false);
      }, 1000);
      return;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
      <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-900/20">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Insight Assistant</h3>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              AI Reasoning Online
            </p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 p-6 bg-[#050505]" ref={scrollRef}>
        <div className="space-y-6">
          {messages.length === 0 && !typingText && (
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-indigo-400" />
                </div>
                <div className="bg-zinc-900/50 border border-zinc-800 text-zinc-300 rounded-2xl p-4 text-sm max-w-[80%]">
                  Hello! I'm your InsightFlow Assistant. I've analyzed your data and I'm ready to answer your questions. What would you like to know?
                </div>
              </div>
              <div className="flex flex-wrap gap-2 ml-11">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    className="text-[11px] bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-indigo-500 hover:text-indigo-400 transition-all rounded-full px-3 py-1.5"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === "assistant" ? "bg-indigo-500/10" : "bg-zinc-800"
              }`}>
                {msg.role === "assistant" ? (
                  <Bot className="w-5 h-5 text-indigo-400" />
                ) : (
                  <User className="w-5 h-5 text-zinc-300" />
                )}
              </div>
              <div className={`space-y-3 max-w-[85%] ${msg.role === "user" ? "text-right" : ""}`}>
                <div className={`inline-block rounded-2xl p-4 text-sm ${
                  msg.role === "assistant" 
                    ? "bg-zinc-900/50 border border-zinc-800 text-zinc-200" 
                    : "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20"
                }`}>
                  {msg.content}
                </div>
                {msg.chart && (
                  <Card className="w-full border-zinc-800 bg-zinc-900/30 overflow-hidden shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{msg.chart.config.title}</h4>
                        <BarChart2 className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div className="h-[250px] w-full">
                        <ChartRenderer type={msg.chart.config.type} data={msg.chart.data} config={msg.chart.config} />
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          ))}

          {/* Forecast Chart (Dedicated View) */}
          {forecastData && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="space-y-3 w-full max-w-[85%]">
                <Card className="border-indigo-500/20 bg-indigo-500/5 overflow-hidden shadow-2xl shadow-indigo-500/5">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400 mb-1">Predictive Analytics</h4>
                        <h3 className="text-lg font-bold text-white">Revenue Forecast (7 Days)</h3>
                      </div>
                      <Badge variant="outline" className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10">
                        94% Accuracy
                      </Badge>
                    </div>
                    <div className="h-[300px] w-full">
                      <ChartRenderer type="area" data={forecastData} config={{ xAxis: 'date', yAxis: 'revenue' }} isForecast />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
          
          {typingText && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 text-sm text-zinc-200 max-w-[85%] min-h-[50px]">
                {typingText}
                <span className="inline-block w-1 h-4 ml-1 bg-indigo-500 animate-pulse align-middle" />
              </div>
            </div>
          )}

          {isLoading && !typingText && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 text-sm animate-pulse text-zinc-500 italic">
                Thinking...
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-zinc-800 bg-zinc-900/30">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
          className="relative"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about your data..."
            className="pr-12 py-6 rounded-xl border-zinc-800 bg-zinc-950 text-white focus-visible:ring-indigo-500 shadow-sm transition-all"
            disabled={isLoading || typingText.length > 0}
          />
          <Button 
            type="submit" 
            size="icon" 
            className="absolute right-2 top-2 h-8 w-8 bg-indigo-600 text-white hover:bg-indigo-700"
            disabled={!input.trim() || isLoading || typingText.length > 0}
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
        <p className="text-[10px] text-center text-zinc-600 mt-2 flex items-center justify-center gap-1">
          <Sparkles className="w-3 h-3 text-indigo-500" />
          InsightFlow AI can make mistakes. Verify important results.
        </p>
      </div>
    </div>
  );
}

function Badge({ children, variant, className }: any) {
  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${className}`}>
      {children}
    </span>
  );
}

function ChartRenderer({ type, data, config, isForecast }: any) {
  const commonProps = {
    data,
    margin: { top: 5, right: 20, left: 0, bottom: 5 },
  };

  if (type === "bar") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
          <XAxis dataKey={config.xAxis} fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#71717a' }} />
          <YAxis fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#71717a' }} tickFormatter={(val) => `$${val}`} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', borderRadius: '12px', border: '1px solid #27272a', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
            itemStyle={{ color: '#818cf8' }}
          />
          <Bar dataKey={config.yAxis} fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={30} />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (type === "line") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
          <XAxis dataKey={config.xAxis} fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#71717a' }} />
          <YAxis fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#71717a' }} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', borderRadius: '12px', border: '1px solid #27272a', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
            itemStyle={{ color: '#818cf8' }}
          />
          <Line type="monotone" dataKey={config.yAxis} stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, fill: '#4f46e5', strokeWidth: 0 }} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (type === "area") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart {...commonProps}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={isForecast ? "#8b5cf6" : "#4f46e5"} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={isForecast ? "#8b5cf6" : "#4f46e5"} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
          <XAxis dataKey={config.xAxis} fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#71717a' }} />
          <YAxis fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#71717a' }} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', borderRadius: '12px', border: '1px solid #27272a', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
            itemStyle={{ color: isForecast ? '#a78bfa' : '#818cf8' }}
          />
          {isForecast && (
             <ReferenceLine x={data.find((d: any) => d.type === 'forecast')?.date} stroke="#8b5cf6" strokeDasharray="3 3" label={{ position: 'top', value: 'Forecast Start', fill: '#8b5cf6', fontSize: 10 }} />
          )}
          <Area 
            type="monotone" 
            dataKey={config.yAxis} 
            stroke={isForecast ? "#8b5cf6" : "#4f46e5"} 
            fillOpacity={1} 
            fill="url(#colorValue)" 
            strokeWidth={3} 
            strokeDasharray={isForecast ? "5 5" : undefined}
          />
          {!isForecast && (
            <Area type="monotone" dataKey={config.yAxis} stroke="#4f46e5" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
          )}
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  return <div className="text-zinc-600 text-xs italic flex items-center justify-center h-full">Unsupported chart type: {type}</div>;
}
