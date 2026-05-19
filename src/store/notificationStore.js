import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const defaultNotifications = [
  {
    id: 'n001',
    tipe: 'info',
    icon: '🎉',
    judul: 'Selamat datang di NERVA!',
    pesan: 'Mulai perjalanan belajar kamu dengan membuka N-Labs.',
    waktu: 'Baru saja',
    dibaca: false,
    link: '/dashboard/nlabs',
  },
  {
    id: 'n002',
    tipe: 'tips',
    icon: '💡',
    judul: 'Tips: Mulai dari N-Labs',
    pesan: 'Baca materi dulu sebelum simulasi untuk hasil yang lebih baik.',
    waktu: '5 menit lalu',
    dibaca: false,
    link: '/dashboard/nlabs',
  },
  {
    id: 'n003',
    tipe: 'update',
    icon: '⚡',
    judul: 'Simulasi Baru: Pemasangan Infus',
    pesan: 'N-Smart kini punya simulasi pemasangan infus IV! Coba sekarang.',
    waktu: '1 jam lalu',
    dibaca: false,
    link: '/dashboard/nsmart',
  },
  {
    id: 'n004',
    tipe: 'reminder',
    icon: '📊',
    judul: 'Cek Progress Kamu',
    pesan: 'Lihat perkembangan belajar kamu di N-Track.',
    waktu: '3 jam lalu',
    dibaca: true,
    link: '/dashboard/ntrack',
  },
];

export const useNotificationStore = create(
  persist(
    (set, get) => ({
      notifications: defaultNotifications,

      unreadCount: () => get().notifications.filter(n => !n.dibaca).length,

      markAsRead: (id) => set((state) => ({
        notifications: state.notifications.map(n =>
          n.id === id ? { ...n, dibaca: true } : n
        ),
      })),

      markAllRead: () => set((state) => ({
        notifications: state.notifications.map(n => ({ ...n, dibaca: true })),
      })),

      addNotification: (notif) => set((state) => ({
        notifications: [
          {
            id: `n_${Date.now()}`,
            dibaca: false,
            waktu: 'Baru saja',
            ...notif,
          },
          ...state.notifications,
        ].slice(0, 20), // max 20
      })),

      clearAll: () => set({ notifications: [] }),
    }),
    { name: 'nerva-notifications' }
  )
);
