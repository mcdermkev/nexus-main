import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type ViewMode = 'portfolio' | 'demo' | 'analysis' | 'methodology' | 'pricing';

interface AppState {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isTransitioning: boolean;
  setIsTransitioning: (isTransitioning: boolean) => void;
  activeDemo: string | null;
  setActiveDemo: (demoId: string | null) => void;
  isUnlocked: boolean;
  setIsUnlocked: (unlocked: boolean) => void;
  isGuideOpen: boolean;
  setIsGuideOpen: (open: boolean) => void;
  selectedSolutionId: string | null;
  setSelectedSolutionId: (id: string | null) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      viewMode: 'portfolio',
      setViewMode: (mode) => set({ viewMode: mode }),
      isTransitioning: false,
      setIsTransitioning: (isTransitioning) => set({ isTransitioning }),
      activeDemo: null,
      setActiveDemo: (demoId) => set({ activeDemo: demoId }),
      isUnlocked: true, // Auto-unlocked for simplified landing
      isGuideOpen: false,
      setIsGuideOpen: (open) => set({ isGuideOpen: open }),
      selectedSolutionId: null,
      setSelectedSolutionId: (id) => set({ selectedSolutionId: id }),
    }),
    {
      name: 'nexus-app-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        isUnlocked: state.isUnlocked,
        viewMode: state.viewMode,
        activeDemo: state.activeDemo,
      }),
    }
  )
);
