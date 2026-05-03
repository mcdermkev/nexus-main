"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calculator, 
  FileText, 
  TrendingDown, 
  ShieldCheck, 
  ArrowRight,
  Download,
  PlusCircle,
  Users
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { jsPDF } from "jspdf";
import "jspdf-autotable";

export default function AgentDashboard() {
  const [formData, setFormData] = useState({
    companyName: '',
    painPoints: '',
    weeklyHours: '',
    hourlyCost: '',
    internalLaborCost: '5000' // Realistic default project cost
  });

  const [quote, setQuote] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generateQuote = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/sales/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          painPoints: formData.painPoints,
          weeklyHours: formData.weeklyHours,
          hourlyCost: formData.hourlyCost,
          internalLaborCost: formData.internalLaborCost
        })
      });
      const data = await response.json();
      setQuote(data);
    } catch (error) {
      console.error('Error generating quote:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!quote) return;
    
    const doc = new jsPDF();
    const primaryColor = [37, 99, 235]; // Blue 600

    // Header
    doc.setFillColor(5, 5, 5);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("NEXUS AI SOLUTIONS", 20, 25);
    doc.setFontSize(10);
    doc.text("Sales Proposal & ROI Analysis", 20, 32);

    // Lead Info
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text(`Proposal for: ${formData.companyName || "Valued Lead"}`, 20, 55);
    doc.setFontSize(10);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 62);
    doc.text(`Recommended Solution: ${quote.recommendedService}`, 20, 68);

    // ROI Section
    doc.setFillColor(240, 253, 244); // Emerald 50
    doc.rect(20, 75, 170, 30, 'F');
    doc.setTextColor(5, 150, 105); // Emerald 600
    doc.setFontSize(10);
    doc.text("ESTIMATED ANNUAL BURN (Detected Inefficiency)", 30, 85);
    doc.setFontSize(18);
    doc.text(formatCurrency(quote.annualBurn), 30, 95);

    // Pricing Table
    const tableData = [
      ["Service Tier", "Standard Price", "Range (Min - Max)"],
      ["Pilot Phase", formatCurrency(quote.tiers.pilot.standard), `${formatCurrency(quote.tiers.pilot.min)} - ${formatCurrency(quote.tiers.pilot.max)}`],
      ["Full Build", formatCurrency(quote.tiers.build.standard), `${formatCurrency(quote.tiers.build.min)} - ${formatCurrency(quote.tiers.build.max)}`],
      ["Monthly Maintenance", formatCurrency(quote.tiers.maintenance.standard), `${formatCurrency(quote.tiers.maintenance.min)} - ${formatCurrency(quote.tiers.maintenance.max)}`],
    ];

    (doc as any).autoTable({
      startY: 115,
      head: [tableData[0]],
      body: tableData.slice(1),
      theme: 'grid',
      headStyles: { fillColor: primaryColor },
      styles: { fontSize: 10, cellPadding: 5 }
    });

    // Footer
    const finalY = (doc as any).lastAutoTable.finalY + 20;
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("Terms: This quote is valid for 30 days. Prices are based on operational data provided.", 20, finalY);
    
    doc.save(`Nexus_Quote_${formData.companyName.replace(/\s+/g, '_')}.pdf`);
  };

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-200 p-6 lg:p-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-5 space-y-8">
          <header className="space-y-2">
            <div className="flex items-center gap-2 text-blue-500 font-bold tracking-widest uppercase text-xs">
              <Users size={16} />
              1099 Agent Sales Portal
            </div>
            <h1 className="text-3xl font-bold text-white">Quote Generator</h1>
            <p className="text-zinc-500 text-sm italic">
              Empowering agents with real-time ROI and margin-compliant quotes.
            </p>
          </header>

          <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Lead Qualification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input 
                  id="companyName" 
                  name="companyName"
                  placeholder="Acme Corp" 
                  className="bg-zinc-950 border-zinc-800"
                  value={formData.companyName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="painPoints">Operational Pain Points / Description</Label>
                <textarea 
                  id="painPoints"
                  name="painPoints"
                  rows={3}
                  className="w-full rounded-md bg-zinc-950 border border-zinc-800 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="e.g. Too many customer tickets, slow recruiting cycle, manual invoice entry..."
                  value={formData.painPoints}
                  onChange={handleInputChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weeklyHours">Weekly Hours Lost</Label>
                  <Input 
                    id="weeklyHours"
                    name="weeklyHours"
                    type="number"
                    placeholder="40" 
                    className="bg-zinc-950 border-zinc-800"
                    value={formData.weeklyHours}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hourlyCost">Hourly Labor Cost ($)</Label>
                  <Input 
                    id="hourlyCost"
                    name="hourlyCost"
                    type="number"
                    placeholder="75" 
                    className="bg-zinc-950 border-zinc-800"
                    value={formData.hourlyCost}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <Button 
                onClick={generateQuote}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-6 rounded-xl transition-all"
                disabled={isLoading || !formData.painPoints || !formData.weeklyHours || !formData.hourlyCost}
              >
                {isLoading ? 'Calculating Logic...' : 'Generate AI Quote'}
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Output */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!quote ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-zinc-800 rounded-[2rem] bg-zinc-900/20"
              >
                <div className="h-20 w-20 rounded-full bg-blue-500/5 flex items-center justify-center mb-6">
                  <Calculator size={40} className="text-zinc-700" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-500 mb-2">Ready to crunch the numbers</h3>
                <p className="text-zinc-600 max-w-xs text-sm">
                  Input the lead's operational bottlenecks to generate a custom service recommendation and quote.
                </p>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                {/* ROI Highlight */}
                <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-8 rounded-[2rem] shadow-2xl shadow-emerald-900/20">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-white/20 text-white border-transparent">Efficiency Insight</Badge>
                    <TrendingDown className="text-white/50" />
                  </div>
                  <h2 className="text-white text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Estimated Annual Burn</h2>
                  <div className="text-5xl font-black text-white">{formatCurrency(quote.annualBurn)}</div>
                  <p className="text-emerald-100/70 mt-2 text-sm italic">
                    Based on {formData.weeklyHours} hours/week wasted at {formatCurrency(Number(formData.hourlyCost))}/hr.
                  </p>
                </div>

                {/* Recommendation */}
                <Card className="bg-zinc-900 border-zinc-800 overflow-hidden">
                  <div className="p-1 bg-gradient-to-r from-blue-600 to-cyan-500" />
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-[10px] uppercase font-black tracking-[0.2em] text-blue-400 mb-1">Recommended Solution</p>
                        <h3 className="text-3xl font-black text-white">{quote.recommendedService}</h3>
                      </div>
                      <ShieldCheck size={48} className="text-blue-500/20" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[quote.tiers.pilot, quote.tiers.build, quote.tiers.maintenance].map((tier) => (
                        <div key={tier.name} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
                          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{tier.name}</p>
                          <div className="space-y-1">
                            <div className="text-lg font-bold text-white">{formatCurrency(tier.standard)}</div>
                            <div className="flex items-center justify-between text-[10px] text-zinc-500">
                              <span>Min: {formatCurrency(tier.min)}</span>
                              <span>Max: {formatCurrency(tier.max)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator className="my-8 bg-zinc-800" />

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button 
                        onClick={downloadPDF}
                        className="flex-1 bg-white text-black hover:bg-zinc-200 font-bold py-6 rounded-xl"
                      >
                        <Download className="mr-2" size={18} />
                        Generate PDF Proposal
                      </Button>
                      <Button variant="outline" className="flex-1 border-zinc-800 hover:bg-zinc-800 py-6 rounded-xl">
                        <PlusCircle className="mr-2" size={18} />
                        Save to CRM
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
