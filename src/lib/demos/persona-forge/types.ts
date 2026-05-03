export interface Customer {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: string;
  location: string;
  lastPurchaseDate: string;
  totalSpend: number;
  purchaseCount: number;
  avgOrderValue: number;
  categories: string[];
  loyaltyTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  churnRisk: 'Low' | 'Medium' | 'High';
}

export interface Persona {
  id: string;
  name: string;
  description: string;
  demographics: string;
  painPoints: string[];
  buyingTriggers: string[];
  preferredChannels: string[];
  segmentSize: number;
  revenueContribution: number;
}

export interface Campaign {
  id: string;
  personaId: string;
  type: 'Email' | 'Social' | 'SMS';
  title: string;
  subjectLine?: string;
  content: string;
  sendTime: string;
  abTestIdea: string;
  predictedPerformance: {
    openRate: number;
    ctr: number;
    conversion: number;
  };
}

export interface PersonaForgeState {
  customers: Customer[];
  personas: Persona[];
  selectedPersonaId: string | null;
  campaigns: Campaign[];
  isProcessing: boolean;
  activeTab: string;
  
  setCustomers: (customers: Customer[]) => void;
  setPersonas: (personas: Persona[]) => void;
  setSelectedPersonaId: (id: string | null) => void;
  addCampaign: (campaign: Campaign) => void;
  setIsProcessing: (loading: boolean) => void;
  setActiveTab: (tab: string) => void;
  reset: () => void;
  loadSamples: () => void;
}
