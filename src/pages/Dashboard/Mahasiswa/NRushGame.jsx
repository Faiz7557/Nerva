import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiFire, HiClock, HiArrowLeft } from 'react-icons/hi';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import { useGameStore } from '../../../store/gameStore';
import { useGamificationStore } from '../../../store/gamificationStore';
import { useProgressStore } from '../../../store/progressStore';
import { availableActions } from '../../../data/mockNRushLevels';
import VitalSignsMonitor from '../../../components/simulation/VitalSignsMonitor';
import ClinicalTimeline from '../../../components/simulation/ClinicalTimeline';
import PatientCard from '../../../components/simulation/PatientCard';
import SBARDialog from '../../../components/simulation/SBARDialog';
import MedicationPanel from '../../../components/simulation/MedicationPanel';

const NRushGame = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const levelId = location.state?.level || 1;

  const {
    gameActive, gameOver, pasien, pasienDipilih, timerGlobal,
    alatTersisa, riwayatKeputusan, skorAkhir, lastFeedback,
    timelineEvents, level,
    initGame, pilihPasien, lakukanTindakan, tickTimer, endGame, resetGame, addSbarScore, tugasTriase,
  } = useGameStore();

  const { addXP, checkBadges } = useGamificationStore();
  const { setLastSessionData, unlockFitur } = useProgressStore();
  const [showSBAR, setShowSBAR] = useState(false);
  const [showMedPanel, setShowMedPanel] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(false);

  // Start game on mount
  useEffect(() => {
    initGame(levelId);
    return () => resetGame();
  }, [levelId]);

  // Timer tick
  useEffect(() => {
    if (!gameActive || gameOver) return;
    const interval = setInterval(tickTimer, 1000);
    return () => clearInterval(interval);
  }, [gameActive, gameOver]);

  // Check if all patients treated → end game
  useEffect(() => {
    if (gameActive && pasien.length > 0 && pasien.every(p => p.tertangani)) {
      setTimeout(() => endGame(), 500);
    }
  }, [pasien, gameActive]);

  // Award XP on game over
  useEffect(() => {
    if (gameOver && skorAkhir !== null && !xpAwarded) {
      setXpAwarded(true);
      const xp = Math.round(40 * (skorAkhir / 100));
      if (xp > 0) {
        addXP(xp, 'N-Rush');
        toast.success(`+${xp} XP dari N-Rush!`);
      }
      checkBadges();
      unlockFitur('nsense');

      setLastSessionData({
        type: 'N-Rush Emergency',
        score: skorAkhir,
        level: level,
        decisions: riwayatKeputusan,
        patients: pasien.map(p => ({
          nama: p.nama, kondisi: p.kondisi, prioritas: p.prioritas,
          skor: p.skor, tertangani: p.tertangani,
        })),
        timeUsed: pasien.length > 0 ? (pasien[0].maxTimer * pasien.length - timerGlobal) : 0,
      });

      if (skorAkhir >= 80) {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
      }
    }
  }, [gameOver, skorAkhir]);

  const selectedPatient = pasien.find(p => p.id === pasienDipilih);
  const formatTimer = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  // Filter actions for current level
  const gameActions = availableActions.filter(a => {
    // Show CPR/defib only for code blue level
    if (['cpr', 'defib'].includes(a.id) && level < 5) return false;
    if (a.id === 'suction') return false; // Simplify
    if (a.id === 'sbar') return false; // SBAR is separate button
    return true;
  });

  // =========== GAME OVER SCREEN ===========
  if (gameOver) {
    const correctCount = riwayatKeputusan.filter(k => k.benar).length;
    const wrongCount = riwayatKeputusan.filter(k => !k.benar).length;
    const totalPatients = pasien.length;
    const treated = pasien.filter(p => p.tertangani).length;

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-6">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center text-4xl font-bold ${
              skorAkhir >= 80 ? 'bg-green-500/20 text-green-400' : skorAkhir >= 60 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
            }`}
          >
            {skorAkhir}
          </motion.div>
          <h2 className="text-xl font-bold text-white mt-3">
            {skorAkhir >= 80 ? '🎉 Excellent!' : skorAkhir >= 60 ? '👍 Good Job!' : '💪 Keep Trying!'}
          </h2>
          <p className="text-sm text-nerva-darkgray">Level {level} — N-Rush Emergency Simulation</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Pasien Ditangani', value: `${treated}/${totalPatients}`, color: 'text-green-400' },
            { label: 'Keputusan Tepat', value: correctCount, color: 'text-blue-400' },
            { label: 'Keputusan Salah', value: wrongCount, color: 'text-red-400' },
            { label: 'XP Diperoleh', value: `+${Math.round(40 * (skorAkhir / 100))}`, color: 'text-nerva-teal' },
          ].map((stat, i) => (
            <div key={i} className="card text-center">
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-nerva-darkgray">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Decision Review */}
        <div className="card">
          <h3 className="text-sm font-bold text-white mb-3">📋 Review Keputusan</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {riwayatKeputusan.map((k, i) => (
              <div key={i} className={`flex items-start gap-2 p-2 rounded-lg text-xs ${
                k.benar ? 'bg-green-500/10' : 'bg-red-500/10'
              }`}>
                <span>{k.benar ? '✅' : '❌'}</span>
                <div>
                  <span className="text-white font-medium">{k.pasienNama}</span>
                  <span className="text-nerva-darkgray"> → {k.tindakan}</span>
                  <p className="text-nerva-darkgray mt-0.5">{k.feedback}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button onClick={() => { resetGame(); initGame(levelId); setXpAwarded(false); }}
            className="flex-1 btn-primary py-3">🔄 Ulangi Level</button>
          <button onClick={() => navigate('/dashboard/nrush')}
            className="flex-1 btn-secondary py-3">← Kembali</button>
          <button onClick={() => navigate('/dashboard/nsmart/feedback')}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm hover:shadow-lg transition-all">
            🧠 Feedback AI
          </button>
        </div>
      </motion.div>
    );
  }

  // =========== MAIN GAME UI ===========
  return (
    <div className="space-y-3">
      {/* Top Bar: Timer + Level + Score */}
      <div className="flex items-center justify-between bg-nerva-navy/80 rounded-xl border border-nerva-blue/20 px-4 py-3">
        <button onClick={() => { resetGame(); navigate('/dashboard/nrush'); }}
          className="text-nerva-darkgray hover:text-white transition-colors">
          <HiArrowLeft className="text-lg" />
        </button>

        <div className="flex items-center gap-2">
          <HiFire className="text-red-400" />
          <span className="text-sm font-bold text-white">Level {level}</span>
        </div>

        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-sm font-bold ${
          timerGlobal <= 60 ? 'bg-red-500/20 text-red-400 animate-pulse' : timerGlobal <= 120 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-nerva-blue/20 text-white'
        }`}>
          <HiClock className="text-xs" />
          {formatTimer(timerGlobal)}
        </div>
      </div>

      {/* Main Game Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* LEFT: Patient List */}
        <div className="lg:col-span-3 space-y-2">
          <h3 className="text-xs font-bold text-nerva-darkgray uppercase tracking-wider px-1">
            Pasien ({pasien.filter(p => p.tertangani).length}/{pasien.length} ditangani)
          </h3>
          <div className="space-y-2">
            {pasien.map((p) => (
              <PatientCard
                key={p.id}
                patient={p}
                isSelected={pasienDipilih === p.id}
                onSelect={pilihPasien}
              />
            ))}
          </div>

          {/* Resources */}
          <div className="card p-3">
            <h4 className="text-xs font-bold text-white mb-2">📦 Resources</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(alatTersisa).map(([key, val]) => (
                <div key={key} className={`text-xs px-2 py-1.5 rounded-lg border ${
                  val <= 0 ? 'border-red-500/30 bg-red-500/10 text-red-400' : 'border-nerva-blue/20 bg-nerva-blue/5 text-white'
                }`}>
                  <span className="font-mono font-bold">{val}x</span> {key}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER: Selected Patient + Actions */}
        <div className="lg:col-span-6 space-y-3">
          {selectedPatient ? (
            <>
              {/* Patient Info */}
              <div className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-white">
                    {selectedPatient.nama} ({selectedPatient.gender === 'L' ? '♂' : '♀'}, {selectedPatient.usia} thn)
                  </h3>
                  {selectedPatient.triageStatus !== 'pending' ? (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      selectedPatient.prioritas === 'merah' ? 'bg-red-500 text-white' :
                      selectedPatient.prioritas === 'kuning' ? 'bg-yellow-500 text-black' :
                      selectedPatient.prioritas === 'hijau' ? 'bg-green-500 text-white' :
                      'bg-gray-700 text-gray-300'
                    }`}>
                      {selectedPatient.prioritas.toUpperCase()}
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-600 text-gray-300">
                      ❔ BELUM DITRIASE
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-300">{selectedPatient.kondisi}</p>
              </div>

              {selectedPatient.triageStatus === 'pending' ? (
                /* Triage Tagging Panel */
                <div className="card p-5 border border-nerva-blue/30 bg-nerva-navy/80 space-y-4">
                  <div className="flex items-center gap-2 mb-1 border-b border-nerva-blue/20 pb-3">
                    <span className="text-xl">🚑</span>
                    <div>
                      <h4 className="text-sm font-bold text-white">Diagnostik Triase Bencana (START)</h4>
                      <p className="text-[10px] text-nerva-darkgray">
                        Klasifikasikan prioritas pasien berdasarkan status Respirasi, Perfusi, dan Mental.
                      </p>
                    </div>
                  </div>

                  {/* Vitals Summary for Assessment */}
                  <div className="p-3 bg-gray-950/80 rounded-xl border border-nerva-blue/10 space-y-2">
                    <h5 className="text-[11px] font-bold text-nerva-teal uppercase tracking-wider">
                      📋 Hasil Pemeriksaan Cepat:
                    </h5>
                    <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                      <div className="bg-nerva-navy/50 p-2 rounded border border-nerva-blue/5">
                        <span className="block text-[9px] text-nerva-darkgray uppercase">Respirasi</span>
                        <span className={`font-bold ${
                          selectedPatient.vitalSigns.rr > 30 || selectedPatient.vitalSigns.rr === 0 ? 'text-red-400 animate-pulse' : 'text-green-400'
                        }`}>
                          {selectedPatient.vitalSigns.rr === 0 ? 'Henti Napas (0)' : `${selectedPatient.vitalSigns.rr}/min`}
                        </span>
                      </div>
                      <div className="bg-nerva-navy/50 p-2 rounded border border-nerva-blue/5">
                        <span className="block text-[9px] text-nerva-darkgray uppercase">Status Mental</span>
                        <span className={`font-bold ${
                          selectedPatient.vitalSigns.gcs < 15 ? 'text-yellow-400' : 'text-green-400'
                        }`}>
                          GCS {selectedPatient.vitalSigns.gcs}/15
                        </span>
                      </div>
                      <div className="bg-nerva-navy/50 p-2 rounded border border-nerva-blue/5">
                        <span className="block text-[9px] text-nerva-darkgray uppercase">Nadi / Perfusi</span>
                        <span className={`font-bold ${
                          selectedPatient.vitalSigns.hr === 0 ? 'text-red-400 animate-pulse' : 'text-green-400'
                        }`}>
                          {selectedPatient.vitalSigns.hr === 0 ? 'Tidak Teraba (0)' : `${selectedPatient.vitalSigns.hr} bpm`}
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-[11px] text-gray-300 leading-relaxed border-t border-nerva-blue/5 pt-2 mt-1">
                      <strong className="text-white">Keluhan / Riwayat:</strong> {selectedPatient.kondisi}
                    </div>
                  </div>

                  {/* Feedback inside Triage Panel if any */}
                  <AnimatePresence mode="wait">
                    {lastFeedback && (
                      <motion.div
                        key={lastFeedback.pesan}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`p-3 rounded-xl text-xs border ${
                          lastFeedback.tipe === 'benar' ? 'bg-green-500/10 border-green-500/30 text-green-300' :
                          'bg-red-500/10 border-red-500/30 text-red-300'
                        }`}
                      >
                        {lastFeedback.pesan}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Triage Tag Options */}
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold text-white">Pilih Label Triase:</h5>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => tugasTriase(selectedPatient.id, 'merah')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:border-red-500/50 transition-all cursor-pointer text-center"
                      >
                        <span className="text-lg mb-1">🔴</span>
                        <span className="font-bold text-xs">MERAH</span>
                        <span className="text-[9px] text-red-400/80 mt-0.5">Immediate (Gawat Darurat)</span>
                      </button>

                      <button
                        onClick={() => tugasTriase(selectedPatient.id, 'kuning')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 hover:border-yellow-500/50 transition-all cursor-pointer text-center"
                      >
                        <span className="text-lg mb-1">🟡</span>
                        <span className="font-bold text-xs">KUNING</span>
                        <span className="text-[9px] text-yellow-400/80 mt-0.5">Delayed (Darurat Tidak Gawat)</span>
                      </button>

                      <button
                        onClick={() => tugasTriase(selectedPatient.id, 'hijau')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500/20 hover:border-green-500/50 transition-all cursor-pointer text-center"
                      >
                        <span className="text-lg mb-1">🟢</span>
                        <span className="font-bold text-xs">HIJAU</span>
                        <span className="text-[9px] text-green-400/80 mt-0.5">Minor (Tidak Gawat Tidak Darurat)</span>
                      </button>

                      <button
                        onClick={() => tugasTriase(selectedPatient.id, 'hitam')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-gray-500/30 bg-gray-500/10 text-gray-400 hover:bg-gray-500/20 hover:border-gray-500/50 transition-all cursor-pointer text-center"
                      >
                        <span className="text-lg mb-1">⚫</span>
                        <span className="font-bold text-xs">HITAM</span>
                        <span className="text-[9px] text-gray-400/80 mt-0.5">Expectant / Deceased (Meninggal)</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Vital Signs Monitor */}
                  <VitalSignsMonitor patient={selectedPatient} />

                  {/* Action Feedback */}
                  <AnimatePresence mode="wait">
                    {lastFeedback && (
                      <motion.div
                        key={lastFeedback.pesan}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`p-3 rounded-xl text-xs border ${
                          lastFeedback.tipe === 'benar' ? 'bg-green-500/10 border-green-500/30 text-green-300' :
                          lastFeedback.tipe === 'salah' ? 'bg-red-500/10 border-red-500/30 text-red-300' :
                          'bg-blue-500/10 border-blue-500/30 text-blue-300'
                        }`}
                      >
                        {lastFeedback.pesan}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Action Buttons */}
                  <div>
                    <h4 className="text-xs font-bold text-nerva-darkgray uppercase tracking-wider mb-2">Tindakan</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {gameActions.map((action) => {
                        const alreadyDone = selectedPatient.tindakanDilakukan?.includes(action.id);
                        const noResource = (action.id === 'O2' && alatTersisa.O2 <= 0) ||
                                           (action.id === 'IV' && alatTersisa.IV <= 0) ||
                                           (action.id === 'obat' && alatTersisa.obat <= 0) ||
                                           (action.id === 'defib' && alatTersisa.AED <= 0);
                        return (
                          <motion.button
                            key={action.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => lakukanTindakan(action.id)}
                            disabled={alreadyDone || selectedPatient.tertangani || noResource}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium transition-all ${
                              alreadyDone
                                ? 'border-green-500/20 bg-green-500/5 text-green-400/50 cursor-not-allowed'
                                : noResource
                                  ? 'border-red-500/20 bg-red-500/5 text-red-400/50 cursor-not-allowed'
                                  : 'border-nerva-blue/30 bg-nerva-blue/10 text-white hover:border-nerva-teal/50 hover:bg-nerva-teal/10 cursor-pointer'
                            }`}
                          >
                            <span className="text-base">{action.icon}</span>
                            <span>{action.label}</span>
                          </motion.button>
                        );
                      })}

                      {/* SBAR Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowSBAR(true)}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-medium hover:border-amber-500/50 cursor-pointer"
                      >
                        <span className="text-base">📋</span>
                        <span>Lapor SBAR</span>
                      </motion.button>

                      {/* Medication Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowMedPanel(true)}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-medium hover:border-purple-500/50 cursor-pointer"
                      >
                        <span className="text-base">💊</span>
                        <span>Obat Detail</span>
                      </motion.button>
                    </div>
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="card p-8 text-center">
              <p className="text-4xl mb-3">👈</p>
              <h3 className="text-sm font-bold text-white">Pilih Pasien</h3>
              <p className="text-xs text-nerva-darkgray mt-1">
                Klik pasien di panel kiri untuk mulai memberikan tindakan
              </p>
            </div>
          )}
        </div>

        {/* RIGHT: Empty on mobile, visible on desktop for spacing */}
        <div className="lg:col-span-3 hidden lg:block" />
      </div>

      {/* Bottom: Timeline */}
      <ClinicalTimeline events={timelineEvents} />

      {/* End Game Button */}
      <div className="text-center">
        <button onClick={endGame}
          className="text-xs text-nerva-darkgray hover:text-red-400 transition-colors underline">
          Akhiri Simulasi Sekarang
        </button>
      </div>

      {/* Dialogs */}
      <SBARDialog
        isOpen={showSBAR}
        onClose={() => setShowSBAR(false)}
        patient={selectedPatient}
        onSubmit={(data) => {
          addSbarScore(data.score);
          toast.success(`SBAR Score: ${data.score}/100`);
          setShowSBAR(false);
        }}
      />
      <MedicationPanel
        isOpen={showMedPanel}
        onClose={() => setShowMedPanel(false)}
        patient={selectedPatient}
        onAdminister={(data) => {
          lakukanTindakan('obat');
          toast.success('Obat berhasil diadministrasikan!');
          setShowMedPanel(false);
        }}
      />
    </div>
  );
};

export default NRushGame;
