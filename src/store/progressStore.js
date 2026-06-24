import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useProgressStore = create(
  persist(
    (set, get) => ({
      fiturUnlocked: {
        ndc: true, nlabs: true, nsync: true, nsmart: true,
        nrush: false, ntrack: true, ngrade: true
      },
      progressFitur: {
        ndc: 100, nlabs: 65, nsync: 50, nsmart: 30, nrush: 0
      },
      bookmarks: ["m003"],

      // Persist last N-Case result so it survives page refresh
      lastCaseResult: null,
      setLastCaseResult: (result) => set({ lastCaseResult: result }),

      // Persist last session data for N-Sense dynamic feedback
      lastSessionData: null,
      sessionHistory: [
        { id: "s001", fitur: "N-Smart", judul: "Pasien Sesak Napas", skor: 85, waktu: "2 jam lalu", status: "selesai" },
        { id: "s002", fitur: "N-Labs", judul: "Simulasi Injeksi IM", skor: 72, waktu: "5 jam lalu", status: "selesai" },
        { id: "s003", fitur: "N-Labs", judul: "Triase START", skor: null, waktu: "Kemarin", status: "dibaca" },
        { id: "s004", fitur: "N-Labs", judul: "Pemasangan Infus", skor: 90, waktu: "2 hari lalu", status: "selesai" }
      ],
      setLastSessionData: (data) => set((state) => {
        let cleanFitur = 'Simulasi';
        if (data.type) {
          if (data.type.includes('N-Rush')) cleanFitur = 'N-Rush';
          else if (data.type.includes('N-Sync')) cleanFitur = 'N-Sync';
          else if (data.type.includes('N-Smart') || data.type.includes('N-Case')) cleanFitur = 'N-Smart';
        }
        
        let cleanJudul = data.judul || 'Simulasi Kasus';
        if (data.type?.includes('N-Rush')) {
          cleanJudul = `Level ${data.level || 1} IGD`;
        } else if (data.type?.includes('N-Sync')) {
          cleanJudul = data.type.replace('N-Sync Collaborative: ', '');
        }

        const newSession = {
          id: `s-${Date.now()}`,
          fitur: cleanFitur,
          judul: cleanJudul,
          skor: data.score !== undefined ? data.score : (data.skor !== undefined ? data.skor : null),
          waktu: 'Baru saja',
          status: 'selesai'
        };

        const progressFitur = { ...state.progressFitur };
        if (cleanFitur === 'N-Rush') {
          progressFitur.nrush = Math.max(progressFitur.nrush || 0, Math.round(data.score || 0));
        } else if (cleanFitur === 'N-Sync') {
          progressFitur.nsync = Math.max(progressFitur.nsync || 0, Math.round(data.score || 0));
        } else if (cleanFitur === 'N-Smart') {
          progressFitur.nsmart = Math.max(progressFitur.nsmart || 0, Math.round(data.score || 0));
        }

        return {
          lastSessionData: data,
          sessionHistory: [newSession, ...state.sessionHistory].slice(0, 20),
          progressFitur
        };
      }),

      // Persist SOP procedure active steps and checked items
      sopProgress: {},
      setSopProgress: (sopId, currentStep, checkedItems) => set((state) => ({
        sopProgress: {
          ...state.sopProgress,
          [sopId]: { currentStep, checkedItems }
        }
      })),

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
