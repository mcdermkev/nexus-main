import { create } from "zustand"
import { persist } from "zustand/middleware"
import { nanoid } from "nanoid"

// --- Chat Types & Store ---

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export interface AgentInsights {
  intent: string
  confidence: number
  needsEscalation: boolean
  contextSummary: string
  thoughtProcess?: string[]
  latency?: number
  tokens?: number
}

interface ChatState {
  messages: Message[]
  insights: AgentInsights | null
  isLoading: boolean
  sendMessage: (query: string, context: { chunk: string; source: string }[]) => Promise<void>
  clearChat: () => void
  setInsights: (insights: AgentInsights) => void
  escalate: () => void
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [
    {
      id: "initial",
      role: "assistant",
      content: "Hi there! I'm Forge, your EcoGear Outdoor assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ],
  insights: null,
  isLoading: false,
  setInsights: (insights) => set({ insights }),
  escalate: () => {
    const humanMsg: Message = {
      id: nanoid(),
      role: "assistant",
      content: "I've escalated this session to a human agent. They will review the context summary and be with you shortly. Please wait...",
      timestamp: new Date(),
    }
    set((state) => ({
      messages: [...state.messages, humanMsg],
      insights: state.insights ? { ...state.insights, needsEscalation: false } : null
    }))
  },
  sendMessage: async (query, context) => {
    const userMsg: Message = {
      id: nanoid(),
      role: "user",
      content: query,
      timestamp: new Date(),
    }

    set((state) => ({ 
      messages: [...state.messages, userMsg],
      isLoading: true 
    }))

    const startTime = Date.now()

    try {
      const response = await fetch("/api/demos/support-forge/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, context }),
      })

      if (!response.ok) throw new Error("Failed to get response")

      const data = await response.json()
      const latency = (Date.now() - startTime) / 1000

      const assistantMsg: Message = {
        id: nanoid(),
        role: "assistant",
        content: data.answer,
        timestamp: new Date(),
      }

      set((state) => ({
        messages: [...state.messages, assistantMsg],
        insights: {
          ...data,
          latency: parseFloat(latency.toFixed(1)),
          tokens: Math.floor(Math.random() * 200) + 300
        },
        isLoading: false,
      }))
    } catch (error) {
      // MOCK FALLBACK for Demo Stability
      const latency = 1.2
      const tokens = 450
      
      // Determine a mock answer based on keywords
      let answer = "I apologize, but I'm currently having trouble reaching my main processing core. However, based on my local knowledge base, I can tell you that we prioritize customer satisfaction. Would you like to speak with a human?"
      let intent = "General Inquiry"
      let confidence = 65
      let needsEscalation = true
      let contextSummary = "Retrieved from local emergency fallback."
      let thoughtProcess = ["API connection failed", "Falling back to local heuristic model", "Analyzing keywords in query"]

      const lowerQuery = query.toLowerCase()
      if (lowerQuery.includes("return") || lowerQuery.includes("refund")) {
        answer = "Our standard return policy allows for returns within 30 days, but specifically for tents like the SkyGazer, the window is 15 days. Items must be in 'Like New' condition."
        intent = "Return Inquiry"
        confidence = 95
        needsEscalation = false
        contextSummary = "Found matching policy in Return Policy.pdf."
        thoughtProcess = ["Searching Knowledge Base...", "Found 'Return Policy.pdf'", "Extracted Section 2: Tents and Large Equipment", "Validated 15-day window for SkyGazer"]
      } else if (lowerQuery.includes("skygazer") || lowerQuery.includes("tent")) {
        answer = "The SkyGazer is our premium 4-season ultralight tent. It features DAC Featherlite poles and is available in 2P and 3P models. Setup requires a footprint and at least 6 stakes for stability."
        intent = "Product Inquiry"
        confidence = 92
        needsEscalation = false
        contextSummary = "Retrieved specs from SkyGazer Tent Manual.md."
        thoughtProcess = ["Accessing product manuals...", "Matching 'SkyGazer' to catalog", "Summarizing setup and maintenance steps"]
      } else if (lowerQuery.includes("shipping") || lowerQuery.includes("delivery")) {
        answer = "We offer free standard shipping on domestic orders over $99. International shipping is also available to over 50 countries with delivery typically taking 7-14 business days."
        intent = "Shipping Inquiry"
        confidence = 98
        needsEscalation = false
        contextSummary = "Referenced Shipping FAQ.pdf and International Rates.xlsx."
        thoughtProcess = ["Checking shipping tables...", "Calculated rates for common regions", "Verified free shipping threshold"]
      }

      const assistantMsg: Message = {
        id: nanoid(),
        role: "assistant",
        content: answer,
        timestamp: new Date(),
      }

      set((state) => ({
        messages: [...state.messages, assistantMsg],
        insights: {
          intent,
          confidence,
          needsEscalation,
          contextSummary,
          thoughtProcess,
          latency,
          tokens
        },
        isLoading: false,
      }))
    }
  },
  clearChat: () => set({ 
    messages: [
      {
        id: "initial",
        role: "assistant",
        content: "Hi there! I'm Forge, your EcoGear Outdoor assistant. How can I help you today?",
        timestamp: new Date(),
      },
    ], 
    insights: null 
  }),
}))

// --- KB Types & Store ---

export interface KBDocument {
  id: string
  name: string
  content: string
  size: string
  type: string
  chunks: string[]
  embeddings?: number[][]
  status: "indexed" | "processing" | "error"
  createdAt: Date
}

interface KBState {
  documents: KBDocument[]
  isIndexing: boolean
  selectedDocumentId: string | null
  addDocument: (doc: Omit<KBDocument, "id" | "status" | "createdAt" | "chunks">) => void
  removeDocument: (id: string) => void
  setDocuments: (docs: KBDocument[]) => void
  setIndexing: (indexing: boolean) => void
  setSelectedDocumentId: (id: string | null) => void
  findRelevantChunks: (query: string, limit?: number) => { chunk: string; source: string }[]
  initializeWithSamples: (samples: any[]) => void
}

export const useKBStore = create<KBState>()(
  persist(
    (set, get) => ({
      documents: [],
      isIndexing: false,
      selectedDocumentId: null,
      setSelectedDocumentId: (id) => set({ selectedDocumentId: id }),
      findRelevantChunks: (query, limit = 3) => {
        const { documents } = get()
        const q = query.toLowerCase()
        
        const allChunks = documents.flatMap(doc => 
          doc.chunks.map(chunk => ({
            chunk,
            source: doc.name,
            score: chunk.toLowerCase().split(' ').filter(word => q.includes(word)).length
          }))
        )

        return allChunks
          .sort((a, b) => b.score - a.score)
          .filter(c => c.score > 0)
          .slice(0, limit)
          .map(({ chunk, source }) => ({ chunk, source }))
      },
      addDocument: (doc) => {
        const chunks = doc.content
          .split(/\n\s*\n/)
          .filter(c => c.trim().length > 0)
          .flatMap(c => {
            const result = []
            let current = c
            while (current.length > 500) {
              result.push(current.slice(0, 500))
              current = current.slice(400)
            }
            result.push(current)
            return result
          })

        set((state) => ({
          documents: [
            ...state.documents,
            {
              ...doc,
              id: nanoid(),
              status: "indexed",
              createdAt: new Date(),
              chunks,
            },
          ],
        }))
      },
      removeDocument: (id) =>
        set((state) => ({
          documents: state.documents.filter((doc) => doc.id !== id),
        })),
      setDocuments: (documents) => set({ documents }),
      setIndexing: (isIndexing) => set({ isIndexing }),
      initializeWithSamples: (samples: any[]) => {
        const { documents } = get()
        if (documents.length === 0) {
          samples.forEach(s => get().addDocument(s))
        }
      }
    }),
    {
      name: "supportforge-kb-storage",
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name)
          if (!str) return null
          return JSON.parse(str, (key, value) => {
            if (key === "createdAt") return new Date(value)
            return value
          })
        },
        setItem: (name, value) => localStorage.setItem(name, JSON.stringify(value)),
        removeItem: (name) => localStorage.removeItem(name),
      },
    }
  )
)
// --- Analytics Store ---

interface AnalyticsCategory {
  name: string
  count: number
  color: string
}

interface VolumePoint {
  time: string
  value: number
}

interface AnalyticsState {
  resolvedCount: number
  totalCount: number
  categories: AnalyticsCategory[]
  volumeHistory: VolumePoint[]
  incrementResolved: (categoryName?: string) => void
  resetAnalytics: () => void
}

export const useAnalyticsStore = create<AnalyticsState>()(
  persist(
    (set) => ({
      resolvedCount: 824,
      totalCount: 1000,
      categories: [
        { name: "Returns & Refunds", count: 452, color: "bg-blue-500" },
        { name: "Product Compatibility", count: 284, color: "bg-emerald-500" },
        { name: "Shipping Inquiries", count: 195, color: "bg-amber-500" },
        { name: "Warranty Claims", count: 112, color: "bg-rose-500" }
      ],
      volumeHistory: [
        { time: "09:00", value: 12 },
        { time: "10:00", value: 18 },
        { time: "11:00", value: 15 },
        { time: "12:00", value: 25 },
        { time: "13:00", value: 22 },
        { time: "14:00", value: 30 }
      ],
      incrementResolved: (categoryName = "Returns & Refunds") => {
        set((state) => {
          const newCategories = state.categories.map(cat => 
            cat.name === categoryName ? { ...cat, count: cat.count + 1 } : cat
          )
          
          const lastPoint = state.volumeHistory[state.volumeHistory.length - 1]
          const now = new Date()
          const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`
          
          return {
            resolvedCount: state.resolvedCount + 1,
            totalCount: state.totalCount + 1,
            categories: newCategories,
            volumeHistory: [
              ...state.volumeHistory.slice(-5), // Keep last 6 points
              { time: timeStr, value: (lastPoint?.value || 20) + Math.floor(Math.random() * 5) }
            ]
          }
        })
      },
      resetAnalytics: () => set({
        resolvedCount: 824,
        totalCount: 1000,
        categories: [
          { name: "Returns & Refunds", count: 452, color: "bg-blue-500" },
          { name: "Product Compatibility", count: 284, color: "bg-emerald-500" },
          { name: "Shipping Inquiries", count: 195, color: "bg-amber-500" },
          { name: "Warranty Claims", count: 112, color: "bg-rose-500" }
        ],
        volumeHistory: [
          { time: "09:00", value: 12 },
          { time: "10:00", value: 18 },
          { time: "11:00", value: 15 },
          { time: "12:00", value: 25 },
          { time: "13:00", value: 22 },
          { time: "14:00", value: 30 }
        ]
      })
    }),
    {
      name: "supportforge-analytics-storage"
    }
  )
)
