"use client"

import { BookText, FilePlus2, Trash2, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { useKBStore } from "@/lib/demos/support-forge/stores"
import { sampleDocs } from "@/lib/demos/support-forge/sample-kb"
import { toast } from "sonner"
import * as React from "react"
import { useStore } from "@/lib/store"
import { ChevronLeft, ExternalLink } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import Link from "next/link"

export function SupportForgeSidebar() {
  const { documents, addDocument, removeDocument, initializeWithSamples, selectedDocumentId, setSelectedDocumentId } = useKBStore()
  const { setActiveDemo, setViewMode } = useStore()
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = React.useState(false)

  React.useEffect(() => {
    initializeWithSamples(sampleDocs)
  }, [initializeWithSamples])

  const handleFileUpload = (file: File) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      const content = event.target?.result as string
      addDocument({
        name: file.name,
        type: file.type,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        content: content
      })
      toast.success(`Document "${file.name}" indexed successfully`)
    }
    reader.readAsText(file)
  }

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragLeave = () => {
    setIsDragging(false)
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFileUpload(file)
  }

  const loadSampleKB = () => {
    sampleDocs.forEach(doc => addDocument(doc))
    toast.success("Sample knowledge base loaded")
  }

  const handleBack = () => {
    setActiveDemo(null)
    setViewMode('portfolio')
  }

  const selectedDoc = documents.find(d => d.id === selectedDocumentId)

  return (
    <aside 
      className={`hidden lg:flex w-80 flex-col border-r border-zinc-800 bg-zinc-950 transition-colors duration-200 h-full overflow-hidden ${
        isDragging ? "bg-blue-900/10 ring-2 ring-blue-500 ring-inset" : ""
      }`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold tracking-tight text-white">Knowledge Base</h2>
          <Badge variant="secondary" className="font-mono bg-zinc-900 border-zinc-800 text-zinc-400">{documents.length} docs</Badge>
        </div>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleFileUpload(file)
          }}
          accept=".txt,.md,.pdf"
        />
        <Button 
          className="w-full justify-start gap-2 bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-300" 
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
        >
          <FilePlus2 className="h-4 w-4" />
          Upload Document
        </Button>
      </div>

      <Separator className="bg-zinc-800" />

      <ScrollArea className="flex-1 px-4 py-4">
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {documents.length === 0 ? (
              <div className="text-center py-8 text-zinc-600 text-sm italic">
                No documents indexed yet.
              </div>
            ) : (
              documents.map((doc) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card 
                    className="group relative overflow-hidden transition-all border-zinc-800 bg-zinc-900/50 hover:border-blue-500/50 hover:shadow-sm cursor-pointer"
                    onClick={() => setSelectedDocumentId(doc.id)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-3">
                          <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-md bg-blue-500/10 text-blue-400">
                            <BookText className="h-4 w-4" />
                          </div>
                          <div className="space-y-1 overflow-hidden">
                            <p className="text-sm font-medium text-zinc-200 leading-none truncate max-w-[140px]">
                              {doc.name}
                            </p>
                            <p className="text-[10px] text-zinc-500 uppercase">{doc.size}</p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100 text-zinc-500 hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            onClick={(e) => {
                              e.stopPropagation()
                              removeDocument(doc.id)
                              toast.info(`Document removed`)
                            }}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>

      <Separator className="bg-zinc-800" />

      <div className="p-6">
        <Card className="bg-blue-600/5 border border-blue-500/10">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs flex items-center gap-2 uppercase tracking-widest text-blue-400">
              <Info className="h-4 w-4" />
              RAG Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <p className="text-xs text-zinc-500 leading-relaxed">
              Documents are automatically chunked and indexed into an in-memory vector store for real-time retrieval.
            </p>
            <Button 
              variant="link" 
              className="h-auto p-0 text-[10px] mt-2 text-blue-500 hover:text-blue-400" 
              size="sm"
              onClick={loadSampleKB}
            >
              Load Sample KB
            </Button>
          </CardContent>
        </Card>
      </div>
      <div className="p-4 border-t border-zinc-800">
        <Link 
          href="/"
          onClick={handleBack}
          className="flex w-full items-center justify-center rounded-md text-zinc-500 hover:text-white hover:bg-zinc-900 text-xs font-bold py-2 px-4 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Portfolio
        </Link>
      </div>
      <Dialog open={!!selectedDocumentId} onOpenChange={(open) => !open && setSelectedDocumentId(null)}>
        <DialogContent className="max-w-2xl bg-zinc-950 border-zinc-800 text-zinc-200">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                <BookText className="h-6 w-6" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-white">{selectedDoc?.name}</DialogTitle>
                <DialogDescription className="text-zinc-500 uppercase text-[10px] tracking-widest mt-1">
                  {selectedDoc?.type} • {selectedDoc?.size} • Indexed on {selectedDoc?.createdAt.toLocaleDateString()}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <Separator className="bg-zinc-800 my-2" />
          <ScrollArea className="max-h-[60vh] pr-4">
            <div className="text-sm leading-relaxed text-zinc-300 whitespace-pre-wrap font-mono bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
              {selectedDoc?.content}
            </div>
            {selectedDoc?.chunks && (
              <div className="mt-6 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                  <Info className="h-3 w-3" />
                  Semantic Chunks ({selectedDoc.chunks.length})
                </h4>
                <div className="grid gap-2">
                  {selectedDoc.chunks.map((chunk, i) => (
                    <div key={i} className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-400 italic">
                      "{chunk.slice(0, 150)}..."
                    </div>
                  ))}
                </div>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </aside>
  )
}
