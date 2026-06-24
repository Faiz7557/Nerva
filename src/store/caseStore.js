import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { kasusList as staticKasusList } from '../data/mockKasus';

export const useCaseStore = create(
  persist(
    (set, get) => ({
      cases: staticKasusList,

      addCase: (newCase) => set((state) => {
        const nextId = `k-ai-${Date.now()}`;
        const caseWithId = {
          id: nextId,
          selesai: false,
          bintang: newCase.tingkat === 'Sulit' ? 5 : newCase.tingkat === 'Menengah' ? 3 : 2,
          ...newCase
        };
        return { cases: [...state.cases, caseWithId] };
      }),

      markCaseCompleted: (caseId) => set((state) => ({
        cases: state.cases.map(c => 
          c.id === caseId ? { ...c, selesai: true } : c
        )
      }))
    }),
    { name: 'nerva-cases' }
  )
);
