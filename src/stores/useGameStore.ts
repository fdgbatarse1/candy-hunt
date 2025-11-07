import { create } from "zustand";

interface GameStore {
  collectedCount: number;
  incrementCollectedBy: (amount: number) => void;
  reset: () => void;
  timerStartMs: number | null;
  timerEndMs: number | null;
  startTimer: () => void;
  stopTimer: () => void;
  isGameOver: boolean;
  setGameOver: (value: boolean) => void;
}

export const useGameStore = create<GameStore>((set) => ({
  collectedCount: 0,
  incrementCollectedBy: (amount) =>
    set((state) => ({
      collectedCount: state.collectedCount + Math.max(0, amount),
    })),
  reset: () =>
    set({
      collectedCount: 0,
      timerStartMs: null,
      timerEndMs: null,
      isGameOver: false,
    }),
  timerStartMs: null,
  timerEndMs: null,
  startTimer: () =>
    set((state) => {
      if (state.timerStartMs !== null) return state;
      return { ...state, timerStartMs: performance.now(), timerEndMs: null };
    }),
  stopTimer: () =>
    set((state) => {
      if (state.timerStartMs === null || state.timerEndMs !== null)
        return state;
      return { ...state, timerEndMs: performance.now() };
    }),
  isGameOver: false,
  setGameOver: (value) =>
    set({
      isGameOver: value,
    }),
}));
