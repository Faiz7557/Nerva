import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (userData) => set({
        user: userData,
        isAuthenticated: true
      }),

      logout: () => set({
        user: null,
        isAuthenticated: false
      }),

      loginMock: (role) => set({
        user: role === 'mahasiswa' ? {
          id: "u001",
          nama: "Alya Ramadhani",
          nim: "2021001",
          role: "mahasiswa",
          institusi: "Universitas Airlangga",
          email: "alya@student.unair.ac.id"
        } : {
          id: "d001",
          nama: "dr. Siti Rahayu, M.Kep",
          nip: "198501012010012001",
          role: "dosen",
          institusi: "Universitas Airlangga",
          email: "siti.rahayu@unair.ac.id"
        },
        isAuthenticated: true
      })
    }),
    { name: 'nerva-auth' }
  )
);
