import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { materiList as staticMateriList } from '../data/mockMateri';

export const useMateriStore = create(
  persist(
    (set, get) => ({
      materiList: staticMateriList,
      
      addMateri: (materi) => set((state) => {
        const newMateri = {
          id: `m0${state.materiList.length + 1}`,
          bookmark: false,
          ...materi
        };
        return { materiList: [...state.materiList, newMateri] };
      })
    }),
    { name: 'nerva-materi' }
  )
);
