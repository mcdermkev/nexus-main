import { create } from 'zustand';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  chart?: any;
}

interface DataState {
  data: any[];
  fileName: string | null;
  stats: any | null;
  insights: any[];
  recommendations: any[] | null;
  messages: Message[];
  isLoading: boolean;
  isDemoRunning: boolean;
  typingText: string;
  forecastData: any[] | null;
  
  setData: (data: any[], fileName: string) => void;
  setInsights: (insights: any[]) => void;
  setRecommendations: (recommendations: any[]) => void;
  addMessage: (message: Message) => void;
  setIsLoading: (isLoading: boolean) => void;
  setIsDemoRunning: (isRunning: boolean) => void;
  setTypingText: (text: string) => void;
  setForecastData: (data: any[] | null) => void;
  reset: () => void;
}

export const useDataStore = create<DataState>((set, get) => ({
  data: [],
  fileName: null,
  stats: null,
  insights: [],
  recommendations: null,
  messages: [],
  isLoading: false,
  isDemoRunning: false,
  typingText: '',
  forecastData: null,

  setData: (data, fileName) => set({ 
    data, 
    fileName,
    stats: calculateStats(data)
  }),
  setInsights: (insights) => set({ insights }),
  setRecommendations: (recommendations) => set({ recommendations }),
  addMessage: (message) => set((state) => ({ 
    messages: [...state.messages, message] 
  })),
  setIsLoading: (isLoading) => set({ isLoading }),
  setIsDemoRunning: (isDemoRunning) => set({ isDemoRunning }),
  setTypingText: (typingText) => set({ typingText }),
  setForecastData: (forecastData) => set({ forecastData }),
  
  reset: () => set({ 
    data: [], 
    fileName: null, 
    stats: null, 
    insights: [], 
    messages: [], 
    forecastData: null,
    typingText: '',
    isDemoRunning: false 
  }),
}));

function calculateStats(data: any[]) {
  if (!data.length) return null;
  const columns = Object.keys(data[0]);
  return {
    rowCount: data.length,
    columnCount: columns.length,
    columns,
  };
}
