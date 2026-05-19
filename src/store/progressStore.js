import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useProgressStore = create(
  persist(
    (set, get) => ({
      fiturUnlocked: {
        nlabs: true, npath: true, nsmart: true, nsync: true,
        ncase: true, nrush: false, nsense: false, ntrack: true
      },
      progressFitur: {
        nlabs: 80, npath: 60, nsmart: 50, ncase: 30, nrush: 0
      },
      bookmarks: ["m003"],

      // Persist last N-Case result so it survives page refresh
      lastCaseResult: null,
      setLastCaseResult: (result) => set({ lastCaseResult: result }),

      // Persist last session data for N-Sense dynamic feedback
      lastSessionData: null,
      setLastSessionData: (data) => set({ lastSessionData: data }),

      toggleBookmark: (materiId) => set((state) => ({
        bookmarks: state.bookmarks.includes(materiId)
          ? state.bookmarks.filter(id => id !== materiId)
          : [...state.bookmarks, materiId]
      })),

      unlockFitur: (fitur) => set((state) => ({
        fiturUnlocked: { ...state.fiturUnlocked, [fitur]: true }
      })),

      updateProgress: (fitur, nilai) => set((state) => ({
        progressFitur: { ...state.progressFitur, [fitur]: nilai }
      }))
    }),
    { name: 'nerva-progress' }
  )
);
