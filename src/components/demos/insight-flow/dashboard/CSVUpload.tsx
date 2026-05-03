"use client";

import { useState, useCallback } from "react";
import { useDataStore } from "@/lib/demos/insight-flow/stores";
import { parseCSV, generateSampleData, getAutoInsights } from "@/lib/demos/insight-flow/data-utils";
import { Upload, Coffee, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function InsightFlowCSVUpload() {
  const { setData, setInsights, setIsLoading, isLoading } = useDataStore();
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = async (file: File) => {
    setIsLoading(true);
    try {
      const data = await parseCSV(file);
      setData(data, file.name);
      setInsights(getAutoInsights(data));
      toast.success(`File "${file.name}" uploaded and analyzed!`);
    } catch (error) {
      console.error("Upload failed", error);
      toast.error("Failed to parse CSV file.");
    } finally {
      setIsLoading(false);
    }
  };

  const loadSample = () => {
    setIsLoading(true);
    setTimeout(() => {
      const sample = generateSampleData();
      setData(sample, "urban-brew-sales.csv");
      setInsights(getAutoInsights(sample));
      setIsLoading(false);
      toast.success("Sample business data loaded.");
    }, 1000);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === "text/csv" || file.name.endsWith(".csv"))) {
      handleFileUpload(file);
    } else {
      toast.error("Please upload a valid CSV file.");
    }
  }, []);

  return (
    <div className="flex gap-4 items-center">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`
          relative flex items-center justify-center border-2 border-dashed rounded-xl px-6 py-2 transition-all cursor-pointer
          ${isDragging ? "border-indigo-500 bg-indigo-500/10" : "border-zinc-800 hover:border-zinc-700"}
        `}
        onClick={() => document.getElementById("csv-input")?.click()}
      >
        <input
          id="csv-input"
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
        />
        <div className="flex items-center gap-2 text-sm text-zinc-400">
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin text-indigo-500" /> : <Upload className="w-4 h-4" />}
          <span>{isLoading ? "Analyzing..." : "Upload CSV"}</span>
        </div>
      </div>

      <Button variant="outline" size="sm" onClick={loadSample} disabled={isLoading} className="gap-2 border-zinc-800 hover:bg-zinc-900 text-zinc-400">
        <Coffee className="w-4 h-4" />
        Load Sample
      </Button>
    </div>
  );
}
