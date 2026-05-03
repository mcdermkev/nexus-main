import { create } from 'zustand';
import { PersonaForgeState, Customer, Persona, Campaign } from './types';

export const usePersonaStore = create<PersonaForgeState>((set) => ({
  customers: [],
  personas: [],
  selectedPersonaId: null,
  campaigns: [],
  isProcessing: false,
  activeTab: 'dashboard',

  setCustomers: (customers) => set({ customers }),
  setPersonas: (personas) => set({ personas }),
  setSelectedPersonaId: (id) => set({ selectedPersonaId: id }),
  addCampaign: (campaign) => set((state) => ({ 
    campaigns: [campaign, ...state.campaigns] 
  })),
  setIsProcessing: (isProcessing) => set({ isProcessing }),
  setActiveTab: (activeTab) => set({ activeTab }),
  reset: () => set({ 
    customers: [], 
    personas: [], 
    selectedPersonaId: null, 
    campaigns: [], 
    isProcessing: false 
  }),

  loadSamples: () => {
    const sampleCustomers: Customer[] = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        age: 34,
        gender: 'Male',
        location: 'New York',
        lastPurchaseDate: '2024-03-15',
        totalSpend: 1250,
        purchaseCount: 8,
        avgOrderValue: 156.25,
        categories: ['Electronics', 'Home Office'],
        loyaltyTier: 'Gold',
        churnRisk: 'Low'
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        age: 28,
        gender: 'Female',
        location: 'London',
        lastPurchaseDate: '2024-01-10',
        totalSpend: 450,
        purchaseCount: 3,
        avgOrderValue: 150,
        categories: ['Fashion', 'Beauty'],
        loyaltyTier: 'Silver',
        churnRisk: 'Medium'
      }
    ];

    const samplePersonas: Persona[] = [
      {
        id: 'p1',
        name: 'Tech Enthusiast Tom',
        description: 'Early adopter of new gadgets and productivity tools.',
        demographics: 'Male, 25-40, Urban area, $80k+ Income',
        painPoints: ['Inefficiency', 'Outdated hardware', 'Complex UI'],
        buyingTriggers: ['New releases', 'Technical specs', 'Performance gains'],
        preferredChannels: ['Email', 'Twitter', 'Tech Blogs'],
        segmentSize: 2450,
        revenueContribution: 450000
      },
      {
        id: 'p2',
        name: 'Mindful Martha',
        description: 'Prioritizes wellness, sustainability, and ethical brands.',
        demographics: 'Female, 30-50, Suburban, $60k+ Income',
        painPoints: ['Excess waste', 'Synthetic ingredients', 'High stress'],
        buyingTriggers: ['Organic labels', 'Philanthropy', 'Community reviews'],
        preferredChannels: ['Instagram', 'Pinterest', 'Personal Blogs'],
        segmentSize: 3100,
        revenueContribution: 320000
      }
    ];

    const sampleCampaigns: Campaign[] = [
      {
        id: 'c1',
        personaId: 'p1',
        type: 'Email',
        title: 'Nexus X1 Launch',
        subjectLine: 'Upgrade Your Workflow: The Nexus X1 is Here',
        content: 'Experience the future of productivity with our latest AI-driven hardware...',
        sendTime: 'Tomorrow, 9:00 AM',
        abTestIdea: 'Test "Power User" vs "Efficiency" headlines',
        predictedPerformance: { openRate: 24, ctr: 8.2, conversion: 2.1 }
      }
    ];

    set({ 
      customers: sampleCustomers, 
      personas: samplePersonas, 
      campaigns: sampleCampaigns,
      selectedPersonaId: 'p1'
    });
  }
}));
