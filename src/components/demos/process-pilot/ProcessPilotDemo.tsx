"use client"

import Link from "next/link"

import * as React from "react"
import { 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  CheckCircle2, 
  AlertTriangle, 
  Info,
  Edit2,
  Loader2,
  History,
  Zap,
  Play,
  Mail,
  Calendar,
  FileText,
  FileCheck,
  Clock,
  ChevronLeft,
  LayoutDashboard,
  RotateCcw
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useProcessStore } from "@/lib/demos/process-pilot/stores"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { useStore } from "@/lib/store"

export default function ProcessPilotDemo() {
  const { 
    documents, 
    activeDocumentId, 
    processDocument, 
    setActiveDocument, 
    isProcessing,
    loadSamples,
    updateDocument 
  } = useProcessStore()
  const { setActiveDemo } = useStore()
  
  const [isDemoRunning, setIsDemoRunning] = React.useState(false)
  const [demoStep, setDemoStep] = React.useState<number>(0)
  const [isEmailSending, setIsEmailSending] = React.useState(false)
  const [isCommitting, setIsCommitting] = React.useState(false)
  const [isWarping, setIsWarping] = React.useState(false)
  const [showConfirmation, setShowConfirmation] = React.useState(false)
  const [isPulsing, setIsPulsing] = React.useState(false)
  const [isArchiveView, setIsArchiveView] = React.useState(false)
  const [timeSaved, setTimeSaved] = React.useState<string | null>(null)
  const [archivedCount, setArchivedCount] = React.useState(0)
  const [editingFieldIdx, setEditingFieldIdx] = React.useState<number | null>(null)
  const [tempValue, setTempValue] = React.useState("")
  
  const activeDoc = documents.find(d => d.id === activeDocumentId)
  const processedCount = documents.filter(d => d.status === "Processed").length
  const flaggedCount = documents.filter(d => d.status === "Flagged").length

  React.useEffect(() => {
    if (documents.length === 0) {
      loadSamples()
    }
  }, [])

  const runAutonomousDemo = async () => {
    if (isDemoRunning) return;
    setIsDemoRunning(true);
    setDemoStep(0);
    setIsEmailSending(false);
    setTimeSaved(null);
    
    // 1. Initial State
    setActiveDocument(null);
    toast.info("Initializing Zero-Touch Automation...");
    await new Promise(r => setTimeout(r, 1500));
    
    // 2. Select Receipt
    const receiptId = "sample-receipt";
    setActiveDocument(receiptId);
    updateDocument(receiptId, { status: "Pending" });
    toast.success("Selecting: blue_bottle_receipt.png");
    await new Promise(r => setTimeout(r, 2000));
    
    // 3. Ingested
    setDemoStep(1);
    toast.info("Ingesting document metadata...");
    await processDocument(receiptId);
    
    // 4. Synthesis
    setDemoStep(2);
    toast.info("Gemini 3 Flash: Synthesis complete.");
    await new Promise(r => setTimeout(r, 1500));
    
    // 5. Compliance
    setDemoStep(3);
    toast.info("Policy Engine: Compliance verified.");
    await new Promise(r => setTimeout(r, 1500));
    
    // 6. Auto-Approve Draft
    setDemoStep(4);
    handleApproveDraft();
    await new Promise(r => setTimeout(r, 2500));
    
    // 7. Auto-Commit
    handleCommit();
    
    toast.success("Autonomous Loop Complete.");
    setIsDemoRunning(false);
    setDemoStep(0);
  };

  const handleApproveAndRun = async () => {
    if (!activeDocumentId) return;
    
    // 1. Start Webhook Simulation (Step 4 - Blinking Yellow)
    setDemoStep(4);
    toast.info("Triggering external ERP webhook...");
    
    // 2. Wait for simulation
    await new Promise(r => setTimeout(r, 1500));
    
    // 3. Trigger Full Commit Sequence
    await handleCommit();
  };

  const handleApproveDraft = async () => {
    setIsEmailSending(true);
    toast.info("Sending confirmation email...");
    await new Promise(r => setTimeout(r, 2000));
    setIsEmailSending(false);
    toast.success("Email sent successfully.", {
      icon: <Mail className="h-4 w-4 text-emerald-500" />
    });
  };

  const handleCommit = async () => {
    if (!activeDocumentId || isCommitting) return;
    
    // 1. Data Pulse (Split second)
    setIsPulsing(true);
    await new Promise(r => setTimeout(r, 600));
    setIsPulsing(false);
    
    // 2. Warp Effect & Loading
    setIsCommitting(true);
    setIsWarping(true);
    await new Promise(r => setTimeout(r, 1000));
    
    // 3. Success Notification & Target Green
    const saved = (Math.random() * 5 + 5).toFixed(1);
    setTimeSaved(saved);
    setDemoStep(5);
    updateDocument(activeDocumentId, { status: "Automated" });
    
    // 4. Show Confirmation Overlay
    setIsWarping(false);
    setShowConfirmation(true);
    
    toast.success("Data synced to NetSuite ERP successfully.", {
      icon: <FileCheck className="h-4 w-4 text-emerald-500" />
    });
    
    // 5. Delay for Archive Effect (2 seconds)
    await new Promise(r => setTimeout(r, 2000));
    
    // 6. Archive and Reset
    setShowConfirmation(false);
    setArchivedCount(prev => prev + 1);
    
    const docToArchiveId = activeDocumentId;
    useProcessStore.getState().archiveDocument(docToArchiveId);
    
    setActiveDocument(null);
    setIsCommitting(false);
    setTimeSaved(null);
    setDemoStep(0);
  };

  const handleManualOverride = () => {
    if (!activeDocumentId) return;
    updateDocument(activeDocumentId, { 
      issues: [], 
      status: "Processed" 
    });
    toast.success("Manual Override Applied", {
      description: "Policy violations cleared. Document is ready for automation.",
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />
    });
  };

  const startEditing = (idx: number, value: string) => {
    setEditingFieldIdx(idx);
    setTempValue(value);
  };

  const saveEdit = (idx: number) => {
    if (!activeDoc) return;
    const newFields = [...activeDoc.fields];
    newFields[idx].value = tempValue;
    updateDocument(activeDoc.id, { fields: newFields });
    setEditingFieldIdx(null);
    toast.success("Field updated successfully");
  };

  const handleFlowSwitch = (flow: 'Invoices' | 'Onboarding' | 'Expense') => {
    toast.info(`Reconfiguring engine for ${flow} mode...`, {
      icon: <RotateCcw className="h-4 w-4 animate-spin text-emerald-500" />
    });
    
    // Reset states for "reconfiguring" feel
    setDemoStep(0);
    setIsDemoRunning(false);
    setTimeSaved(null);
    setIsWarping(false);
    setShowConfirmation(false);

    if (flow === 'Invoices') {
      const invoiceSamples = [
        {
          id: "inv-1",
          name: "acme_corp_invoice.png",
          type: "Invoice",
          status: "Processed",
          timestamp: new Date(),
          confidence: 0.98,
          previewUrl: "/demos/process-pilot/invoice.png",
          fields: [
            { label: "Invoice Number", value: "INV-2026-001", confidence: 0.99 },
            { label: "Vendor", value: "Acme Corp", confidence: 0.98 },
            { label: "Total", value: "$1,200.00", confidence: 0.97 }
          ]
        },
        {
          id: "inv-2",
          name: "globex_services.png",
          type: "Invoice",
          status: "Processed",
          timestamp: new Date(),
          confidence: 0.95,
          previewUrl: "/demos/process-pilot/invoice.png",
          fields: [
            { label: "Invoice Number", value: "GLX-998", confidence: 0.99 },
            { label: "Vendor", value: "Globex Corp", confidence: 0.95 },
            { label: "Total", value: "$850.50", confidence: 0.94 }
          ]
        },
        {
          id: "inv-3",
          name: "stark_industries_inv.png",
          type: "Invoice",
          status: "Processed",
          timestamp: new Date(),
          confidence: 0.99,
          previewUrl: "/demos/process-pilot/invoice.png",
          fields: [
            { label: "Invoice Number", value: "SI-2026-IRON", confidence: 0.99 },
            { label: "Vendor", value: "Stark Industries", confidence: 0.99 },
            { label: "Total", value: "$25,000.00", confidence: 0.98 }
          ]
        }
      ];
      // Manually update store
      useProcessStore.setState({ documents: invoiceSamples, activeDocumentId: "inv-1" });
    } else if (flow === 'Onboarding') {
      loadSamples(); // Restore full set to ensure ID exists
      setActiveDocument("sample-onboarding");
      setDemoStep(3); 
    } else if (flow === 'Expense') {
      loadSamples(); // Restore full set to ensure ID exists
      setActiveDocument("sample-receipt");
      setDemoStep(3);
    }
  };

  const handleReset = () => {
    loadSamples();
    setDemoStep(0);
    setIsDemoRunning(false);
    setIsEmailSending(false);
    setIsCommitting(false);
    setTimeSaved(null);
    toast.success("Demo State Reset", {
      description: "Document queue and automation engine restored.",
      icon: <RotateCcw className="h-4 w-4" />
    });
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden selection:bg-emerald-500/30">
      {/* Sidebar - Document Queue */}
      <aside className="w-72 border-r border-zinc-800 bg-zinc-950 flex flex-col h-full overflow-hidden">
        <div className="p-6 flex items-center gap-2 font-bold text-emerald-400 text-xl border-b border-zinc-800">
          <Zap className="h-6 w-6" />
          ProcessPilot
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Document Queue</h3>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-6 text-[10px] font-bold text-zinc-500 hover:text-emerald-400 p-0"
                  onClick={loadSamples}
                >
                  Reload Samples
                </Button>
              </div>
              
              <div className="space-y-1">
                {documents.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => {
                      setActiveDocument(doc.id);
                      setDemoStep(0); // Reset demo step on manual selection
                    }}
                    className={cn(
                      "w-full flex items-start gap-3 p-3 rounded-xl transition-all duration-300 text-left group",
                      activeDocumentId === doc.id 
                        ? "bg-emerald-500/10 border border-emerald-500/20" 
                        : "hover:bg-zinc-900 border border-transparent"
                    )}
                  >
                    <div className={cn(
                      "mt-0.5",
                      doc.status === "Processed" ? "text-emerald-500" :
                      doc.status === "Processing" ? "text-amber-500 animate-spin" :
                      doc.status === "Flagged" ? "text-rose-500" : "text-zinc-600"
                    )}>
                      {doc.status === "Processed" ? <FileCheck className="h-4 w-4" /> :
                       doc.status === "Processing" ? <Loader2 className="h-4 w-4" /> :
                       doc.status === "Flagged" ? <AlertTriangle className="h-4 w-4" /> :
                       <Clock className="h-4 w-4" />}
                    </div>
                    <div className="min-w-0">
                      <p className={cn(
                        "text-xs font-bold truncate transition-colors",
                        activeDocumentId === doc.id ? "text-emerald-400" : "text-zinc-300"
                      )}>{doc.name}</p>
                      <p className="text-[10px] text-zinc-600 font-medium uppercase tracking-tighter mt-0.5">
                        {doc.status === "Automated" ? "Committed" : doc.status} • {doc.type}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Suggested Flows</h3>
              <div className="space-y-2">
                {[
                  { label: "Auto-Process Invoices", id: "Invoices" },
                  { label: "Employee Onboarding", id: "Onboarding" },
                  { label: "Expense Audit", id: "Expense" },
                ].map((flow) => (
                  <Button 
                    key={flow.id}
                    variant="ghost" 
                    className="w-full justify-start text-[11px] font-bold text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/5 group p-2 h-auto"
                    onClick={() => handleFlowSwitch(flow.id as any)}
                  >
                    <div className="h-6 w-6 rounded-lg bg-zinc-900 flex items-center justify-center mr-3 group-hover:bg-emerald-500/20 transition-colors">
                      <Zap className="h-3 w-3" />
                    </div>
                    {flow.label}
                  </Button>
                ))}
              </div>
            </section>
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t border-zinc-800 bg-zinc-950/80">
          <div className="flex items-center justify-between px-2 mb-3">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Archive</span>
            {archivedCount > 0 && (
              <Badge className="bg-emerald-500/20 text-emerald-400 border-none h-4 text-[9px]">
                {archivedCount} Processed
              </Badge>
            )}
          </div>
          <button 
            onClick={() => setIsArchiveView(!isArchiveView)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-xl border group transition-all",
              isArchiveView 
                ? "bg-emerald-500/10 border-emerald-500/50" 
                : "bg-zinc-900/50 border-zinc-800 hover:border-emerald-500/30"
            )}
          >
            <div className={cn(
              "h-10 w-10 rounded-lg flex items-center justify-center transition-colors",
              isArchiveView ? "bg-emerald-500 text-white" : "bg-zinc-800 text-zinc-500 group-hover:text-emerald-500"
            )}>
              <Download className="h-5 w-5" />
            </div>
            <div className="flex-1 text-left">
              <p className={cn(
                "text-[10px] font-bold transition-colors",
                isArchiveView ? "text-emerald-400" : "text-zinc-300"
              )}>NetSuite Archive</p>
              <p className="text-[9px] text-zinc-600">{useProcessStore.getState().archivedDocuments.length} Synced Records</p>
            </div>
            {isArchiveView && <ChevronLeft className="h-4 w-4 text-emerald-500 rotate-180" />}
          </button>
        </div>

        <div className="p-4 border-t border-zinc-800 bg-zinc-900/20">
          <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-xl py-6 border border-zinc-700/50">
            <FileText className="h-4 w-4 mr-2" />
            Upload New File
          </Button>
        </div>

        <div className="p-4 border-t border-zinc-800">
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
      <div className="flex-1 flex flex-col min-w-0 relative bg-[#050505]">
        <AnimatePresence>
          {isProcessing && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[100] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center"
            >
              <div className="relative">
                <div className="h-24 w-24 rounded-full border-4 border-emerald-500/10 border-t-emerald-500 animate-spin" />
                <Zap className="h-10 w-10 text-emerald-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>
              <h3 className="mt-8 text-2xl font-bold tracking-tight">AI Engine Processing</h3>
              <p className="text-zinc-500 mt-2 font-medium">Extracting structured insights with Gemini 3 Flash...</p>
            </motion.div>
          )}

          {showConfirmation && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="absolute inset-0 z-[200] bg-black/40 backdrop-blur-xl flex flex-col items-center justify-center p-12 text-center"
            >
              <motion.div 
                initial={{ rotate: -10, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", damping: 10, stiffness: 100 }}
                className="h-48 w-48 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_0_100px_rgba(16,185,129,0.4)] mb-8"
              >
                <CheckCircle2 className="h-24 w-24 text-white" />
              </motion.div>
              <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-4">
                Transaction Secured <br/> & Synced
              </h2>
              <p className="text-emerald-400/80 font-bold tracking-widest uppercase text-xs">
                ERP Handshake Verified • Nexus AI Core
              </p>
              
              <motion.div 
                className="mt-12 h-1 w-64 bg-zinc-800 rounded-full overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: 256 }}
              >
                <motion.div 
                  className="h-full bg-emerald-500"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2 }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <header className="h-16 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600" />
              <Input
                placeholder="Search processed documents..."
                className="pl-10 bg-zinc-900/50 border-zinc-800 focus-visible:ring-emerald-500 text-sm h-10 rounded-xl"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              size="sm" 
              variant="outline"
              className="border-zinc-800 text-zinc-500 hover:text-white font-bold"
              onClick={handleReset}
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 font-bold"
              onClick={runAutonomousDemo}
              disabled={isDemoRunning}
            >
              {isDemoRunning ? "Demo Running..." : "Run Autonomous Demo"}
            </Button>
            <Button 
              size="sm" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg shadow-emerald-900/20"
              onClick={() => documents.forEach(d => (d.status === "Pending" || d.status === "Processed" || d.status === "Flagged") && processDocument(d.id))}
            >
              Process All
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-8">
          {isArchiveView ? (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-white">NetSuite ERP Archive</h2>
                  <p className="text-zinc-500 text-sm mt-1 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    Read-only repository of secured transactions
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-zinc-800 text-zinc-400"
                  onClick={() => setIsArchiveView(false)}
                >
                  Return to Active Queue
                </Button>
              </div>

              <Card className="border-zinc-800 bg-zinc-950 overflow-hidden">
                <Table>
                  <TableHeader className="bg-zinc-900/20">
                    <TableRow className="border-zinc-800">
                      <TableHead className="text-[10px] font-bold text-zinc-500 uppercase">Timestamp</TableHead>
                      <TableHead className="text-[10px] font-bold text-zinc-500 uppercase">Document</TableHead>
                      <TableHead className="text-[10px] font-bold text-zinc-500 uppercase">Vendor/Subject</TableHead>
                      <TableHead className="text-[10px] font-bold text-zinc-500 uppercase">Amount/Status</TableHead>
                      <TableHead className="text-[10px] font-bold text-zinc-500 uppercase text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {useProcessStore.getState().archivedDocuments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="h-64 text-center text-zinc-600 font-medium italic">
                          Archive is currently empty. Process documents to see them here.
                        </TableCell>
                      </TableRow>
                    ) : (
                      useProcessStore.getState().archivedDocuments.map((doc, i) => (
                        <TableRow key={i} className="border-zinc-800">
                          <TableCell className="text-zinc-500 text-[10px] font-medium uppercase">
                            {new Date().toLocaleDateString()}
                          </TableCell>
                          <TableCell className="font-bold text-zinc-200 text-xs">{doc.name}</TableCell>
                          <TableCell className="text-zinc-400 text-xs">
                            {doc.fields.find(f => f.label === "Vendor" || f.label === "Full Name")?.value || "N/A"}
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="text-emerald-400 font-bold text-xs">
                                {doc.fields.find(f => f.label === "Total Amount" || f.label === "Total")?.value || "Verified"}
                              </span>
                              <span className="text-[9px] text-zinc-600 uppercase font-bold tracking-tighter">Secured & Synced</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold text-zinc-500 hover:text-emerald-400">
                              Receipt Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </Card>

              <div className="grid grid-cols-3 gap-6">
                <Card className="bg-emerald-500/5 border-emerald-500/20 p-6">
                  <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-1">Total Synced</p>
                  <h4 className="text-3xl font-black text-white">{useProcessStore.getState().archivedDocuments.length}</h4>
                  <p className="text-[10px] text-zinc-500 mt-2 italic">100% ERP Acknowledgment</p>
                </Card>
                <Card className="bg-zinc-900/50 border-zinc-800 p-6">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Uptime</p>
                  <h4 className="text-3xl font-black text-white">99.9%</h4>
                  <p className="text-[10px] text-zinc-500 mt-2 italic">Nexus Core Monitoring</p>
                </Card>
                <Card className="bg-zinc-900/50 border-zinc-800 p-6">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Avg Latency</p>
                  <h4 className="text-3xl font-black text-white">142ms</h4>
                  <p className="text-[10px] text-zinc-500 mt-2 italic">Global Webhook Mesh</p>
                </Card>
              </div>
            </motion.div>
          ) : !activeDoc ? (
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="space-y-2">
                <h2 className="text-4xl font-bold tracking-tight">Workflow Health</h2>
                <p className="text-zinc-500 text-lg">Real-time performance metrics for your autonomous document pipelines.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader className="pb-2">
                    <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Automation Rate</CardDescription>
                    <CardTitle className="text-4xl font-extrabold text-emerald-400">94.2%</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-1 w-full bg-zinc-800 rounded-full mt-2">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: '94%' }} />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader className="pb-2">
                    <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Processing Time</CardDescription>
                    <CardTitle className="text-4xl font-extrabold text-white">2.4s</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-[10px] text-zinc-500 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-emerald-500" /> 15% faster than last month
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader className="pb-2">
                    <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Error Rate</CardDescription>
                    <CardTitle className="text-4xl font-extrabold text-rose-500">0.8%</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-[10px] text-zinc-500 italic">Target threshold: &lt; 2%</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-base font-bold flex items-center gap-2">
                      <History className="h-5 w-5 text-emerald-400" />
                      System Audit Log
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { action: "Invoice Auto-Verified", time: "2m ago", user: "Nexus AI" },
                      { action: "Data Extraction Flagged", time: "15m ago", user: "Vision-4o" },
                      { action: "New Webhook Connected", time: "1h ago", user: "Michael D." },
                    ].map((log, i) => (
                      <div key={i} className="flex items-center justify-between text-sm border-b border-zinc-800 pb-4 last:border-0">
                        <div>
                          <p className="font-bold text-zinc-200">{log.action}</p>
                          <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-tight">{log.user}</p>
                        </div>
                        <span className="text-[10px] font-bold text-zinc-600">{log.time}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-emerald-600 to-teal-700 border-none text-white p-8 flex flex-col justify-center relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    <Zap className="h-32 w-32" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-3 italic">Custom Automation Workshop</h3>
                    <p className="text-emerald-100 text-sm mb-6 leading-relaxed">
                      Need a custom autonomous agent for your specific business logic? Let's design it together.
                    </p>
                    <Button className="bg-white text-emerald-700 hover:bg-zinc-100 font-bold px-8">
                      Book Strategy Call
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          ) : (
            <motion.div 
              key={activeDoc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                    {activeDoc.name}
                  <Badge className={cn(
                      "border-none text-[10px] font-bold py-0.5",
                      activeDoc.status === "Automated" ? "bg-emerald-500 text-white" :
                      activeDoc.status === "Processed" ? "bg-emerald-500/10 text-emerald-400" :
                      activeDoc.status === "Processing" ? "bg-amber-500/10 text-amber-400" :
                      activeDoc.status === "Flagged" ? "bg-rose-500/10 text-rose-400" : "bg-zinc-800 text-zinc-400"
                    )}>
                      {activeDoc.status === "Automated" ? "Committed" : activeDoc.status}
                    </Badge>
                  </h2>
                  <p className="text-zinc-500 text-sm mt-1">
                    Analysis complete via Nexus Visual Engine • {activeDoc.confidence * 100}% Confidence
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-zinc-800 text-zinc-400 hover:bg-zinc-900">
                    <Download className="h-4 w-4 mr-2" /> Export JSON
                  </Button>
                  <Button 
                    onClick={handleApproveAndRun}
                    disabled={activeDoc.status === "Flagged" || activeDoc.status === "Automated" || isCommitting}
                    size="sm" 
                    className={cn(
                      "bg-white text-black hover:bg-zinc-200 font-bold transition-all",
                      activeDoc.status === "Flagged" && "opacity-50 cursor-not-allowed bg-zinc-800 text-zinc-500"
                    )}
                  >
                    {activeDoc.status === "Flagged" ? "Override Required" : "Approve & Run"}
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Document Preview */}
                <Card className={cn(
                  "lg:col-span-1 border-zinc-800 bg-zinc-900/30 overflow-hidden relative group transition-all duration-1000",
                  isWarping && "scale-0 opacity-0 -translate-y-full translate-x-[200%] blur-xl"
                )}>
                  <div className="aspect-[3/4] relative bg-zinc-950 flex items-center justify-center p-4">
                    {activeDoc.previewUrl ? (
                      <motion.img 
                        layoutId={activeDoc.id}
                        src={activeDoc.previewUrl} 
                        alt="Preview" 
                        className="object-contain w-full h-full rounded-lg shadow-2xl opacity-80 group-hover:opacity-100 transition-opacity" 
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-zinc-700">
                        <Info className="h-12 w-12" />
                        <span className="text-xs font-bold uppercase tracking-widest">No preview</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4 border-t border-zinc-800 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Original Source</span>
                    <Button variant="link" size="sm" className="h-auto p-0 text-emerald-400 text-[10px] font-bold">View full resolution</Button>
                  </div>
                </Card>

                {/* Extracted Fields */}
                <div className="lg:col-span-2 space-y-6">
                  <Card className="border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden">
                    <div className="p-4 border-b border-zinc-800 bg-zinc-900/30">
                      <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Extracted Knowledge</h3>
                    </div>
                    <Table>
                      <TableHeader className="bg-zinc-900/20">
                        <TableRow className="border-zinc-800">
                          <TableHead className="text-[10px] font-bold text-zinc-500 uppercase">Field</TableHead>
                          <TableHead className="text-[10px] font-bold text-zinc-500 uppercase">AI Output</TableHead>
                          <TableHead className="text-[10px] font-bold text-zinc-500 uppercase text-right">Confidence</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {activeDoc.fields.map((field, idx) => (
                          <TableRow key={idx} className="border-zinc-800 group hover:bg-white/5 transition-colors">
                            <TableCell className="font-bold text-zinc-400 text-xs py-4">{field.label}</TableCell>
                            <TableCell>
                              {editingFieldIdx === idx ? (
                                <div className="flex items-center gap-2">
                                  <Input 
                                    value={tempValue}
                                    onChange={(e) => setTempValue(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && saveEdit(idx)}
                                    className="h-8 bg-zinc-900 border-emerald-500/50 text-xs text-white"
                                    autoFocus
                                  />
                                  <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    className="h-8 w-8 p-0 text-emerald-500"
                                    onClick={() => saveEdit(idx)}
                                  >
                                    <CheckCircle2 className="h-4 w-4" />
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    className="h-8 w-8 p-0 text-rose-500"
                                    onClick={() => setEditingFieldIdx(null)}
                                  >
                                    <RotateCcw className="h-4 w-4" />
                                  </Button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <span className={cn(
                                    "text-sm font-medium transition-all duration-300",
                                    isPulsing ? "text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)] scale-110" : "text-zinc-200"
                                  )}>{field.value}</span>
                                  <Edit2 
                                    className="h-3 w-3 text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-emerald-400" 
                                    onClick={() => startEditing(idx, field.value.toString())}
                                  />
                                </div>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-3">
                                <div className="h-1.5 w-16 rounded-full bg-zinc-800 overflow-hidden">
                                  <div 
                                    className={cn(
                                      "h-full rounded-full transition-all duration-1000",
                                      field.confidence > 0.9 ? "bg-emerald-500" : field.confidence > 0.7 ? "bg-amber-500" : "bg-rose-500"
                                    )}
                                    style={{ width: `${field.confidence * 100}%` }} 
                                  />
                                </div>
                                <span className={cn(
                                  "text-[10px] font-bold w-8",
                                  field.confidence > 0.9 ? "text-emerald-500" : field.confidence > 0.7 ? "text-amber-500" : "text-rose-500"
                                )}>
                                  {Math.round(field.confidence * 100)}%
                                </span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>

                  {activeDoc.issues && activeDoc.issues.length > 0 && (
                    <div className="bg-rose-500/5 border border-rose-500/20 rounded-2xl p-6">
                      <h4 className="text-sm font-bold text-rose-400 flex items-center gap-2 mb-3 uppercase tracking-widest">
                        <AlertTriangle className="h-4 w-4" /> Policy Violations Detected
                      </h4>
                      <ul className="text-xs text-rose-400/80 space-y-2">
                        {activeDoc.issues.map((issue, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <div className="mt-1 h-1 w-1 rounded-full bg-rose-500 shrink-0" />
                            {issue}
                          </li>
                        ))}
                      </ul>
                      <Button 
                        onClick={handleManualOverride}
                        variant="outline" 
                        size="sm" 
                        className="mt-4 border-rose-500/20 text-rose-400 hover:bg-rose-500/10"
                      >
                        Manually Override
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      {/* Right Sidebar - Workflow Panel */}
      <aside className="w-[400px] border-l border-zinc-800 bg-zinc-950 flex flex-col h-full overflow-hidden">
        <header className="h-16 flex items-center px-6 border-b border-zinc-800 bg-zinc-900/20">
          <h3 className="font-bold flex items-center gap-2 text-sm uppercase tracking-widest text-zinc-400">
            <Zap className="h-4 w-4 text-emerald-500" />
            Automation Engine
          </h3>
        </header>

        <ScrollArea className="flex-1">
          <div className="p-8 space-y-10">
            {activeDoc ? (
              <>
                <div className="space-y-6">
                  <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Active Pipeline</h4>
                  <div className="space-y-8 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-zinc-800" />
                    
                    {[
                      { label: "Document Ingested", status: (demoStep >= 1 || activeDoc.status === "Processed" || activeDoc.status === "Flagged" || activeDoc.status === "Automated") ? "complete" : "pending", desc: "Received via Nexus API" },
                      { label: "AI Synthesis", status: demoStep === 1 ? "current" : (demoStep > 1 || activeDoc.status === "Processed" || activeDoc.status === "Flagged" || activeDoc.status === "Automated") ? "complete" : "pending", desc: "Extracting structured data" },
                      { label: "Compliance Check", status: demoStep === 3 ? "current" : (demoStep > 3 || activeDoc.status === "Processed" || activeDoc.status === "Flagged" || activeDoc.status === "Automated") ? "complete" : "pending", desc: "Verifying internal policies" },
                      { label: "Target Action", status: demoStep === 4 ? "current" : (demoStep > 4 || activeDoc.status === "Automated") ? "complete" : "pending", desc: "Triggering external webhook" }
                    ].map((step, i) => (
                      <div key={i} className="relative pl-8 group">
                        <div className={cn(
                          "absolute left-0 top-1 h-4 w-4 rounded-full border-2 z-10 transition-all duration-500",
                          step.status === "complete" ? "bg-emerald-500 border-emerald-500" :
                          step.status === "current" ? "bg-amber-500 border-amber-500 animate-pulse" :
                          "bg-zinc-900 border-zinc-800"
                        )} />
                        <div>
                          <p className={cn(
                            "text-sm font-bold",
                            step.status === "pending" ? "text-zinc-600" : "text-zinc-200"
                          )}>{step.label}</p>
                          <p className="text-[10px] text-zinc-500 font-medium">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {timeSaved && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                          <Clock className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Success</p>
                          <p className="text-sm text-zinc-400 font-medium">Autonomous Time Saved</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-black text-emerald-400">+{timeSaved}m</p>
                      </div>
                    </motion.div>
                  )}
                </div>

                <Separator className="bg-zinc-800" />

                <div className="space-y-6">
                  <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Suggested Actions</h4>
                  <div className="space-y-4">
                    <Card className="bg-zinc-900 border-zinc-800 overflow-hidden">
                      <div className="p-3 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-zinc-400 flex items-center gap-2">
                          <Mail className="h-3 w-3" /> Auto-Generated Email
                        </span>
                      </div>
                      <CardContent className="p-4 space-y-3">
                        <p className="text-xs text-zinc-400 italic leading-relaxed">
                          "Hello, we have successfully processed your {activeDoc.type} (Ref: {activeDoc.id}). Your payout is scheduled..."
                        </p>
                      </CardContent>
                      <CardFooter className="p-2 bg-zinc-950 flex justify-end">
                        <Button 
                          onClick={handleApproveDraft}
                          size="sm" 
                          disabled={isEmailSending}
                          className="h-8 bg-emerald-600 hover:bg-emerald-700 text-[10px] font-bold text-white px-4 group/btn"
                        >
                          {isEmailSending ? (
                            <>
                              <Loader2 className="h-3 w-3 mr-2 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="h-3 w-3 mr-2 group-hover/btn:scale-110 transition-transform" />
                              Approve Draft
                            </>
                          )}
                        </Button>
                      </CardFooter>
                    </Card>

                    <Card className="bg-zinc-900 border-zinc-800 overflow-hidden">
                      <div className="p-3 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-zinc-400 flex items-center gap-2">
                          <Calendar className="h-3 w-3" /> External Trigger
                        </span>
                      </div>
                      <CardContent className="p-4">
                        <p className="text-xs font-bold text-zinc-300">Sync with NetSuite ERP</p>
                      </CardContent>
                      <CardFooter className="p-2 bg-zinc-950 flex justify-end">
                        <Button variant="outline" size="sm" className="h-8 border-zinc-800 text-[10px] font-bold text-zinc-500 hover:bg-zinc-900">
                          Configure Webhook
                        </Button>
                      </CardFooter>
                    </Card>
                  </div>
                </div>
              </>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-700">
                  <Zap className="h-8 w-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-zinc-400">Engine Idle</h3>
                  <p className="text-xs text-zinc-600">Select a document from the queue to initialize the automation logic.</p>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <footer className="p-8 bg-zinc-950 border-t border-zinc-800">
          <Button 
            onClick={handleCommit}
            disabled={!activeDoc || (activeDoc.status !== "Processed" && activeDoc.status !== "Flagged" && activeDoc.status !== "Automated") || isCommitting}
            className={cn(
              "w-full shadow-2xl py-7 text-lg font-extrabold uppercase tracking-widest rounded-2xl group border-t transition-all duration-500",
              isCommitting 
                ? "bg-emerald-400 text-emerald-950 border-emerald-300 shadow-emerald-500/20" 
                : activeDoc?.status === "Automated"
                ? "bg-emerald-500 text-white border-emerald-400"
                : "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-400/30 shadow-emerald-900/50"
            )}
          >
            {isCommitting ? (
              <>
                <Loader2 className="h-6 w-6 mr-3 animate-spin" />
                Processing...
              </>
            ) : activeDoc?.status === "Automated" ? (
              <>
                <CheckCircle2 className="h-6 w-6 mr-3" />
                Committed!
              </>
            ) : (
              <>
                <Play className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform text-white/50" />
                Commit Workflow
              </>
            )}
          </Button>
        </footer>
      </aside>
    </div>
  )
}

function TrendingUp(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}
