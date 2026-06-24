import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCaseStore } from '../../../store/caseStore';
import { useProgressStore } from '../../../store/progressStore';
import { useGamificationStore } from '../../../store/gamificationStore';
import { useNotificationStore } from '../../../store/notificationStore';
import { HiArrowLeft } from 'react-icons/hi';
import { motion } from 'framer-motion';
import Badge from '../../../components/shared/Badge';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';

const NSmartAktif = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cases, markCaseCompleted } = useCaseStore();
  const kasus = cases.find(k => k.id === id);
  const { setLastCaseResult, setLastSessionData } = useProgressStore();
  const { addXP, updateStat, checkBadges } = useGamificationStore();
  const { addNotification } = useNotificationStore();
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedPilihan, setSelectedPilihan] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState([]);

  if (!kasus) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">🏥</p>
        <p className="text-nerva-darkgray text-lg">Kasus tidak ditemukan</p>
        <button onClick={() => navigate('/dashboard/nsmart')} className="btn-primary mt-4">Kembali ke N-Smart</button>
      </div>
    );
  }

  const langkah = kasus.langkah[stepIdx];

  const handleConfirm = () => {
    if (!selectedPilihan) return;
    const pilihan = langkah.pilihan.find(p => p.id === selectedPilihan);
    setAnswers([...answers, pilihan]);
    setConfirmed(true);

    // Toast feedback on answer
    if (pilihan.benar) {
      toast.success('✅ Jawaban benar!');
    } else {
      toast.error('❌ Jawaban kurang tepat');
    }
  };

  const handleNext = () => {
    if (stepIdx < kasus.langkah.length - 1) {
      setStepIdx(stepIdx + 1);
      setSelectedPilihan(null);
      setConfirmed(false);
    } else {
      // Persist results to store before navigating
      const finalAnswers = [...answers];
      const benar = finalAnswers.filter(a => a.benar).length;
      const total = finalAnswers.length;
      const skor = Math.round((benar / total) * 100);

      setLastCaseResult({ answers: finalAnswers, kasus });
      setLastSessionData({
        fitur: 'N-Smart',
        judul: kasus.judul,
        skor,
        benar,
        total,
        answers: finalAnswers,
        waktu: new Date().toLocaleString('id-ID'),
      });

      // Mark the case as completed in the store
      markCaseCompleted(kasus.id);

      // Gamification: award XP
      const xpEarned = Math.round(25 * (skor / 100));
      addXP(xpEarned, `N-Smart: ${kasus.judul}`);
      updateStat('totalSesi', (v) => v + 1);
      if (skor > 0) updateStat('bestNCase', (v) => Math.max(v, skor));
      if (skor === 100) updateStat('hasPerfect', true);

      // Check for new badges
      const newBadges = checkBadges();
      if (newBadges.length > 0) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        addNotification({ tipe: 'badge', icon: '🏅', judul: 'Badge Baru!', pesan: `Kamu mendapatkan badge baru! Cek di halaman Profil.` });
      }
      if (skor >= 80) {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      }

      toast.success(`+${xpEarned} XP diperoleh!`, { icon: '⚡' });

      navigate(`/dashboard/nsmart/${kasus.id}/hasil`, { 
        state: { answers: finalAnswers, kasus } 
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button onClick={() => navigate('/dashboard/nsmart')}
        className="flex items-center gap-2 text-nerva-darkgray hover:text-nerva-royal transition-colors font-medium">
        <HiArrowLeft /> Kembali ke N-Smart
      </button>

      {/* Header */}
      <div className="card flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-nerva-navy">{kasus.judul}</h1>
          <p className="text-sm text-nerva-darkgray">Keputusan {stepIdx + 1} dari {kasus.langkah.length}</p>
        </div>
        <Badge tipe={kasus.tingkat === 'Sulit' ? 'merah' : 'kuning'} teks={kasus.tingkat} />
      </div>

      {/* Patient Info */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="font-bold text-nerva-navy mb-3">👤 Informasi Pasien</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-nerva-navy"><span className="font-semibold">Nama:</span> {kasus.pasien.nama}</p>
            <p className="text-nerva-navy"><span className="font-semibold">Usia:</span> {kasus.pasien.usia} tahun</p>
            <p className="text-nerva-navy"><span className="font-semibold">Keluhan:</span> {kasus.pasien.keluhan}</p>
            <p className="text-nerva-navy"><span className="font-semibold">Riwayat:</span> {kasus.pasien.riwayat}</p>
          </div>
          <div>
            <p className="font-semibold text-nerva-navy mb-2">Tanda Vital:</p>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(kasus.pasien.vital).map(([key, val]) => (
                <div key={key} className="bg-nerva-gray rounded-nerva-sm px-3 py-2">
                  <p className="text-xs text-nerva-darkgray">{key}</p>
                  <p className="font-semibold text-nerva-navy text-sm">{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Question */}
      <motion.div key={stepIdx} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card">
        <h2 className="font-bold text-nerva-navy mb-4 text-lg">❓ {langkah.pertanyaan}</h2>
        
        <div className="space-y-3">
          {langkah.pilihan.map((p) => (
            <button key={p.id}
              onClick={() => !confirmed && setSelectedPilihan(p.id)}
              disabled={confirmed}
              className={`w-full text-left p-4 rounded-nerva-sm border-2 transition-all
                         ${confirmed
                          ? p.benar
                            ? 'border-nerva-green bg-green-50'
                            : p.id === selectedPilihan
                              ? 'border-nerva-red bg-red-50'
                              : 'border-nerva-light opacity-50'
                          : selectedPilihan === p.id
                            ? 'border-nerva-royal bg-nerva-light'
                            : 'border-nerva-light hover:border-nerva-royal hover:bg-nerva-light/50 cursor-pointer'
                         }`}>
              <div className="flex items-start gap-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
                                 ${confirmed
                                  ? p.benar ? 'bg-nerva-green text-white' : p.id === selectedPilihan ? 'bg-nerva-red text-white' : 'bg-nerva-light text-nerva-darkgray'
                                  : selectedPilihan === p.id ? 'bg-nerva-royal text-white' : 'bg-nerva-light text-nerva-darkgray'
                                 }`}>
                  {confirmed ? (p.benar ? '✓' : p.id === selectedPilihan ? '✗' : p.id.toUpperCase()) : p.id.toUpperCase()}
                </span>
                <div>
                  <p className="font-medium text-nerva-navy">{p.teks}</p>
                  {confirmed && (selectedPilihan === p.id || p.benar) && (
                    <p className={`text-sm mt-2 ${p.benar ? 'text-nerva-green' : 'text-nerva-red'}`}>
                      {p.feedback}
                    </p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Condition Update */}
      {confirmed && langkah.kondisiSetelah && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="card bg-blue-50 border-nerva-royal">
          <h3 className="font-bold text-nerva-navy mb-2">📋 Kondisi Pasien Setelah Tindakan</h3>
          <p className="text-nerva-navy text-sm mb-3">{langkah.kondisiSetelah.pesan}</p>
          <div className="flex gap-4">
            {langkah.kondisiSetelah.SpO2 && (
              <div className="bg-white rounded-nerva-sm px-3 py-2">
                <p className="text-xs text-nerva-darkgray">SpO2</p>
                <p className="font-bold text-nerva-royal">{langkah.kondisiSetelah.SpO2}</p>
              </div>
            )}
            {langkah.kondisiSetelah.RR && (
              <div className="bg-white rounded-nerva-sm px-3 py-2">
                <p className="text-xs text-nerva-darkgray">RR</p>
                <p className="font-bold text-nerva-royal">{langkah.kondisiSetelah.RR}</p>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-4">
        {!confirmed ? (
          <button onClick={handleConfirm} disabled={!selectedPilihan}
            className={`btn-primary ${!selectedPilihan ? 'opacity-50 cursor-not-allowed' : ''}`}>
            Konfirmasi Jawaban
          </button>
        ) : (
          <button onClick={handleNext} className="btn-teal flex items-center gap-2">
            {stepIdx < kasus.langkah.length - 1 ? 'Lanjut ke Keputusan Berikutnya →' : 'Lihat Rangkuman →'}
          </button>
        )}
      </div>
    </div>
  );
};

export default NSmartAktif;
