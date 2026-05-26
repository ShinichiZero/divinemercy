import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  beadingIndex: number;
  setBeadingIndex: (index: number) => void;
  resetProgress: () => void;
}

const useBoundStore = create<AppState>()(
  persist(
    (set) => ({
      beadingIndex: 0,
      setBeadingIndex: (index) => set({ beadingIndex: index }),
      resetProgress: () => set({ beadingIndex: 0 }),
    }),
    {
      name: 'divine-mercy-storage',
    }
  )
);

export default useBoundStore;