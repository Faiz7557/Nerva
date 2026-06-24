import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// XP thresholds per level
const LEVELS = [
  { level: 1, nama: 'Pemula', min: 0, max: 99, icon: '🌱' },
  { level: 2, nama: 'Praktikan', min: 100, max: 299, icon: '📗' },
  { level: 3, nama: 'Kompeten', min: 300, max: 599, icon: '⚡' },
  { level: 4, nama: 'Mahir', min: 600, max: 999, icon: '🏅' },
  { level: 5, nama: 'Expert', min: 1000, max: 1499, icon: '🎖️' },
  { level: 6, nama: 'Master Klinis', min: 1500, max: Infinity, icon: '👑' },
];

// Badge definitions
const BADGE_DEFS = [
  { id: 'first_session', nama: 'Pertama Kali', icon: '🥇', deskripsi: 'Selesaikan sesi pertama di NERVA', syarat: (s) => s.totalSesi >= 1 },
  { id: 'bookworm', nama: 'Kutu Buku', icon: '📚', deskripsi: 'Baca 5 materi di N-LABS (Library)', syarat: (s) => s.materiDibaca >= 5 },
  { id: 'skilled_hands', nama: 'Tangan Terampil', icon: '💉', deskripsi: 'Skor 80%+ di N-LABS (Simulasi)', syarat: (s) => s.bestNSmart >= 80 },
  { id: 'clinical_master', nama: 'Clinical Master', icon: '🏥', deskripsi: 'Skor 90%+ di N-SMART (Kasus Klinis)', syarat: (s) => s.bestNCase >= 90 },
  { id: 'emergency_hero', nama: 'Emergency Hero', icon: '🔥', deskripsi: 'Skor 80%+ di N-RUSH', syarat: (s) => s.bestNRush >= 80 },
  { id: 'perfect_score', nama: 'Perfect Score', icon: '🏆', deskripsi: 'Raih skor 100% di mana saja', syarat: (s) => s.hasPerfect },
  { id: 'sop_master', nama: 'SOP Master', icon: '🗺️', deskripsi: 'Selesaikan 3 SOP di N-LABS (Prosedur)', syarat: (s) => s.sopSelesai >= 3 },
  { id: 'consistent', nama: 'Konsisten', icon: '📈', deskripsi: 'Kumpulkan 500 XP', syarat: (s) => s.totalXP >= 500 },
  { id: 'dedication', nama: 'Dedikasi Tinggi', icon: '💎', deskripsi: 'Kumpulkan 1000 XP', syarat: (s) => s.totalXP >= 1000 },
];

// Leaderboard mock
const LEADERBOARD = [
  { nama: 'Dian Pratama', xp: 1350, level: 5 },
  { nama: 'Alya Ramadhani', xp: 980, level: 4 },
  { nama: 'Budi Santoso', xp: 720, level: 4 },
  { nama: 'Rina Amelia', xp: 650, level: 4 },
  { nama: 'Siti Nurhaliza', xp: 580, level: 3 },
  { nama: 'Eka Putri', xp: 420, level: 3 },
  { nama: 'Fajar Hidayat', xp: 350, level: 3 },
  { nama: 'Gita Permata', xp: 280, level: 2 },
  { nama: 'Hendra Wijaya', xp: 190, level: 2 },
  { nama: 'Indah Sari', xp: 120, level: 2 },
];

export const useGamificationStore = create(
  persist(
    (set, get) => ({
      xp: 0,
      badges: [],
      xpHistory: [],

      // Tracking stats for badge calculation
      stats: {
        totalSesi: 0,
        materiDibaca: 0,
        bestNSmart: 0,
        bestNCase: 0,
        bestNRush: 0,
        hasPerfect: false,
        sopSelesai: 0,
        totalXP: 0,
      },

      // Computed getters
      getLevel: () => {
        const xp = get().xp;
        return LEVELS.find(l => xp >= l.min && xp <= l.max) || LEVELS[0];
      },

      getLevelProgress: () => {
        const xp = get().xp;
        const level = LEVELS.find(l => xp >= l.min && xp <= l.max) || LEVELS[0];
        if (level.max === Infinity) return 100;
        return Math.round(((xp - level.min) / (level.max - level.min)) * 100);
      },

      getLeaderboard: () => {
        const userXP = get().xp;
        const userLevel = get().getLevel();
        const board = [
          ...LEADERBOARD,
          { nama: 'Kamu', xp: userXP, level: userLevel.level, isUser: true }
        ];
        return board.sort((a, b) => b.xp - a.xp).map((item, i) => ({ ...item, rank: i + 1 }));
      },

      getAllBadges: () => {
        const earned = get().badges;
        return BADGE_DEFS.map(b => ({
          ...b,
          earned: earned.includes(b.id),
        }));
      },

      // Actions
      addXP: (amount, source) => {
        set((state) => ({
          xp: state.xp + amount,
          xpHistory: [
            { amount, source, waktu: new Date().toLocaleString('id-ID') },
            ...state.xpHistory.slice(0, 19), // keep last 20
          ],
          stats: { ...state.stats, totalXP: state.stats.totalXP + amount },
        }));

        // Check for new badges
        get().checkBadges();
        return amount;
      },

      updateStat: (key, value) => {
        set((state) => ({
          stats: { ...state.stats, [key]: typeof value === 'function' ? value(state.stats[key]) : value },
        }));
        get().checkBadges();
      },

      checkBadges: () => {
        const state = get();
        const stats = { ...state.stats, totalXP: state.xp };
        const newBadges = [];

        BADGE_DEFS.forEach(def => {
          if (!state.badges.includes(def.id) && def.syarat(stats)) {
            newBadges.push(def.id);
          }
        });

        if (newBadges.length > 0) {
          set({ badges: [...state.badges, ...newBadges] });
        }

        return newBadges;
      },
    }),
    { name: 'nerva-gamification' }
  )
);

export { LEVELS, BADGE_DEFS, LEADERBOARD };
