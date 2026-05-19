import { useNavigate } from 'react-router-dom';
import { useProgressStore } from '../../../store/progressStore';
import { getSkorLabel } from '../../../utils/helpers';
import { motion } from 'framer-motion';

// Generate dynamic feedback based on actual answers from the last session
const generateFeedback = (sessionData) => {
  if (!sessionData || !sessionData.answers) return { baik: [], perbaiki: [] };

  const baik = [];
  const perbaiki = [];

  sessionData.answers.forEach((ans, i) => {
    if (ans.benar) {
      baik.push({
        teks: `Keputusan ${i + 1}: "${ans.teks}"`,
        detail: ans.feedback || 'Jawaban sesuai dengan protokol klinis yang berlaku',
      });
    } else {
      perbaiki.push({
        kesalahan: `Keputusan ${i + 1}: "${ans.teks}"`,
        penjelasan: ans.feedback || 'Pilihan ini kurang sesuai dengan prioritas tindakan klinis',
        tips: getTips(i, sessionData.fitur),
      });
    }
  });

  // Add general performance feedback
  if (sessionData.skor >= 80) {
    baik.push({
      teks: 'Skor keseluruhan sangat baik',
      detail: `Dengan skor ${sessionData.skor}%, kamu menunjukkan pemahaman yang kuat terhadap clinical reasoning`,
    });
  }

  if (sessionData.skor < 70) {
    perbaiki.push({
      kesalahan: 'Skor di bawah standar minimum (70%)',
      penjelasan: 'Perlu latihan lebih untuk meningkatkan akurasi pengambilan keputusan klinis',
      tips: 'Ulangi materi di N-Labs, lalu coba kasus serupa di N-Case',
    });
  }

  return { baik, perbaiki };
};

const getTips = (questionIdx, fitur) => {
  const tipsPool = [
    'Gunakan pendekatan ABCDE untuk prioritisasi — Airway, Breathing, Circulation, Disability, Exposure',
    'Ingat prinsip "do no harm" — pertimbangkan risiko setiap tindakan sebelum mengambil keputusan',
    'Baca ulang materi terkait di N-Labs dan latih ulang di N-Path untuk memperkuat muscle memory',
    'Perhatikan tanda vital pasien dengan seksama sebelum menentukan intervensi',
    'Review SOP terkait di N-Path untuk memastikan urutan tindakan yang benar',
  ];
  return tipsPool[questionIdx % tipsPool.length];
};

const getRecommendations = (sessionData) => {
  if (!sessionData) return [];

  const recs = [];

  if (sessionData.fitur === 'N-Case') {
    recs.push({ icon: '📚', title: `Baca ulang: ${sessionData.judul}`, sub: 'N-Labs → Kedaruratan', path: '/dashboard/nlabs' });
    recs.push({ icon: '🏥', title: 'Latihan ulang kasus serupa', sub: 'N-Case → Emergensi', path: '/dashboard/ncase' });
  }
  if (sessionData.fitur === 'N-Rush') {
    recs.push({ icon: '🗺️', title: 'Review SOP Triase', sub: 'N-Path → Kritis', path: '/dashboard/npath' });
    recs.push({ icon: '🔥', title: 'Coba level yang sama lagi', sub: 'N-Rush → Practice', path: '/dashboard/nrush' });
  }
  recs.push({ icon: '📊', title: 'Lihat trend performa kamu', sub: 'N-Track → Analytics', path: '/dashboard/ntrack' });

  return recs;
};

const NSense = () => {
  const navigate = useNavigate();
  const { lastSessionData } = useProgressStore();

  const hasSession = !!lastSessionData;
  const feedback = generateFeedback(lastSessionData);
  const recommendations = getRecommendations(lastSessionData);
  const skorInfo = hasSession ? getSkorLabel(lastSessionData.skor) : null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="section-title">🧠 N-Sense — Intelligent Feedback System</h1>
        <p className="section-subtitle">Analisis performa otomatis dan rekomendasi belajar personal</p>
      </div>

      {/* No Session State */}
      {!hasSession ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="card text-center py-16">
          <span className="text-6xl block mb-4">🧠</span>
          <h2 className="text-2xl font-bold text-nerva-navy mb-2">Belum Ada Data Sesi</h2>
          <p className="text-nerva-darkgray mb-6 max-w-md mx-auto">
            Selesaikan simulasi di N-Case atau N-Rush terlebih dahulu untuk mendapatkan feedback otomatis
          </p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/dashboard/ncase')} className="btn-primary">
              🏥 Mulai N-Case
            </button>
            <button onClick={() => navigate('/dashboard/nrush')} className="btn-teal">
              🔥 Mulai N-Rush
            </button>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Last Session Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-nerva-navy">📋 Sesi Terakhir</h2>
              <span className="text-xs bg-nerva-light text-nerva-royal px-3 py-1 rounded-full font-medium">
                {lastSessionData.waktu}
              </span>
            </div>
            <div className="bg-nerva-gray rounded-nerva-sm p-5">
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-xs text-nerva-darkgray">Fitur</p>
                  <p className="font-bold text-nerva-navy">{lastSessionData.fitur}</p>
                </div>
                <div>
                  <p className="text-xs text-nerva-darkgray">Kasus</p>
                  <p className="font-bold text-nerva-navy text-sm">{lastSessionData.judul}</p>
                </div>
                <div>
                  <p className="text-xs text-nerva-darkgray">Hasil</p>
                  <p className="font-bold text-nerva-navy">{lastSessionData.benar}/{lastSessionData.total} benar</p>
                </div>
                <div>
                  <p className="text-xs text-nerva-darkgray">Skor</p>
                  <p className={`font-bold text-2xl ${skorInfo?.color}`}>{lastSessionData.skor}%</p>
                </div>
              </div>
            </div>

            {/* Score Badge */}
            <div className="mt-4 flex items-center justify-center">
              <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold ${
                lastSessionData.skor >= 80
                  ? 'bg-green-100 text-nerva-green'
                  : lastSessionData.skor >= 60
                    ? 'bg-yellow-100 text-nerva-yellow'
                    : 'bg-red-100 text-nerva-red'
              }`}>
                <span className="text-2xl">
                  {lastSessionData.skor >= 80 ? '🏆' : lastSessionData.skor >= 60 ? '💪' : '📖'}
                </span>
                {skorInfo?.label}
              </div>
            </div>
          </motion.div>

          {/* What Went Well - Dynamic */}
          {feedback.baik.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="card border-l-4 border-nerva-green">
              <h2 className="text-lg font-bold text-nerva-navy mb-4">✅ Yang Berjalan Baik</h2>
              <div className="space-y-3">
                {feedback.baik.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-green-50 rounded-nerva-sm">
                    <span className="text-nerva-green text-lg flex-shrink-0">✅</span>
                    <div>
                      <p className="text-sm font-semibold text-nerva-navy">{item.teks}</p>
                      <p className="text-sm text-nerva-darkgray mt-1">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* What Needs Improvement - Dynamic */}
          {feedback.perbaiki.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="card border-l-4 border-nerva-red">
              <h2 className="text-lg font-bold text-nerva-navy mb-4">❌ Yang Perlu Diperbaiki</h2>
              <div className="space-y-4">
                {feedback.perbaiki.map((item, i) => (
                  <div key={i}>
                    <div className="flex items-start gap-3 p-3 bg-red-50 rounded-nerva-sm">
                      <span className="text-nerva-red text-lg flex-shrink-0">❌</span>
                      <div>
                        <p className="text-sm font-semibold text-nerva-navy">{item.kesalahan}</p>
                        <p className="text-sm text-nerva-darkgray mt-1">{item.penjelasan}</p>
                      </div>
                    </div>
                    <div className="ml-8 mt-2 bg-yellow-50 border border-yellow-200 rounded-nerva-sm p-3">
                      <p className="text-sm text-yellow-800">💡 <span className="font-semibold">Tips:</span> {item.tips}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Perfect Score Celebration */}
          {lastSessionData.skor === 100 && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }}
              className="card bg-gradient-to-r from-nerva-green/10 to-nerva-teal/10 border-2 border-nerva-green text-center py-8">
              <span className="text-5xl block mb-3">🎉</span>
              <h3 className="text-xl font-bold text-nerva-navy mb-2">Skor Sempurna!</h3>
              <p className="text-nerva-darkgray">
                Luar biasa! Semua keputusan kamu tepat. Kamu siap menghadapi kasus yang lebih menantang!
              </p>
            </motion.div>
          )}

          {/* Recommendations - Dynamic */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
            <h2 className="text-lg font-bold text-nerva-navy mb-4">📚 Rekomendasi Belajar</h2>
            <div className="space-y-3">
              {recommendations.map((rec, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-nerva-gray rounded-nerva-sm cursor-pointer hover:bg-nerva-light transition-colors"
                  onClick={() => navigate(rec.path)}>
                  <span className="text-2xl">{rec.icon}</span>
                  <div>
                    <p className="font-semibold text-nerva-navy text-sm">{rec.title}</p>
                    <p className="text-xs text-nerva-darkgray">{rec.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button onClick={() => navigate('/dashboard/ncase')} className="btn-primary">
          🔄 Kembali Latihan
        </button>
        <button onClick={() => navigate('/dashboard/ntrack')} className="btn-teal">
          📊 Ke N-Track
        </button>
      </div>
    </div>
  );
};

export default NSense;
