import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CHAPLET_SEQUENCE } from '../data/chapletData';

interface AppState {
  beadingIndex: number;
  setBeadingIndex: (index: number) => void;
  resetProgress: () => void;
}

const MAX_BEADING_INDEX = CHAPLET_SEQUENCE.length - 1;
const STORAGE_KEY = 'divine-mercy-storage';

export function sanitizeBeadingIndex(index: unknown): number {
  if (typeof index !== 'number' || !Number.isFinite(index)) return 0;
  return Math.min(MAX_BEADING_INDEX, Math.max(0, Math.trunc(index)));
}

const useBoundStore = create<AppState>()(
  persist(
    (set) => ({
      beadingIndex: 0,
      setBeadingIndex: (index) => set({ beadingIndex: sanitizeBeadingIndex(index) }),
      resetProgress: () => set({ beadingIndex: 0 }),
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({ beadingIndex: sanitizeBeadingIndex(state.beadingIndex) }),
      merge: (persistedState, currentState) => {
        const state = persistedState as Partial<AppState> | undefined;

        return {
          ...currentState,
          beadingIndex: sanitizeBeadingIndex(state?.beadingIndex),
        };
      },
      onRehydrateStorage: () => (_state, error) => {
        if (error && typeof localStorage !== 'undefined') {
          localStorage.removeItem(STORAGE_KEY);
        }
      },
    }
  )
);

export default useBoundStore;
