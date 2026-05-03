export type JobStatus = 'open' | 'closed' | 'draft';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  description: string;
  optimizedDescription?: string;
  screeningQuestions?: string[];
  interviewGuide?: string;
  status: JobStatus;
  createdAt: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  experience: number;
  education: string;
  skills: string[];
  summary: string;
  matchScore: number;
  matchExplanation: string;
  strengths: string[];
  redFlags: string[];
  cultureFit: string;
  status: 'new' | 'screened' | 'interviewed' | 'rejected' | 'hired';
  resumeUrl?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export type ViewMode = 'dashboard' | 'job-generator' | 'resume-screener' | 'assistant' | 'sprint' | 'archive' | 'command-center';

export interface TalentState {
  jobs: Job[];
  candidates: Candidate[];
  archivedCandidates: Candidate[];
  hoursSaved: number;
  activeJobId: string | null;
  activeCandidateId: string | null;
  viewMode: ViewMode;
  messages: Message[];
  isLoading: boolean;
  isIngesting: boolean;
  ingestionText: string;
  pipelineCount: number;
  roleCount: number;
  
  setJobs: (jobs: Job[]) => void;
  addJob: (job: Job) => void;
  updateJob: (id: string, updates: Partial<Job>) => void;
  setActiveJob: (id: string | null) => void;
  
  setCandidates: (candidates: Candidate[]) => void;
  addCandidate: (candidate: Candidate) => void;
  setActiveCandidate: (id: string | null) => void;
  
  setViewMode: (mode: ViewMode) => void;
  
  addMessage: (message: Message) => void;
  setMessages: (messages: Message[]) => void;
  setIsLoading: (loading: boolean) => void;

  archiveCandidate: (id: string) => void;
  updateCandidateStatus: (id: string, status: Candidate['status']) => void;
  incrementHoursSaved: (hours: number) => void;
  
  startIngestion: () => void;
  setIngestionText: (text: string) => void;
  completeIngestion: (newCandidates: Candidate[]) => void;
  incrementPipeline: (count: number) => void;
  incrementRoles: (count: number) => void;

  resetStore: () => void;
  loadSamples: () => void;
}
