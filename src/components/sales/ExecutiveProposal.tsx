"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Clock, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Layers,
  BarChart3,
  Users,
  MessageSquare,
  Workflow,
  Globe,
  Database,
  Search,
  FileJson,
  Cpu,
  HelpCircle,
  Plus,
  Settings,
  Shield,
  Palette,
  Download
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import { toast } from "sonner";
import confetti from 'canvas-confetti';
import { cn } from "@/lib/utils";
import * as Slider from '@radix-ui/react-slider';
import * as Switch from '@radix-ui/react-switch';
import * as Tooltip from '@radix-ui/react-tooltip';
import { generateSOW } from '@/app/proposals/actions';

interface Module {
  id: string;
  name: string;
  capex: number;
  opex: number;
  icon: React.ReactNode;
  description: string;
  locked?: boolean;
}

const MODULES: Module[] = [
  { 
    id: 'base', 
    name: 'Base Architecture', 
    capex: 20000, 
    opex: 0, 
    icon: <Layers size={20} />, 
    description: 'Core infrastructure, security protocols, and foundation models.',
    locked: true 
  },
  { 
    id: 'support-forge', 
    name: 'SupportForge', 
    capex: 15000, 
    opex: 500, 
    icon: <MessageSquare size={20} />, 
    description: 'Autonomous support agent with RAG integration.' 
  },
  { 
    id: 'insight-flow', 
    name: 'InsightFlow', 
    capex: 15000, 
    opex: 500, 
    icon: <BarChart3 size={20} />, 
    description: 'Predictive BI and natural language data querying.' 
  },
  { 
    id: 'process-pilot', 
    name: 'ProcessPilot', 
    capex: 20000, 
    opex: 750, 
    icon: <Workflow size={20} />, 
    description: 'End-to-end workflow automation and document parsing.' 
  },
  { 
    id: 'talent-flow', 
    name: 'TalentFlow', 
    capex: 25000, 
    opex: 1000, 
    icon: <Users size={20} />, 
    description: 'AI-driven recruitment and candidate ranking engine.' 
  },
  { 
    id: 'nexus-crm', 
    name: 'Nexus OS CRM', 
    capex: 30000, 
    opex: 1200, 
    icon: <Globe size={20} />, 
    description: 'The God-Mode Agent Portal. AI-powered unified lead profiles and command-strip execution.' 
  },
];

const BASE_TEMPLATES = [
  { id: 'support', label: 'SupportForge Base', price: 2000, icon: <MessageSquare size={18} />, description: 'Omnichannel customer support foundation.' },
  { id: 'insight', label: 'InsightFlow Base', price: 2500, icon: <BarChart3 size={18} />, description: 'Predictive BI and data orchestration.' },
  { id: 'process', label: 'ProcessPilot Base', price: 4000, icon: <Workflow size={18} />, description: 'Back-office task & document orchestration.' },
  { id: 'talent', label: 'TalentFlow Base', price: 3000, icon: <Users size={18} />, description: 'High-speed recruiting & HR automation.' },
  { id: 'persona', label: 'PersonaForge Base', price: 3500, icon: <Zap size={18} />, description: 'Behavioral AI and persona-driven marketing.' },
  { id: 'crm', label: 'Nexus CRM Tenant', price: 5000, icon: <Globe size={18} />, description: 'Enterprise-grade AI CRM infrastructure.' },
  { id: 'custom', label: 'Custom Canvas', price: 1500, icon: <Cpu size={18} />, description: 'A blank slate for unique AI workflows.' }
];

const FEATURE_ADDONS: Record<string, { id: string; label: string; price: number; description: string; default?: boolean }[]> = {
  support: [
    { id: 'voice', label: 'Voice AI Integration', price: 1000, description: 'Real-time voice synthesis and telephony.' },
    { id: 'whatsapp', label: 'WhatsApp Bridge', price: 600, description: 'Connect agent to WhatsApp Business API.', default: true },
    { id: 'sentiment', label: 'Sentiment Analysis', price: 400, description: 'Detect customer frustration in real-time.', default: true }
  ],
  insight: [
    { id: 'bi-dash', label: 'Custom BI Dashboard', price: 1000, description: 'Tailored visualization of key metrics.', default: true },
    { id: 'db-sync', label: 'Live Database Sync', price: 1500, description: 'Real-time connection to external DBs.', default: true }
  ],
  process: [
    { id: 'doc-scan', label: 'AI Document Scanning', price: 1500, description: 'Parse complex PDFs and images.', default: true },
    { id: 'erp', label: 'ERP Data Sync', price: 2000, description: 'Sync with SAP, Oracle, or NetSuite.' },
    { id: 'approval', label: 'Multi-Step Approval Logic', price: 800, description: 'Autonomous internal sign-offs.', default: true }
  ],
  talent: [
    { id: 'jd-forge', label: 'JD Forge Generator', price: 500, description: 'AI-optimized job descriptions.', default: true },
    { id: 'email', label: 'Auto-Candidate Emailing', price: 800, description: 'Personalized outbound at scale.', default: true },
    { id: 'linkedin', label: 'LinkedIn Scraping Integration', price: 1200, description: 'Direct talent pool extraction.' }
  ],
  persona: [
    { id: 'ab-test', label: 'Automated A/B Testing', price: 800, description: 'AI-driven variant optimization.', default: true },
    { id: 'social-sync', label: 'Social Media Sync', price: 600, description: 'Direct posting and engagement tracking.', default: true }
  ],
  crm: [
    { id: 'white-label', label: 'White-label Branding', price: 2000, description: 'Custom domain and branding throughout.', default: false },
    { id: 'migration', label: 'Legacy Data Migration', price: 3000, description: 'One-time transfer from old systems.', default: true }
  ],
  custom: [
    { id: 'api', label: 'Custom API Hook', price: 500, description: 'Connect to any REST/GraphQL endpoint.' },
    { id: 'dashboard', label: 'Custom Analytics View', price: 1000, description: 'Tailored BI visualization.' }
  ]
};

const RETAINERS = [
  { id: 'standard', label: 'Standard', price: 299, tokens: '50k/mo', tooltip: 'Up to 5k actions/mo. Standard cloud routing.' },
  { id: 'pro', label: 'Pro', price: 499, tokens: '150k/mo', tooltip: '25k actions/mo. Dedicated document vector DB.' },
  { id: 'elite', label: 'Elite', price: 799, tokens: '500k/mo', tooltip: 'Unlimited BYOK actions. Heavy multi-agent orchestrations.' }
];

interface ExecutiveProposalProps {
  initialModules?: string[];
  isPulsing?: boolean;
  isDemoMode?: boolean;
}

export default function ExecutiveProposal({ initialModules, isPulsing, isDemoMode = true }: ExecutiveProposalProps) {
  // Enterprise State
  const [selectedModules, setSelectedModules] = useState<string[]>(initialModules || ['base']);
  
  // SMB State
  const [baseTemplateId, setBaseTemplateId] = useState('support');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedRetainer, setSelectedRetainer] = useState('standard');
  const [showCommission, setShowCommission] = useState(false);
  
  // Wildcard State
  const [isCustomFeatureEnabled, setIsCustomFeatureEnabled] = useState(false);
  const [customFeatureName, setCustomFeatureName] = useState('');
  const [customFeaturePrice, setCustomFeaturePrice] = useState(1000);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDraftSent, setIsDraftSent] = useState(false);
  const [lastGeneratedSOW, setLastGeneratedSOW] = useState<string>("");

  const downloadPDF = () => {
    const doc = new jsPDF();
    const primaryColor = isDemoMode ? [37, 99, 235] : [16, 185, 129]; // Blue or Emerald
    
    // Header
    doc.setFillColor(5, 5, 5);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("NEXUS AI SOLUTIONS", 20, 25);
    doc.setFontSize(10);
    doc.text(isDemoMode ? "Architectural Statement of Work" : "AI Employee Hire Agreement", 20, 32);

    // Lead Info
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text(`Proposal for: Acme Corp`, 20, 55);
    doc.setFontSize(10);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 62);
    
    const baseLabel = !isDemoMode ? BASE_TEMPLATES.find(b => b.id === baseTemplateId)?.label : 'Enterprise Suite';
    doc.text(`Architecture: ${baseLabel}`, 20, 68);

    // Pricing Table
    const tableData = [
      ["Investment Component", "Type", "Total"],
      ["Base Architecture", "CapEx", isDemoMode ? `$${(currentCapEx / 1000).toFixed(0)}k` : `$${BASE_TEMPLATES.find(b => b.id === baseTemplateId)?.price.toLocaleString()}`],
    ];

    if (!isDemoMode) {
      selectedFeatures.forEach(fId => {
        const feat = FEATURE_ADDONS[baseTemplateId].find(f => f.id === fId);
        if (feat) tableData.push([feat.label, "CapEx Add-on", `$${feat.price.toLocaleString()}`]);
      });
    } else {
      selectedModules.filter(id => id !== 'base').forEach(id => {
        const mod = MODULES.find(m => m.id === id);
        if (mod) tableData.push([mod.name, "Module CapEx", `$${(mod.capex / 1000).toFixed(0)}k`]);
      });
    }

    if (isCustomFeatureEnabled && customFeatureName) {
      tableData.push([`Custom: ${customFeatureName}`, "Wildcard Add-on", `$${customFeaturePrice.toLocaleString()}`]);
    }

    tableData.push(["Compute Retainer", "Monthly OpEx", `$${currentOpEx.toLocaleString()}/mo`]);

    (doc as any).autoTable({
      startY: 80,
      head: [tableData[0]],
      body: tableData.slice(1),
      theme: 'grid',
      headStyles: { fillColor: primaryColor },
      styles: { fontSize: 10, cellPadding: 5 }
    });

    // SOW Content
    const finalY = (doc as any).lastAutoTable.finalY + 15;
    doc.setFontSize(12);
    doc.text("Executive Summary & Terms", 20, finalY);
    doc.setFontSize(8);
    const splitText = doc.splitTextToSize(lastGeneratedSOW || "Contact your lead architect for full execution details.", 170);
    doc.text(splitText, 20, finalY + 10);
    
    doc.save(`Nexus_${isDemoMode ? 'SOW' : 'Hire'}_Acme_Corp.pdf`);
  };

  // Initialize default features when base changes
  useEffect(() => {
    const defaults = FEATURE_ADDONS[baseTemplateId]
      .filter(f => f.default)
      .map(f => f.id);
    setSelectedFeatures(defaults);
  }, [baseTemplateId]);

  // Totals Calculation
  const enterpriseCapEx = MODULES.reduce((sum, m) => selectedModules.includes(m.id) ? sum + m.capex : sum, 0);
  const enterpriseOpEx = MODULES.reduce((sum, m) => selectedModules.includes(m.id) ? sum + m.opex : sum, 0);
  
  const basePrice = BASE_TEMPLATES.find(b => b.id === baseTemplateId)?.price || 0;
  const featuresPrice = FEATURE_ADDONS[baseTemplateId]
    .filter(f => selectedFeatures.includes(f.id))
    .reduce((sum, f) => sum + f.price, 0);
  
  const wildcardPrice = isCustomFeatureEnabled ? customFeaturePrice : 0;
  
  const smbCapEx = basePrice + featuresPrice + wildcardPrice;
  const smbOpEx = RETAINERS.find(r => r.id === selectedRetainer)?.price || 0;

  const currentCapEx = isDemoMode ? enterpriseCapEx : smbCapEx;
  const currentOpEx = isDemoMode ? enterpriseOpEx : smbOpEx;

  // Onboarding Sprint Logic
  const getTotalDays = () => {
    if (currentCapEx < 3000) return 7;
    if (currentCapEx <= 6000) return 14;
    return 21;
  };
  const totalDays = isDemoMode ? (4 + (selectedModules.length - 1) * 2) * 7 : getTotalDays();

  const toggleModule = (id: string) => {
    if (id === 'base') return;
    setSelectedModules(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const toggleFeature = (id: string) => {
    setSelectedFeatures(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const handleGenerateSOW = async () => {
    setIsGenerating(true);
    setShowCommission(false);
    try {
      const sowContent = await generateSOW({
        companyName: 'Acme Corp',
        totalCapEx: currentCapEx,
        totalOpEx: currentOpEx,
        details: {
          complexityLabel: !isDemoMode ? BASE_TEMPLATES.find(b => b.id === baseTemplateId)?.label : 'Enterprise Architecture',
          customFeature: isCustomFeatureEnabled ? { name: customFeatureName, price: customFeaturePrice } : null
        }
      }, isDemoMode);
      
      setLastGeneratedSOW(sowContent);
      console.log('Generated SOW Content:', sowContent);
      
      setIsDraftSent(true);
      toast.success(isDemoMode ? "Proposal Sent Successfully" : "Hire Agreement Generated", {
        description: isDemoMode 
          ? "The Executive SOW has been dispatched to the client."
          : "Your Fractional AI Employee contract has been forged.",
      });
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: isDemoMode ? ['#3b82f6', '#8b5cf6', '#ffffff'] : ['#10b981', '#3b82f6', '#ffffff']
      });
    } catch (error) {
      toast.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  if (isDraftSent) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center min-h-[60vh] text-center"
      >
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 border relative ${
          isDemoMode ? 'bg-emerald-500/20 border-emerald-500/50' : 'bg-blue-500/20 border-blue-500/50'
        }`}>
          <CheckCircle2 size={48} className={isDemoMode ? "text-emerald-400" : "text-blue-400"} />
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 2 }}
            className={`absolute inset-0 rounded-full ${isDemoMode ? 'bg-emerald-500/20' : 'bg-blue-500/20'}`}
          />
        </div>
        <h2 className="text-4xl font-black mb-4 tracking-tighter uppercase">
          {isDemoMode ? "Proposal Dispatched" : "Contract Generated"}
        </h2>
        <p className="text-zinc-500 max-w-md mb-12 font-medium">
          {isDemoMode 
            ? "The Executive Statement of Work for Acme Corp has been generated and sent to procurement."
            : "Your Fractional AI Employee proposal is ready. Time to hire your new digital dispatcher."}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            onClick={downloadPDF}
            className={cn(
              "px-10 py-6 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-2",
              isDemoMode ? "bg-blue-600 hover:bg-blue-500" : "bg-emerald-500 hover:bg-emerald-400"
            )}
          >
            <Download size={16} />
            Download PDF
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setIsDraftSent(false)}
            className="border-white/10 hover:bg-white/5 px-8 py-6 rounded-2xl font-black uppercase tracking-widest text-xs"
          >
            Return to Estimator
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-12 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <Badge className={cn(
            "uppercase tracking-widest px-4 py-1 border",
            isDemoMode ? "bg-blue-500/10 text-blue-400 border-blue-500/20" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
          )}>
            {isDemoMode ? "Enterprise Architecture" : "Custom AI Assistant Builder"}
          </Badge>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">
            {isDemoMode ? "Architectural" : "AI Template"}{" "}
            <span className={cn(
              "text-transparent bg-clip-text bg-gradient-to-r",
              isDemoMode ? "from-blue-400 to-purple-600" : "from-emerald-400 to-blue-500"
            )}>
              Estimator
            </span>
          </h1>
          <p className="text-zinc-500 font-medium">
            {isDemoMode 
              ? "Design the multi-million dollar transformation for Acme Corp." 
              : "Select a base template and customize your AI employee's skill set."}
          </p>
        </div>
        <div className="flex gap-4 p-4 glass-morphism rounded-2xl border border-white/10">
          <div className="text-right border-r border-white/10 pr-6">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">One-Time Build Fee</p>
            <p className="text-2xl font-black text-white">
              {isDemoMode ? `$${(currentCapEx / 1000).toFixed(0)}k` : `$${currentCapEx.toLocaleString()}`}
            </p>
          </div>
          <div className="text-right pl-2">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Monthly Maintenance</p>
            <p className={cn(
              "text-2xl font-black",
              isDemoMode ? "text-blue-400" : "text-emerald-400"
            )}>${currentOpEx.toLocaleString()}</p>
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Estimator Content */}
        <div className="lg:col-span-8 space-y-10">
          <AnimatePresence mode="wait">
            {isDemoMode ? (
              <motion.div
                key="enterprise-grid"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="grid md:grid-cols-2 gap-4"
              >
                {MODULES.map((module) => (
                  <motion.div
                    key={module.id}
                    whileHover={!module.locked ? { scale: 1.02, y: -2 } : {}}
                    whileTap={!module.locked ? { scale: 0.98 } : {}}
                    onClick={() => toggleModule(module.id)}
                    className={`relative p-6 rounded-[2rem] border-2 cursor-pointer transition-all duration-300 flex flex-col ${
                      selectedModules.includes(module.id)
                        ? 'bg-blue-600/10 border-blue-500/50 shadow-lg shadow-blue-500/10'
                        : 'bg-zinc-900/40 border-white/5 grayscale hover:grayscale-0'
                    } ${module.locked ? 'cursor-default ring-1 ring-white/10 ring-offset-2 ring-offset-black' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        selectedModules.includes(module.id) ? 'bg-blue-500 text-white' : 'bg-zinc-800 text-zinc-500'
                      }`}>
                        {module.icon}
                      </div>
                      {module.locked ? (
                        <Badge className="bg-zinc-800 text-zinc-400 border-transparent">REQUIRED</Badge>
                      ) : (
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          selectedModules.includes(module.id) ? 'bg-blue-500 border-blue-500' : 'border-white/10'
                        }`}>
                          {selectedModules.includes(module.id) && <CheckCircle2 size={14} className="text-white" />}
                        </div>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-black uppercase tracking-tight mb-2">{module.name}</h3>
                    <p className="text-zinc-500 text-xs mb-6 flex-1">{module.description}</p>
                    
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Base Cost</p>
                        <p className="font-bold text-sm text-white">${(module.capex / 1000).toFixed(0)}k</p>
                      </div>
                      {module.opex > 0 && (
                        <div className="text-right space-y-1">
                          <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Monthly</p>
                          <p className="font-bold text-sm text-blue-400">+${module.opex}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="smb-builder"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-10"
              >
                {/* Base Template Selector */}
                <div className="space-y-6">
                  <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500 ml-2">1. Select Base Architecture</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {BASE_TEMPLATES.map((template) => (
                      <motion.div
                        key={template.id}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setBaseTemplateId(template.id)}
                        className={cn(
                          "p-6 rounded-[2rem] border-2 cursor-pointer transition-all flex flex-col items-center text-center gap-3 relative overflow-hidden",
                          baseTemplateId === template.id 
                            ? "bg-emerald-600/10 border-emerald-500/50 shadow-lg shadow-emerald-500/10" 
                            : "bg-zinc-900/40 border-white/5 hover:border-white/20"
                        )}
                      >
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                          baseTemplateId === template.id ? "bg-emerald-500 text-white" : "bg-zinc-800 text-zinc-500"
                        )}>
                          {template.icon}
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-tight text-white mb-1 leading-tight">{template.label}</p>
                          <p className="text-xs font-bold text-emerald-400">${template.price.toLocaleString()}</p>
                        </div>
                        {baseTemplateId === template.id && (
                          <motion.div layoutId="base-active" className="absolute top-2 right-2">
                            <CheckCircle2 size={16} className="text-emerald-500" />
                          </motion.div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Feature Add-ons */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between ml-2">
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500">2. Assistant Capability (Skills)</h3>
                    <Badge variant="outline" className="text-[8px] uppercase tracking-tighter opacity-50">Modular Pricing</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {FEATURE_ADDONS[baseTemplateId].map((feature) => (
                        <motion.div
                          key={feature.id}
                          layout
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          onClick={() => toggleFeature(feature.id)}
                          className={cn(
                            "glass-morphism p-6 rounded-[2rem] border cursor-pointer transition-all flex items-center justify-between group",
                            selectedFeatures.includes(feature.id) 
                              ? "border-blue-500/50 bg-blue-500/5" 
                              : "border-white/5 bg-white/2 hover:border-white/10"
                          )}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <p className="text-xs font-black uppercase tracking-tight text-white">{feature.label}</p>
                              {feature.default && <Badge className="bg-zinc-800 text-[8px] h-4 px-1.5">CORE</Badge>}
                            </div>
                            <p className="text-[10px] text-zinc-500">{feature.description}</p>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <Switch.Root 
                              checked={selectedFeatures.includes(feature.id)}
                              onCheckedChange={() => toggleFeature(feature.id)}
                              className={cn(
                                "w-9 h-5 rounded-full relative shadow-inner transition-colors focus:outline-none",
                                selectedFeatures.includes(feature.id) ? "bg-blue-500" : "bg-zinc-700"
                              )}
                            >
                              <Switch.Thumb className="block w-3 h-3 bg-white rounded-full transition-transform duration-100 translate-x-1 will-change-transform data-[state=checked]:translate-x-5" />
                            </Switch.Root>
                            <p className="text-[10px] font-bold text-blue-400">+${feature.price}</p>
                          </div>
                        </motion.div>
                      ))}

                      {/* Wildcard Custom Add-on */}
                      <motion.div
                        layout
                        className={cn(
                          "glass-morphism p-6 rounded-[2rem] border transition-all flex flex-col gap-4 col-span-full",
                          isCustomFeatureEnabled ? "border-purple-500/50 bg-purple-500/5" : "border-white/5 bg-white/2"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Settings size={18} className="text-zinc-500" />
                            <p className="text-xs font-black uppercase tracking-tight text-white">Connect Your Tools</p>
                          </div>
                          <Switch.Root 
                            checked={isCustomFeatureEnabled}
                            onCheckedChange={setIsCustomFeatureEnabled}
                            className={cn(
                              "w-9 h-5 rounded-full relative shadow-inner transition-colors focus:outline-none",
                              isCustomFeatureEnabled ? "bg-purple-500" : "bg-zinc-700"
                            )}
                          >
                            <Switch.Thumb className="block w-3 h-3 bg-white rounded-full transition-transform duration-100 translate-x-1 will-change-transform data-[state=checked]:translate-x-5" />
                          </Switch.Root>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest ml-1">Feature Name</label>
                            <input 
                              type="text"
                              value={customFeatureName}
                              onChange={(e) => setCustomFeatureName(e.target.value)}
                              placeholder="e.g. Legacy Mainframe Sync"
                              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white placeholder:text-zinc-700 focus:outline-none focus:border-purple-500/50 transition-colors"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest ml-1">Price ($)</label>
                            <input 
                              type="number"
                              value={customFeaturePrice}
                              onChange={(e) => setCustomFeaturePrice(Number(e.target.value))}
                              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                            />
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Retainers */}
                <div className="space-y-6">
                   <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500 ml-2">3. Software & Maintenance (Monthly)</h3>
                   <Tooltip.Provider>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                       {RETAINERS.map((ret) => (
                         <Tooltip.Root key={ret.id}>
                           <Tooltip.Trigger asChild>
                             <motion.div 
                               whileHover={{ scale: 1.02 }}
                               whileTap={{ scale: 0.98 }}
                               onClick={() => setSelectedRetainer(ret.id)}
                               className={cn(
                                 "p-6 rounded-[2.5rem] border-2 cursor-pointer transition-all flex flex-col gap-2 relative overflow-hidden group",
                                 selectedRetainer === ret.id 
                                   ? "border-emerald-500 bg-emerald-500/10" 
                                   : "border-white/5 bg-zinc-900/40"
                               )}
                             >
                               <div className="absolute top-4 right-4">
                                 <HelpCircle size={14} className="text-zinc-600 group-hover:text-emerald-500 transition-colors" />
                               </div>
                               {selectedRetainer === ret.id && (
                                 <motion.div layoutId="ret-active" className="absolute -bottom-1 -right-1 opacity-20">
                                   <Zap size={80} className="text-emerald-500" />
                                 </motion.div>
                               )}
                               <p className="text-xs font-black uppercase tracking-widest text-zinc-500">{ret.label}</p>
                               <h4 className="text-3xl font-black">${ret.price}<span className="text-sm text-zinc-500 font-bold">/mo</span></h4>
                               <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mt-2">{ret.tokens}</p>
                             </motion.div>
                           </Tooltip.Trigger>
                           <Tooltip.Portal>
                             <Tooltip.Content 
                               className="bg-zinc-900 text-white text-[10px] font-bold px-3 py-2 rounded-lg border border-white/10 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200"
                               sideOffset={5}
                             >
                               {ret.tooltip}
                               <Tooltip.Arrow className="fill-zinc-900" />
                             </Tooltip.Content>
                           </Tooltip.Portal>
                         </Tooltip.Root>
                       ))}
                     </div>
                   </Tooltip.Provider>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Investment Summary & SOW */}
        <div className="lg:col-span-4 space-y-8">
          <div className={cn(
            "glass-morphism p-8 rounded-[2.5rem] border space-y-8 transition-colors duration-500",
            isDemoMode ? "border-blue-500/20" : "border-emerald-500/20"
          )}>
            <h3 
              onDoubleClick={() => setShowCommission(!showCommission)}
              className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500 cursor-default select-none"
            >
              Investment Summary
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-zinc-400">{isDemoMode ? "Selected Modules" : "Base Template"}
                </span>
                <span className="text-white font-bold">
                  {isDemoMode ? selectedModules.length : BASE_TEMPLATES.find(b => b.id === baseTemplateId)?.label}
                </span>
              </div>
              
              {!isDemoMode && (selectedFeatures.length > 0 || isCustomFeatureEnabled) && (
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="text-zinc-400">Skill Add-ons</span>
                  <span className="text-white font-bold">{selectedFeatures.length + (isCustomFeatureEnabled ? 1 : 0)} Active</span>
                </div>
              )}

              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-zinc-400">{isDemoMode ? "Platform Licensing" : "One-Time Build Fee"}</span>
                <span className="text-white font-bold">
                  {isDemoMode ? "$20,000" : `$${smbCapEx.toLocaleString()}`}
                </span>
              </div>

              {isDemoMode && (
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="text-zinc-400">Module Integration</span>
                  <span className="text-white font-bold">${(enterpriseCapEx - 20000).toLocaleString()}</span>
                </div>
              )}

              <div className="h-px bg-white/5 my-4" />
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Total Initial</p>
                  <p className="text-4xl font-black text-white">
                    {isDemoMode ? `$${(currentCapEx / 1000).toFixed(0)}k` : `$${currentCapEx.toLocaleString()}`}
                  </p>
                </div>
                <div className="text-right">
                  <p className={cn(
                    "text-xs font-bold",
                    isDemoMode ? "text-blue-400" : "text-emerald-400"
                  )}>+ ${currentOpEx}/mo</p>
                </div>
              </div>

              <AnimatePresence>
                {showCommission && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-zinc-950/50 border border-white/5 rounded-2xl p-4 space-y-3">
                      <p className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-1">Agent Ledger [CONFIDENTIAL]</p>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase">Upfront Payout (35%)</span>
                        <span className="text-sm font-black text-purple-400">
                          +${(currentCapEx * 0.35).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase">Monthly Passive (15%)</span>
                        <span className="text-sm font-black text-amber-400">
                          +${(currentOpEx * 0.15).toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button 
              onClick={handleGenerateSOW}
              disabled={isGenerating || (isDemoMode && selectedModules.length === 1)}
              className={cn(
                "w-full py-8 rounded-2xl font-black text-sm uppercase tracking-widest transition-all",
                isPulsing && !isGenerating 
                  ? "bg-blue-600 animate-pulse shadow-[0_0_20px_rgba(37,99,235,0.5)]" 
                  : isDemoMode ? "bg-white text-black hover:bg-zinc-200" : "bg-emerald-500 text-white hover:bg-emerald-400"
              )}
            >
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div 
                    key="generating"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 border-3 border-white/20 border-t-white rounded-full animate-spin" />
                    Forging {isDemoMode ? 'Contract' : 'Hire'}...
                  </motion.div>
                ) : (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3"
                  >
                    {isDemoMode ? "Generate SOW" : "Generate Hire Terms"}
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </div>

          <div className="glass-morphism p-8 rounded-[2.5rem] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500">
                {isDemoMode ? "Deployment Timeline" : "Onboarding Sprint"}
              </h3>
              <Badge variant="outline" className={cn(
                "text-[10px] px-2 uppercase",
                isDemoMode ? "border-blue-500/20 text-blue-400" : "border-emerald-500/20 text-emerald-400"
              )}>
                {isDemoMode ? `${4 + (selectedModules.length - 1) * 2} Weeks` : `${getTotalDays()} Days`}
              </Badge>
            </div>
            
            <div className="space-y-6">
              {isDemoMode ? (
                [
                  { label: 'Discovery & Audit', weeks: 1, color: 'bg-zinc-800' },
                  { label: 'Core Infrastructure', weeks: 2, color: 'bg-zinc-700' },
                  { label: 'Integration Sprint', weeks: (selectedModules.length - 1) * 2, color: 'bg-blue-500', pulse: true },
                  { label: 'QA & Handover', weeks: 1, color: 'bg-zinc-800' },
                ].map((phase, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span className="text-zinc-500">{phase.label}</span>
                      <span className="text-zinc-400">{phase.weeks}w</span>
                    </div>
                    <div className="h-2 bg-zinc-950 rounded-full overflow-hidden">
                      <motion.div 
                        initial={false}
                        animate={{ width: `${(phase.weeks / (4 + (selectedModules.length - 1) * 2)) * 100}%` }}
                        className={`h-full ${phase.color} rounded-full transition-all duration-1000 ${phase.pulse ? 'animate-pulse' : ''}`}
                      />
                    </div>
                  </div>
                ))
              ) : (
                [
                  { label: 'Neural Training', days: Math.ceil(getTotalDays() * 0.3), color: 'bg-emerald-500' },
                  { label: 'Pipeline Hookup', days: Math.ceil(getTotalDays() * 0.4), color: 'bg-blue-500' },
                  { label: 'Live Calibration', days: Math.ceil(getTotalDays() * 0.3), color: 'bg-zinc-700' },
                ].map((phase, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span className="text-zinc-500">{phase.label}</span>
                      <span className="text-zinc-400">{phase.days}d</span>
                    </div>
                    <div className="h-2 bg-zinc-950 rounded-full overflow-hidden">
                      <motion.div 
                        initial={false}
                        animate={{ width: `${(phase.days / getTotalDays()) * 100}%` }}
                        className={`h-full ${phase.color} rounded-full transition-all duration-1000`}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
