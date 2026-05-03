"use client";

import Link from "next/link";

import { useDataStore } from "@/lib/demos/insight-flow/stores";
import { 
  BarChart3, 
  Database, 
  Table, 
  ChevronRight,
  Info
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useStore } from "@/lib/store";

export function InsightFlowSidebar() {
  const { fileName, stats } = useDataStore();
  const { setActiveDemo } = useStore();

  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-950 flex flex-col h-full overflow-y-auto">
      <div className="p-4 flex items-center gap-2 font-bold text-indigo-400 text-lg">
        <BarChart3 className="w-6 h-6" />
        InsightFlow
      </div>
      
      <Separator className="bg-zinc-800" />
      
      <div className="p-4 space-y-6">
        <section>
          <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <Database className="w-3 h-3" />
            Data Source
          </h3>
          {fileName ? (
            <div className="space-y-2">
              <div className="text-sm font-medium text-zinc-200 truncate" title={fileName}>
                {fileName}
              </div>
              <Badge variant="secondary" className="text-[10px] bg-zinc-900 border-zinc-800 text-zinc-400">
                {stats?.rowCount.toLocaleString()} rows detected
              </Badge>
            </div>
          ) : (
            <div className="text-sm text-zinc-600 italic">No data loaded</div>
          )}
        </section>

        {stats && (
          <section>
            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Table className="w-3 h-3" />
              Columns
            </h3>
            <div className="flex flex-wrap gap-1">
              {stats.columns.slice(0, 10).map((col: string) => (
                <Badge key={col} variant="outline" className="text-[10px] font-normal border-zinc-800 text-zinc-500">
                  {col}
                </Badge>
              ))}
              {stats.columns.length > 10 && (
                <Badge variant="outline" className="text-[10px] font-normal border-zinc-800 text-zinc-500">
                  +{stats.columns.length - 10} more
                </Badge>
              )}
            </div>
          </section>
        )}

        <section>
          <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <Info className="w-3 h-3" />
            Analysis Tips
          </h3>
          <ul className="text-xs text-zinc-500 space-y-2">
            <li className="flex gap-2">
              <ChevronRight className="w-3 h-3 shrink-0 text-indigo-500" />
              Ask about trends
            </li>
            <li className="flex gap-2">
              <ChevronRight className="w-3 h-3 shrink-0 text-indigo-500" />
              Compare categories
            </li>
            <li className="flex gap-2">
              <ChevronRight className="w-3 h-3 shrink-0 text-indigo-500" />
              Request forecasts
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-auto flex flex-col">
        <div className="p-4">
          <div className="p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/10">
            <p className="text-[10px] text-indigo-400 font-bold mb-1 uppercase tracking-widest">PRO TIP</p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Upload your sales CSV to see automated revenue forecasts.
            </p>
          </div>
        </div>
        
        <Separator className="bg-zinc-800" />
        
        <div className="p-4">
          <Link 
            href="/"
            onClick={() => setActiveDemo(null)}
            className="flex w-full items-center justify-center rounded-md text-zinc-500 hover:text-white hover:bg-zinc-900 text-xs font-bold py-2 px-4 transition-colors"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Portfolio
          </Link>
        </div>
      </div>
    </aside>
  );
}
