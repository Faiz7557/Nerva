import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import staticModules from '../data/mockDigitalLiteracy';

export const useNdcStore = create(
  persist(
    (set, get) => ({
      modules: staticModules,
      
      addModule: (newModule) => set((state) => {
        const nextNum = state.modules.length + 1;
        const moduleWithId = {
          id: `dc-${nextNum < 10 ? '0' + nextNum : nextNum}`,
          ...newModule
        };
        return { modules: [...state.modules, moduleWithId] };
      })
    }),
    { name: 'nerva-ndc' }
  )
);
