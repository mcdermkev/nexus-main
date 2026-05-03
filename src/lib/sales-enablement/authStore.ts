import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Agent {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: 'admin' | 'sales' | 'developer';
  passwordSetupRequired: boolean;
}

interface AuthState {
  agent: Agent | null;
  setAgent: (agent: Agent | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      agent: null,
      setAgent: (agent) => set({ agent }),
      logout: () => set({ agent: null }),
    }),
    {
      name: 'nexus-agent-auth',
    }
  )
);
