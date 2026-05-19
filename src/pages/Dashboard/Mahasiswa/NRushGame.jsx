import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGameStore } from '../../../store/gameStore';
import { useProgressStore } from '../../../store/progressStore';
import { useGamificationStore } from '../../../store/gamificationStore';
import { useNotificationStore } from '../../../store/notificationStore';
import { formatTimer, getTriaseBadge } from '../../../utils/helpers';
import { motion, AnimatePresence } from 'framer-motion';
import { HiExclamation, HiCheck, HiX } from 'react-icons/hi';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';

const tindakanList = [
  { id: 'O2', label: 'Berikan O2', icon: '💨', resource: 'O2' },
  { id: 'IV', label: 'Pasang IV Line', icon: '💉', resource: 'IV' },
  { id: 'posisi', label: 'Posisi Syok', icon: '🛏️', resource: null },
  { id: 'obat', label: 'Injeksi Obat', icon: '💊', resource: 'obat' },
  { id: 'monitor', label: 'Pasang Monitor', icon: '📟', resource: null },
  { id: 'dokter', label: 'Hubungi Dokter', icon: '📞', resource: null },
];

const NRushGame = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const level = location.state?.level || 1;
  const { setLastSessionData } = useProgressStore();
  const { addXP, updateStat, checkBadges } = useGamificationStore();
  const { addNotification } = useNotificationStore();

  const {
    gameActive, gameOver, pasien, pasienDipilih, timerGlobal,
    alatTersisa, skorAkhir, lastFeedback, riwayatKeputusan,
    initGame, pilihPasien, lakukanTindakan,
    tickTimer, endGame, resetGame
  } = useGameStore();

  const [showModal, setShowModal] = useState(false);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    initGame(level);
    return () => resetGame();
  }, [level]);

  useEffect(() => {
    if (!gameActive) return;
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [gameActive]);

  useEffect(() => {
    if (gameOver && !showModal) {
      // Save session data for N-Sense
      const tertangani = pasien.filter(p => p.tertangani).length;
      setLastSessionData({
        fitur: 'N-Rush',
        judul: `Level ${level} — IGD Shift`,
        skor: skorAkhir || 0,
        benar: tertangani,
        total: pasien.length,
        answers: riwayatKeputusan.map(k => ({
          teks: `${k.pasienNama}: ${k.tindakan}`,
          benar: k.benar,
          feedback: k.feedback,
        })),
        waktu: new Date().toLocaleString('id-ID'),
      });

      // Gamification: award XP
      const skor = skorAkhir || 0;
      const xpEarned = Math.round(40 * (skor / 100));
      addXP(xpEarned, `N-Rush: Level ${level}`);
      updateStat('totalSesi', (v) => v + 1);
      if (skor > 0) updateStat('bestNRush', (v) => Math.max(v, skor));
      if (skor === 100) updateStat('hasPerfect', true);

      const newBadges = checkBadges();
      if (newBadges.length > 0) {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        addNotification({ tipe: 'badge', icon: '🏅', judul: 'Badge Baru!', pesan: 'Kamu mendapatkan badge baru dari N-Rush! Cek di Profil.' });
      }
      if (skor >= 80) {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      }

      toast.success(`+${xpEarned} XP dari N-Rush!`, { icon: '⚡' });
      setShowModal(true);
    }
  }, [gameOver]);

  const selectedPasien = pasien.find(p => p.id === pasienDipilih);
  const tertangani = pasien.filter(p => p.tertangani).length;
  const allDone = tertangani === pasien.length;

  const handleTindakan = (tindakan) => {
    if (tindakan.resource && alatTersisa[tindakan.resource] <= 0) {
      toast.error(`${tindakan.icon} ${tindakan.resource} sudah habis!`);
      return;
    }
    lakukanTindakan(tindakan.id);
  };

  const handleEndShift = () => {
    endGame();
    setShowModal(true);
  };

  // Auto-end when all patients handled
  useEffect(() => {
    if (allDone && gameActive) {
      endGame();
      setShowModal(true);
    }
  }, [allDone, gameActive]);

  const timerColor = timerGlobal > 120 ? 'text-nerva-green' : timerGlobal > 60 ? 'text-nerva-yellow' : 'text-nerva-red';

  return (
    <div className="space-y-4">
      {/* Game Top Bar */}
      <div className="bg-nerva-navy rounded-nerva p-4 flex flex-wrap items-center justify-between gap-3 text-white">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏥</span>
          <div>
            <p className="font-bold">IGD SHIFT — Level {level}</p>
            <p className="text-xs text-nerva-darkgray">{tertangani}/{pasien.length} pasien tertangani</p>
          </div>
        </div>

        <div className="flex items-center gap-6 flex-wrap">
          {/* Timer */}
          <div className="text-center">
            <p className="text-xs text-nerva-darkgray">Waktu</p>
            <p className={`text-2xl font-mono font-bold ${timerColor}`}>
              {formatTimer(timerGlobal)}
            </p>
          </div>

          {/* Resources */}
          <div className="flex gap-3 text-sm">
            <span title="Oksigen">💨 O2({alatTersisa.O2})</span>
            <span title="IV Line">💉 IV({alatTersisa.IV})</span>
            <span title="Obat">💊 Obat({alatTersisa.obat})</span>
            <span title="AED">⚡ AED({alatTersisa.AED})</span>
          </div>

          <button onClick={handleEndShift} className="bg-nerva-red/20 text-nerva-red px-3 py-1 rounded-full text-xs font-semibold hover:bg-nerva-red/30">
            Akhiri Shift
          </button>
        </div>
      </div>

      {/* Action Feedback Banner */}
      <AnimatePresence>
        {lastFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className={`rounded-nerva-sm p-3 flex items-center gap-3 text-sm font-medium ${
              lastFeedback.tipe === 'benar'
                ? 'bg-green-50 border border-nerva-green text-nerva-green'
                : lastFeedback.tipe === 'salah'
                  ? 'bg-red-50 border border-nerva-red text-nerva-red'
                  : 'bg-blue-50 border border-nerva-royal text-nerva-royal'
            }`}>
            {lastFeedback.tipe === 'benar' ? <HiCheck className="text-lg flex-shrink-0" /> : <HiX className="text-lg flex-shrink-0" />}
            <span>{lastFeedback.pesan}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Game Area */}
      <div className="flex gap-4 max-md:flex-col" style={{ minHeight: 'calc(100vh - 280px)' }}>
        {/* Left Panel — Patient List */}
        <div className="w-2/5 max-md:w-full space-y-3 overflow-y-auto pr-1" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          <h3 className="text-sm font-bold text-nerva-navy uppercase tracking-wide">Daftar Pasien</h3>
          
          {pasien.map((p) => {
            const badge = getTriaseBadge(p.prioritas);
            const healthPct = (p.healthTimer / p.maxTimer) * 100;
            const isSelected = pasienDipilih === p.id;
            const actionsCount = p.tindakanDilakukan?.length || 0;

            return (
              <motion.div key={p.id}
                onClick={() => !p.tertangani && pilihPasien(p.id)}
                className={`rounded-nerva-sm p-4 border-2 transition-all cursor-pointer
                           ${p.tertangani
                            ? 'bg-green-50 border-nerva-green opacity-70'
                            : isSelected
                              ? 'bg-nerva-light border-nerva-royal shadow-nerva'
                              : p.memburuk
                                ? 'bg-red-50 border-nerva-red animate-pulse'
                                : 'bg-white border-nerva-light hover:border-nerva-royal hover:shadow-nerva'
                           }`}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-bold text-nerva-navy text-sm">{p.nama}, {p.usia} thn</p>
                    <p className="text-xs text-nerva-darkgray">{p.kondisi}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${badge.color}`}>
                    {badge.label}
                  </span>
                </div>

                {p.tertangani ? (
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-nerva-green font-semibold">✅ Tertangani</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      p.skor >= 80 ? 'bg-green-100 text-nerva-green' : p.skor >= 50 ? 'bg-yellow-100 text-nerva-yellow' : 'bg-red-100 text-nerva-red'
                    }`}>{p.skor}%</span>
                  </div>
                ) : (
                  <>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className={`h-2 rounded-full transition-all duration-500 ${
                        healthPct > 50 ? 'bg-nerva-green' : healthPct > 25 ? 'bg-nerva-yellow' : 'bg-nerva-red'
                      }`} style={{ width: `${healthPct}%` }} />
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-nerva-darkgray">
                        {actionsCount > 0 ? `${actionsCount} tindakan` : 'Health'}
                      </span>
                      {p.memburuk && (
                        <span className="text-nerva-red font-semibold flex items-center gap-1">
                          <HiExclamation /> Kritis!
                        </span>
                      )}
                    </div>
                  </>
                )}

                <div className="flex gap-2 mt-2 text-xs text-nerva-darkgray">
                  <span>SpO2: {p.vital.SpO2}%</span>
                  <span>•</span>
                  <span>Nadi: {p.vital.nadi}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Panel — Actions */}
        <div className="w-3/5 max-md:w-full">
          {!selectedPasien ? (
            <div className="card h-full flex flex-col items-center justify-center text-center py-20">
              <span className="text-6xl mb-4">👈</span>
              <h3 className="text-xl font-bold text-nerva-navy mb-2">Pilih Pasien</h3>
              <p className="text-nerva-darkgray">Klik pasien di panel kiri untuk melihat detail dan melakukan tindakan</p>
            </div>
          ) : (
            <div className="card space-y-6">
              {/* Patient Detail */}
              <div className="border-b border-nerva-light pb-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-nerva-navy">
                    {selectedPasien.nama}, {selectedPasien.usia} tahun
                  </h3>
                  <span className={`text-sm font-bold px-3 py-1 rounded-full ${getTriaseBadge(selectedPasien.prioritas).color}`}>
                    {getTriaseBadge(selectedPasien.prioritas).label}
                  </span>
                </div>
                <p className="text-nerva-darkgray mb-3">{selectedPasien.kondisi}</p>
                
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-nerva-gray rounded-nerva-sm p-3 text-center">
                    <p className="text-xs text-nerva-darkgray">SpO2</p>
                    <p className="font-bold text-nerva-navy">{selectedPasien.vital.SpO2}%</p>
                  </div>
                  <div className="bg-nerva-gray rounded-nerva-sm p-3 text-center">
                    <p className="text-xs text-nerva-darkgray">TD</p>
                    <p className="font-bold text-nerva-navy">{selectedPasien.vital.TD}</p>
                  </div>
                  <div className="bg-nerva-gray rounded-nerva-sm p-3 text-center">
                    <p className="text-xs text-nerva-darkgray">Nadi</p>
                    <p className="font-bold text-nerva-navy">{selectedPasien.vital.nadi}</p>
                  </div>
                  <div className="bg-nerva-gray rounded-nerva-sm p-3 text-center">
                    <p className="text-xs text-nerva-darkgray">RR</p>
                    <p className="font-bold text-nerva-navy">{selectedPasien.vital.RR}</p>
                  </div>
                </div>
              </div>

              {/* Actions Done */}
              {selectedPasien.tindakanDilakukan?.length > 0 && (
                <div>
                  <p className="text-xs text-nerva-darkgray mb-2 font-semibold">Tindakan yang sudah dilakukan:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedPasien.tindakanDilakukan.map((t) => {
                      const isCorrect = selectedPasien.tindakanBenar?.includes(t);
                      const tInfo = tindakanList.find(tl => tl.id === t);
                      return (
                        <span key={t} className={`text-xs px-3 py-1 rounded-full font-medium ${
                          isCorrect ? 'bg-green-100 text-nerva-green' : 'bg-red-100 text-nerva-red'
                        }`}>
                          {tInfo?.icon} {tInfo?.label} {isCorrect ? '✓' : '✗'}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Action Grid */}
              <div>
                <h4 className="font-bold text-nerva-navy mb-3">Pilih Tindakan:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {tindakanList.map((t) => {
                    const disabled = t.resource && alatTersisa[t.resource] <= 0;
                    const alreadyDone = selectedPasien.tindakanDilakukan?.includes(t.id);
                    return (
                      <button key={t.id}
                        onClick={() => handleTindakan(t)}
                        disabled={disabled || alreadyDone}
                        className={`p-4 rounded-nerva-sm border-2 text-left transition-all
                                   ${alreadyDone
                                    ? 'border-gray-200 bg-gray-50 opacity-40 cursor-not-allowed'
                                    : disabled
                                      ? 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                                      : 'border-nerva-light hover:border-nerva-royal hover:bg-nerva-light hover:shadow-nerva cursor-pointer active:scale-95'
                                   }`}>
                        <span className="text-2xl block mb-1">{t.icon}</span>
                        <p className="font-semibold text-nerva-navy text-sm">{t.label}</p>
                        {alreadyDone ? (
                          <p className="text-xs text-nerva-darkgray">Sudah dilakukan</p>
                        ) : t.resource ? (
                          <p className="text-xs text-nerva-darkgray">Tersisa: {alatTersisa[t.resource]}</p>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Game Over Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-nerva p-8 max-w-lg w-full text-center max-h-[90vh] overflow-y-auto">
              
              {!showReview ? (
                <>
                  <span className="text-6xl block mb-4">
                    {(skorAkhir || 0) >= 70 ? '🎉' : '💪'}
                  </span>
                  <h2 className="text-2xl font-bold text-nerva-navy mb-2">
                    {allDone ? 'Shift Selesai!' : 'Waktu Habis!'}
                  </h2>
                  <p className="text-5xl font-extrabold text-nerva-royal mb-2">
                    {skorAkhir || 0}%
                  </p>
                  <p className="text-nerva-darkgray mb-4">
                    {tertangani} dari {pasien.length} pasien berhasil ditangani
                  </p>

                  {/* Per-patient scores */}
                  <div className="space-y-2 mb-6 text-left">
                    {pasien.map(p => (
                      <div key={p.id} className="flex items-center justify-between p-3 bg-nerva-gray rounded-nerva-sm">
                        <div>
                          <p className="text-sm font-semibold text-nerva-navy">{p.nama}</p>
                          <p className="text-xs text-nerva-darkgray">{p.kondisi}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold ${
                            p.skor >= 80 ? 'text-nerva-green' : p.skor >= 50 ? 'text-nerva-yellow' : 'text-nerva-red'
                          }`}>{p.skor}%</span>
                          {p.tertangani ? (
                            <span className="text-xs bg-green-100 text-nerva-green px-2 py-0.5 rounded-full">✓</span>
                          ) : (
                            <span className="text-xs bg-red-100 text-nerva-red px-2 py-0.5 rounded-full">✗</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <button onClick={() => setShowReview(true)}
                      className="btn-secondary w-full">
                      📋 Review Keputusan
                    </button>
                    <button onClick={() => navigate('/dashboard/nsense')}
                      className="btn-teal w-full">
                      🧠 Lihat Feedback di N-Sense
                    </button>
                    <button onClick={() => { resetGame(); initGame(level); setShowModal(false); setShowReview(false); }}
                      className="btn-primary w-full">
                      🔄 Coba Lagi
                    </button>
                    <button onClick={() => { resetGame(); navigate('/dashboard/nrush'); }}
                      className="text-nerva-darkgray text-sm hover:text-nerva-royal transition-colors">
                      Kembali ke pemilihan level
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-nerva-navy mb-4">📋 Review Keputusan</h2>
                  <div className="space-y-2 text-left mb-6 max-h-[50vh] overflow-y-auto">
                    {riwayatKeputusan.map((k, i) => (
                      <div key={i} className={`p-3 rounded-nerva-sm border text-sm ${
                        k.benar ? 'bg-green-50 border-nerva-green' : 'bg-red-50 border-nerva-red'
                      }`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span>{k.benar ? '✅' : '❌'}</span>
                          <span className="font-semibold text-nerva-navy">{k.pasienNama}</span>
                          <span className="text-nerva-darkgray">→</span>
                          <span className="font-medium">{k.tindakan}</span>
                        </div>
                        <p className={`text-xs ${k.benar ? 'text-nerva-green' : 'text-nerva-red'}`}>
                          {k.feedback}
                        </p>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setShowReview(false)} className="btn-primary w-full">
                    ← Kembali
                  </button>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NRushGame;
