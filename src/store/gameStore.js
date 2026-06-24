import { create } from 'zustand';
import levels from '../data/mockNRushLevels';

// Build feedback map from level data
const buildFeedbackMap = (patients) => {
  const map = {};
  patients.forEach(p => {
    map[p.id] = p.feedbackMap;
  });
  return map;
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
  lastFeedback: null,
  feedbackMap: {},
  timelineEvents: [],
  sbarScore: 0,
  bestScores: {},  // { levelId: bestScore }

  initGame: (levelId) => {
    const levelData = levels.find(l => l.id === levelId) || levels[0];
    const feedbackMap = buildFeedbackMap(levelData.patients);

    set({
      gameActive: true,
      gameOver: false,
      pasien: levelData.patients.map(p => ({
        ...p,
        tindakanDilakukan: [],
        skor: 0,
        tertangani: false,
        memburuk: false,
        triageStatus: 'pending', // Triage status is pending until triaged
      })),
      pasienDipilih: null,
      timerGlobal: levelData.timer,
      alatTersisa: { ...levelData.resources },
      riwayatKeputusan: [],
      skorAkhir: null,
      lastFeedback: null,
      feedbackMap,
      level: levelId,
      timelineEvents: [],
      sbarScore: 0,
    });
  },

  pilihPasien: (id) => set({ pasienDipilih: id, lastFeedback: null }),

  tugasTriase: (pasienId, tag) => set((state) => {
    const pasienTarget = state.pasien.find(p => p.id === pasienId);
    if (!pasienTarget) return state;

    const isCorrect = pasienTarget.prioritas.toLowerCase() === tag.toLowerCase();
    
    // Triage feedback explanations based on START algorithm
    let explanation = '';
    if (pasienTarget.prioritas === 'merah') {
      explanation = `Tepat! Pasien kategori MERAH (Immediate) karena kondisi kritis mengancam nyawa (Respirasi >30x/mnt, CRT >2 dtk, atau penurunan GCS).`;
    } else if (pasienTarget.prioritas === 'kuning') {
      explanation = `Tepat! Pasien kategori KUNING (Delayed) karena cedera bermakna tetapi hemodinamik stabil dan mematuhi perintah.`;
    } else if (pasienTarget.prioritas === 'hijau') {
      explanation = `Tepat! Pasien kategori HIJAU (Minor/Walking Wounded) karena luka ringan dan dapat berjalan mandiri.`;
    } else if (pasienTarget.prioritas === 'hitam') {
      explanation = `Tepat! Pasien kategori HITAM (Deceased) karena tidak ada napas spontan setelah reposisi jalan napas dibuka.`;
    }

    if (!isCorrect) {
      explanation = `Kurang tepat. Pasien ini sebenarnya kategori ${pasienTarget.prioritas.toUpperCase()}. Periksa tanda vital: Respirasi, Perfusi, dan Mental Status.`;
    }

    const pasienBaru = state.pasien.map(p => {
      if (p.id !== pasienId) return p;
      return {
        ...p,
        triageStatus: 'triaged',
        skor: isCorrect ? p.skor + 20 : p.skor, // Bonus 20 points for correct triage
      };
    });

    const timelineEvent = {
      id: `evt-triage-${Date.now()}`,
      timestamp: formatTimeShort(state.timerGlobal),
      action: 'triage',
      patient: pasienTarget.nama,
      isCorrect,
      feedback: isCorrect ? `Triase tepat: ${tag.toUpperCase()}` : `Triase salah: memilih ${tag.toUpperCase()} (seharusnya ${pasienTarget.prioritas.toUpperCase()})`,
    };

    return {
      pasien: pasienBaru,
      lastFeedback: {
        tipe: isCorrect ? 'benar' : 'salah',
        pesan: explanation,
      },
      timelineEvents: [...state.timelineEvents, timelineEvent]
    };
  }),

  lakukanTindakan: (tindakanId) => set((state) => {
    const pasienId = state.pasienDipilih;
    if (!pasienId) return state;

    const pasienTarget = state.pasien.find(p => p.id === pasienId);
    if (!pasienTarget || pasienTarget.tertangani) return state;

    // Check if action already done on this patient
    if (pasienTarget.tindakanDilakukan.includes(tindakanId)) {
      return { lastFeedback: { tipe: 'info', pesan: 'Tindakan ini sudah dilakukan pada pasien ini.' } };
    }

    // Check resources
    const alatBaru = { ...state.alatTersisa };
    if (tindakanId === 'O2' && alatBaru.O2 <= 0) return { lastFeedback: { tipe: 'info', pesan: 'Stok O₂ habis!' } };
    if (tindakanId === 'IV' && alatBaru.IV <= 0) return { lastFeedback: { tipe: 'info', pesan: 'Stok IV set habis!' } };
    if (tindakanId === 'obat' && alatBaru.obat <= 0) return { lastFeedback: { tipe: 'info', pesan: 'Stok obat habis!' } };
    if ((tindakanId === 'defib' || tindakanId === 'AED') && alatBaru.AED <= 0) return { lastFeedback: { tipe: 'info', pesan: 'AED/Defibrilator tidak tersedia!' } };

    // Get feedback for this action on this patient
    const fb = state.feedbackMap[pasienId]?.[tindakanId];
    const isCorrect = fb?.benar || false;

    const pasienBaru = state.pasien.map(p => {
      if (p.id !== pasienId) return p;

      const tindakanBaru = [...p.tindakanDilakukan, tindakanId];
      const correctActions = tindakanBaru.filter(t => p.tindakanBenar.includes(t));
      const wrongActions = tindakanBaru.filter(t => !p.tindakanBenar.includes(t));
      const completeness = correctActions.length / p.tindakanBenar.length;

      // Patient is "treated" when all correct actions are done OR enough actions performed
      const isDone = completeness >= 1 || tindakanBaru.length >= Math.max(3, p.tindakanBenar.length);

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
    if (tindakanId === 'O2') alatBaru.O2--;
    if (tindakanId === 'IV') alatBaru.IV--;
    if (tindakanId === 'obat') alatBaru.obat--;
    if (tindakanId === 'defib' || tindakanId === 'AED') alatBaru.AED--;

    const keputusan = {
      pasienId,
      pasienNama: pasienTarget.nama,
      tindakan: tindakanId,
      benar: isCorrect,
      feedback: fb?.feedback || '',
      waktu: state.timerGlobal,
    };

    const timelineEvent = {
      id: `evt-${Date.now()}`,
      timestamp: formatTimeShort(state.timerGlobal),
      action: tindakanId,
      patient: pasienTarget.nama,
      isCorrect,
      feedback: fb?.feedback || '',
    };

    return {
      pasien: pasienBaru,
      riwayatKeputusan: [...state.riwayatKeputusan, keputusan],
      alatTersisa: alatBaru,
      lastFeedback: {
        tipe: isCorrect ? 'benar' : 'salah',
        pesan: fb?.feedback || (isCorrect ? 'Tindakan sesuai!' : 'Tindakan kurang tepat.'),
      },
      timelineEvents: [...state.timelineEvents, timelineEvent],
    };
  }),

  addSbarScore: (score) => set((state) => ({
    sbarScore: state.sbarScore + score,
    timelineEvents: [...state.timelineEvents, {
      id: `evt-sbar-${Date.now()}`,
      timestamp: formatTimeShort(state.timerGlobal),
      action: 'sbar',
      patient: state.pasien.find(p => p.id === state.pasienDipilih)?.nama || '',
      isCorrect: score >= 50,
      feedback: `Komunikasi SBAR: ${score}/100`,
    }],
  })),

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

    // Weighted score
    const skorPasienAvg = state.pasien.reduce((sum, p) => sum + p.skor, 0) / totalPasien;
    const tertanganiBonus = (tertangani / totalPasien) * 30;
    const sbarBonus = Math.min(10, state.sbarScore / 10);
    const skor = Math.min(100, Math.round(skorPasienAvg * 0.6 + tertanganiBonus + sbarBonus));

    // Save best score
    const bestScores = { ...state.bestScores };
    if (!bestScores[state.level] || skor > bestScores[state.level]) {
      bestScores[state.level] = skor;
    }

    return { gameOver: true, gameActive: false, skorAkhir: skor, bestScores };
  }),

  resetGame: () => set({
    gameActive: false, gameOver: false, pasien: [],
    pasienDipilih: null, timerGlobal: 480,
    riwayatKeputusan: [], skorAkhir: null, lastFeedback: null,
    feedbackMap: {}, timelineEvents: [], sbarScore: 0,
  }),

  isLevelUnlocked: (levelId) => {
    const state = get();
    if (levelId === 1) return true;
    const prevLevel = levels.find(l => l.id === levelId - 1);
    if (!prevLevel) return false;
    return (state.bestScores[levelId - 1] || 0) >= prevLevel.targetScore;
  },
}));

function formatTimeShort(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
