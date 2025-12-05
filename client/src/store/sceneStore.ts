import { create } from 'zustand';

interface SceneState {
  introComplete: boolean;
  currentSection: string;
  isTransitioning: boolean;
  setIntroComplete: (complete: boolean) => void;
  setCurrentSection: (section: string) => void;
  setIsTransitioning: (transitioning: boolean) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  introComplete: false,
  currentSection: 'hero',
  isTransitioning: false,
  setIntroComplete: (complete) => set({ introComplete: complete }),
  setCurrentSection: (section) => set({ currentSection: section }),
  setIsTransitioning: (transitioning) => set({ isTransitioning: transitioning }),
}));
