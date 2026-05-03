import { create } from 'zustand';
import { TalentState, Job, Candidate, Message, ViewMode } from './types';

const initialState = {
  jobs: [],
  candidates: [],
  activeJobId: null,
  activeCandidateId: null,
  viewMode: 'dashboard' as ViewMode,
  messages: [],
  isLoading: false,
  isIngesting: false,
  ingestionText: '',
  archivedCandidates: [],
  hoursSaved: 124,
  pipelineCount: 42,
  roleCount: 1,
};

export const useTalentStore = create<TalentState>((set) => ({
  ...initialState,

  setJobs: (jobs) => set({ jobs }),
  addJob: (job) => set((state) => ({ jobs: [job, ...state.jobs] })),
  updateJob: (id, updates) =>
    set((state) => ({
      jobs: state.jobs.map((job) => (job.id === id ? { ...job, ...updates } : job)),
    })),
  setActiveJob: (id) => set({ activeJobId: id }),

  setCandidates: (candidates) => set({ candidates }),
  addCandidate: (candidate) =>
    set((state) => ({ candidates: [candidate, ...state.candidates] })),
  setActiveCandidate: (id) => set({ activeCandidateId: id }),

  setViewMode: (viewMode) => set({ viewMode }),

  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  setMessages: (messages) => set({ messages }),
  setIsLoading: (isLoading) => set({ isLoading }),

  archiveCandidate: (id) =>
    set((state) => {
      const candidate = state.candidates.find((c) => c.id === id);
      if (!candidate) return state;
      return {
        candidates: state.candidates.filter((c) => c.id !== id),
        archivedCandidates: [candidate, ...state.archivedCandidates],
      };
    }),

  updateCandidateStatus: (id, status) =>
    set((state) => ({
      candidates: state.candidates.map((c) =>
        c.id === id ? { ...c, status } : c
      ),
    })),

  incrementHoursSaved: (hours) =>
    set((state) => ({ hoursSaved: state.hoursSaved + hours })),

  incrementPipeline: (count) => set((state) => ({ pipelineCount: state.pipelineCount + count })),
  incrementRoles: (count) => set((state) => ({ roleCount: state.roleCount + count })),

  startIngestion: () => set({ isIngesting: true, ingestionText: 'Initializing Neural Parser...' }),
  setIngestionText: (text) => set({ ingestionText: text }),
  completeIngestion: (newCandidates) => set((state) => ({
    isIngesting: false,
    candidates: [...newCandidates, ...state.candidates]
  })),

  resetStore: () => set(initialState),

  loadSamples: () => {
    const sampleJobs: Job[] = [
      {
        id: 'job-1',
        title: 'Senior AI Engineer',
        company: 'Nexus Solutions',
        location: 'Remote',
        type: 'Full-time',
        description: 'We are looking for an expert in LLMs and RAG architectures.',
        status: 'open',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'job-2',
        title: 'Product Designer',
        company: 'Nexus Solutions',
        location: 'New York, NY',
        type: 'Full-time',
        description: 'Design premium AI interfaces for our consulting clients.',
        status: 'open',
        createdAt: new Date().toISOString(),
      }
    ];

    const sampleCandidates: Candidate[] = [
      {
        id: 'can-1',
        name: 'Sarah Chen',
        email: 'sarah@example.com',
        experience: 8,
        education: 'MS Computer Science, Stanford',
        skills: ['Python', 'PyTorch', 'Next.js', 'LLMs'],
        summary: 'Expert AI engineer with a focus on productionizing RAG systems.',
        matchScore: 94,
        matchExplanation: 'Sarah has direct experience with the technologies we use and a strong academic background.',
        strengths: ['Deep technical knowledge', 'System architecture experience'],
        redFlags: [],
        cultureFit: 'Excellent',
        status: 'screened'
      },
      {
        id: 'can-2',
        name: 'Alex Rivera',
        email: 'alex@example.com',
        experience: 5,
        education: 'BS Software Engineering',
        skills: ['React', 'TypeScript', 'Node.js'],
        summary: 'Full-stack developer looking to transition into AI.',
        matchScore: 72,
        matchExplanation: 'Strong engineering fundamentals but lacks direct LLM experience.',
        strengths: ['Great UI skills', 'Fast learner'],
        redFlags: ['Limited AI experience'],
        cultureFit: 'Good',
        status: 'new'
      }
    ];

    set({ jobs: sampleJobs, candidates: sampleCandidates, activeJobId: sampleJobs[0].id });
  }
}));
