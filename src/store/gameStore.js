import { create } from 'zustand';

const pasienTemplate = [
  {
    id: "p1", nama: "Ny. Ratna", usia: 52, kondisi: "Sesak napas berat",
    vital: { SpO2: 85, TD: "80/50", nadi: 120, RR: 32 },
    prioritas: "merah", healthTimer: 60, maxTimer: 60,
    tertangani: false, memburuk: false,
    // Correct treatment sequence for severe dyspnea
    tindakanBenar: ['O2', 'posisi', 'monitor'],
    tindakanDilakukan: [],
    skor: 0,
  },
  {
    id: "p2", nama: "Tn. Ahmad", usia: 35, kondisi: "Luka trauma kepala",
    vital: { SpO2: 94, TD: "110/70", nadi: 90, RR: 18 },
    prioritas: "kuning", healthTimer: 120, maxTimer: 120,
    tertangani: false, memburuk: false,
    tindakanBenar: ['monitor', 'IV', 'dokter'],
    tindakanDilakukan: [],
    skor: 0,
  },
  {
    id: "p3", nama: "An. Dina", usia: 8, kondisi: "Kejang demam",
    vital: { SpO2: 96, TD: "100/60", nadi: 130, RR: 24 },
    prioritas: "kuning", healthTimer: 90, maxTimer: 90,
    tertangani: false, memburuk: false,
    tindakanBenar: ['posisi', 'obat', 'monitor'],
    tindakanDilakukan: [],
    skor: 0,
  },
  {
    id: "p4", nama: "Ny. Wati", usia: 45, kondisi: "Nyeri dada akut",
    vital: { SpO2: 97, TD: "130/90", nadi: 85, RR: 16 },
    prioritas: "kuning", healthTimer: 180, maxTimer: 180,
    tertangani: false, memburuk: false,
    tindakanBenar: ['O2', 'monitor', 'obat', 'dokter'],
    tindakanDilakukan: [],
    skor: 0,
  },
  {
    id: "p5", nama: "Tn. Joko", usia: 60, kondisi: "Penurunan kesadaran + syok",
    vital: { SpO2: 88, TD: "70/40", nadi: 140, RR: 35 },
    prioritas: "merah", healthTimer: 45, maxTimer: 45,
    tertangani: false, memburuk: false,
    tindakanBenar: ['O2', 'posisi', 'IV', 'dokter'],
    tindakanDilakukan: [],
    skor: 0,
  },
  {
    id: "p6", nama: "An. Rina", usia: 5, kondisi: "Luka bakar ringan",
    vital: { SpO2: 98, TD: "90/60", nadi: 100, RR: 20 },
    prioritas: "hijau", healthTimer: 200, maxTimer: 200,
    tertangani: false, memburuk: false,
    tindakanBenar: ['IV', 'obat'],
    tindakanDilakukan: [],
    skor: 0,
  }
];

// Feedback for correct/wrong actions per patient condition
const feedbackMap = {
  p1: {
    O2: { benar: true, feedback: '✅ Benar! SpO2 85% membutuhkan suplementasi O2 segera.' },
    posisi: { benar: true, feedback: '✅ Benar! Posisi fowler/semi-fowler membantu ekspansi paru.' },
    monitor: { benar: true, feedback: '✅ Benar! Monitoring continuous diperlukan untuk pasien kritis.' },
    IV: { benar: false, feedback: '⚠️ IV line bukan prioritas utama untuk sesak napas. O2 dulu!' },
    obat: { benar: false, feedback: '⚠️ Obat tanpa assessment lengkap berisiko. Stabilkan airway dulu.' },
    dokter: { benar: false, feedback: '⚠️ Hubungi dokter setelah tindakan awal keperawatan.' },
  },
  p2: {
    monitor: { benar: true, feedback: '✅ Benar! GCS monitoring kritis untuk trauma kepala.' },
    IV: { benar: true, feedback: '✅ Benar! Akses IV diperlukan untuk antisipasi perburukan.' },
    dokter: { benar: true, feedback: '✅ Benar! Trauma kepala memerlukan konsultasi dokter segera.' },
    O2: { benar: false, feedback: '⚠️ SpO2 94% masih adekuat. Prioritaskan monitoring neurologis.' },
    posisi: { benar: false, feedback: '⚠️ Posisi syok tidak tepat untuk trauma kepala — risiko peningkatan TIK.' },
    obat: { benar: false, feedback: '⚠️ Jangan berikan obat tanpa instruksi dokter pada kasus trauma.' },
  },
  p3: {
    posisi: { benar: true, feedback: '✅ Benar! Posisi miring (recovery) mencegah aspirasi saat kejang.' },
    obat: { benar: true, feedback: '✅ Benar! Antipiretik dan antikonvulsan sesuai indikasi.' },
    monitor: { benar: true, feedback: '✅ Benar! Monitor suhu dan aktivitas kejang.' },
    O2: { benar: false, feedback: '⚠️ SpO2 96% masih baik. Prioritaskan posisi aman.' },
    IV: { benar: false, feedback: '⚠️ IV sulit dipasang saat kejang. Stabilkan dulu.' },
    dokter: { benar: false, feedback: '⚠️ Tindakan awal keperawatan harus dilakukan dulu.' },
  },
  p4: {
    O2: { benar: true, feedback: '✅ Benar! O2 nasal kanula untuk nyeri dada akut.' },
    monitor: { benar: true, feedback: '✅ Benar! EKG monitoring wajib untuk nyeri dada.' },
    obat: { benar: true, feedback: '✅ Benar! MONA protocol — aspirin + nitrat.' },
    dokter: { benar: true, feedback: '✅ Benar! Konsultasi dokter untuk evaluasi STEMI.' },
    posisi: { benar: false, feedback: '⚠️ Posisi syok tidak tepat — semi-fowler lebih baik untuk nyeri dada.' },
    IV: { benar: false, feedback: '⚠️ IV bukan prioritas pertama untuk nyeri dada stabil.' },
  },
  p5: {
    O2: { benar: true, feedback: '✅ Benar! SpO2 88% kritis, O2 harus diberikan segera.' },
    posisi: { benar: true, feedback: '✅ Benar! Posisi trendelenburg untuk syok hipovolemik.' },
    IV: { benar: true, feedback: '✅ Benar! Resusitasi cairan IV line 2 jalur.' },
    dokter: { benar: true, feedback: '✅ Benar! Kasus kritis membutuhkan dokter segera.' },
    obat: { benar: false, feedback: '⚠️ Obat tanpa instruksi dokter berbahaya pada syok.' },
    monitor: { benar: false, feedback: '⚠️ Monitor penting tapi resusitasi airway & cairan lebih prioritas.' },
  },
  p6: {
    IV: { benar: true, feedback: '✅ Benar! Resusitasi cairan penting untuk luka bakar.' },
    obat: { benar: true, feedback: '✅ Benar! Analgesik untuk manajemen nyeri.' },
    O2: { benar: false, feedback: '⚠️ SpO2 98% baik, O2 tidak diperlukan.' },
    posisi: { benar: false, feedback: '⚠️ Posisi syok tidak diindikasikan untuk luka bakar ringan.' },
    monitor: { benar: false, feedback: '⚠️ Monitoring tidak prioritas untuk luka bakar ringan.' },
    dokter: { benar: false, feedback: '⚠️ Tindakan keperawatan mandiri cukup untuk kasus ringan.' },
  },
};

export const useGameStore = create((set, get) => ({
  gameActive: false,
  gameOver: false,
  pasien: [],
  pasienDipilih: null,
  timerGlobal: 480,
  alatTersisa: { O2: 3, IV: 3, obat: 5, AED: 1 },
  riwayatKeputusan: [],
  skorAkhir: null,
  level: 1,
  lastFeedback: null, // NEW: shows action feedback

  initGame: (level) => {
    const jumlahPasien = level === 1 ? 2 : level === 2 ? 4 : 6;
    set({
      gameActive: true,
      gameOver: false,
      pasien: pasienTemplate.slice(0, jumlahPasien).map(p => ({
        ...p,
        tindakanDilakukan: [],
        skor: 0,
      })),
      pasienDipilih: null,
      timerGlobal: level === 1 ? 600 : level === 2 ? 480 : 360,
      alatTersisa: { O2: 3, IV: 3, obat: 5, AED: 1 },
      riwayatKeputusan: [],
      skorAkhir: null,
      lastFeedback: null,
      level
    });
  },

  pilihPasien: (id) => set({ pasienDipilih: id, lastFeedback: null }),

  lakukanTindakan: (tindakanId) => set((state) => {
    const pasienId = state.pasienDipilih;
    if (!pasienId) return state;

    const pasienTarget = state.pasien.find(p => p.id === pasienId);
    if (!pasienTarget || pasienTarget.tertangani) return state;

    // Check if action already done on this patient
    if (pasienTarget.tindakanDilakukan.includes(tindakanId)) {
      return { lastFeedback: { tipe: 'info', pesan: 'Tindakan ini sudah dilakukan pada pasien ini.' } };
    }

    // Get feedback for this action on this patient
    const fb = feedbackMap[pasienId]?.[tindakanId];
    const isCorrect = fb?.benar || false;

    const pasienBaru = state.pasien.map(p => {
      if (p.id !== pasienId) return p;

      const tindakanBaru = [...p.tindakanDilakukan, tindakanId];
      const correctActions = tindakanBaru.filter(t => p.tindakanBenar.includes(t));
      const wrongActions = tindakanBaru.filter(t => !p.tindakanBenar.includes(t));
      const completeness = correctActions.length / p.tindakanBenar.length;

      // Patient is "treated" when all correct actions are done OR 3+ actions performed
      const isDone = completeness >= 1 || tindakanBaru.length >= 3;

      // Score: correct actions add points, wrong actions subtract
      const skorPasien = Math.max(0, Math.round(
        ((correctActions.length / p.tindakanBenar.length) * 100) - (wrongActions.length * 10)
      ));

      return {
        ...p,
        tindakanDilakukan: tindakanBaru,
        tertangani: isDone,
        skor: skorPasien,
        // Restore some health when correct action is done
        healthTimer: isCorrect
          ? Math.min(p.maxTimer, p.healthTimer + Math.round(p.maxTimer * 0.15))
          : p.healthTimer,
      };
    });

    // Reduce resources
    const alatBaru = { ...state.alatTersisa };
    if (tindakanId === 'O2' && alatBaru.O2 > 0) alatBaru.O2--;
    if (tindakanId === 'IV' && alatBaru.IV > 0) alatBaru.IV--;
    if (tindakanId === 'obat' && alatBaru.obat > 0) alatBaru.obat--;

    const keputusan = {
      pasienId,
      pasienNama: pasienTarget.nama,
      tindakan: tindakanId,
      benar: isCorrect,
      feedback: fb?.feedback || '',
      waktu: state.timerGlobal,
    };

    return {
      pasien: pasienBaru,
      riwayatKeputusan: [...state.riwayatKeputusan, keputusan],
      alatTersisa: alatBaru,
      lastFeedback: {
        tipe: isCorrect ? 'benar' : 'salah',
        pesan: fb?.feedback || (isCorrect ? 'Tindakan sesuai!' : 'Tindakan kurang tepat.'),
      },
    };
  }),

  tickTimer: () => set((state) => {
    if (!state.gameActive || state.gameOver) return state;

    const timerBaru = state.timerGlobal - 1;
    if (timerBaru <= 0) {
      return { timerGlobal: 0, gameOver: true, gameActive: false };
    }

    const pasienBaru = state.pasien.map(p => {
      if (p.tertangani) return p;
      const timer = p.healthTimer - 1;
      return {
        ...p,
        healthTimer: Math.max(0, timer),
        memburuk: timer < p.maxTimer * 0.3
      };
    });

    return { timerGlobal: timerBaru, pasien: pasienBaru };
  }),

  endGame: () => set((state) => {
    const totalPasien = state.pasien.length;
    const tertangani = state.pasien.filter(p => p.tertangani).length;

    // Weighted score: patient treatment quality + speed + triage priority
    const skorPasienAvg = state.pasien.reduce((sum, p) => sum + p.skor, 0) / totalPasien;
    const tertanganiBonus = (tertangani / totalPasien) * 30;
    const skor = Math.min(100, Math.round(skorPasienAvg * 0.7 + tertanganiBonus));

    return { gameOver: true, gameActive: false, skorAkhir: skor };
  }),

  resetGame: () => set({
    gameActive: false, gameOver: false, pasien: [],
    pasienDipilih: null, timerGlobal: 480,
    riwayatKeputusan: [], skorAkhir: null, lastFeedback: null
  })
}));
