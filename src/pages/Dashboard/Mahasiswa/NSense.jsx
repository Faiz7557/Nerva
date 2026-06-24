import { useNavigate } from 'react-router-dom';
import { useProgressStore } from '../../../store/progressStore';
import { motion } from 'framer-motion';
import { HiSparkles, HiLightBulb, HiChartBar, HiArrowRight, HiCheck, HiX } from 'react-icons/hi';

const NSense = () => {
  const navigate = useNavigate();
  const { lastSessionData } = useProgressStore();
  const hasSession = !!lastSessionData;

  // Build feedback from session data (supports both old and new data formats)
  const buildFeedback = () => {
    if (!lastSessionData) return { strengths: [], improvements: [] };
    const strengths = [];
    const improvements = [];

    // Handle N-Rush format
    if (lastSessionData.type === 'N-Rush Emergency' && lastSessionData.decisions) {
      lastSessionData.decisions.forEach((d) => {
        if (d.benar) {
          strengths.push({ text: `${d.pasienNama}: ${d.tindakan}`, detail: d.feedback });
        } else {
          improvements.push({ text: `${d.pasienNama}: ${d.tindakan}`, detail: d.feedback, tip: 'Review protokol terkait di N-Labs dan ulangi level ini.' });
        }
      });
    }
    // Handle legacy N-Case format
    else if (lastSessionData.answers) {
      lastSessionData.answers.forEach((a, i) => {
        if (a.benar) {
          strengths.push({ text: `Keputusan ${i + 1}: "${a.teks}"`, detail: a.feedback || 'Sesuai protokol klinis' });
        } else {
          improvements.push({ text: `Keputusan ${i + 1}: "${a.teks}"`, detail: a.feedback || 'Kurang sesuai prioritas tindakan', tip: 'Review materi terkait di N-Labs' });
        }
      });
    }

    return { strengths, improvements };
  };

  const feedback = buildFeedback();
  const score = lastSessionData?.score || lastSessionData?.skor || 0;
  const sessionType = lastSessionData?.type || lastSessionData?.fitur || 'Simulasi';

  // Decision flow visualization data
  const decisionFlow = lastSessionData?.decisions?.slice(0, 8) || lastSessionData?.answers?.slice(0, 8) || [];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="section-title flex items-center gap-2">
          <HiSparkles className="text-purple-400" /> N-Sense
        </h1>
        <p className="section-subtitle">
          AI-Powered Intelligent Feedback System — Analisis performa, rekomendasi belajar personal, dan visualisasi keputusan klinis.
        </p>
      </div>

      {!hasSession ? (
        /* No Session State */
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-8 text-center">
          <span className="text-5xl block mb-4">🧠</span>
          <h2 className="text-lg font-bold text-white mb-2">Belum Ada Data Sesi</h2>
          <p className="text-xs text-nerva-darkgray mb-6 max-w-md mx-auto">
            Selesaikan simulasi di N-Rush, N-Case, atau N-Sync terlebih dahulu untuk mendapatkan analisis AI yang dipersonalisasi.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <button onClick={() => navigate('/dashboard/nrush')} className="btn-primary text-sm px-5 py-2.5">🔥 N-Rush</button>
            <button onClick={() => navigate('/dashboard/ncase')} className="btn-teal text-sm px-5 py-2.5">🏥 N-Case</button>
            <button onClick={() => navigate('/dashboard/nsync')} className="btn-secondary text-sm px-5 py-2.5">🤝 N-Sync</button>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Score Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="card p-5 md:col-span-1">
              <div className="text-center">
                <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-2xl font-bold border-4 ${
                  score >= 80 ? 'border-green-500/50 text-green-400 bg-green-500/10' :
                  score >= 60 ? 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10' :
                  'border-red-500/50 text-red-400 bg-red-500/10'
                }`}>
                  {score}
                </div>
                <p className="text-sm font-bold text-white mt-2">{sessionType}</p>
                <p className="text-[10px] text-nerva-darkgray">
                  {score >= 80 ? '🏆 Performa Excellent' : score >= 60 ? '👍 Performa Baik' : '📖 Perlu Peningkatan'}
                </p>
                {lastSessionData.level && (
                  <p className="text-[10px] text-nerva-darkgray mt-1">Level {lastSessionData.level}</p>
                )}
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="card p-5 md:col-span-2">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <HiChartBar className="text-nerva-teal" /> Ringkasan Performa
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-500/10 rounded-xl p-3 border border-green-500/20 text-center">
                  <p className="text-xl font-bold text-green-400">{feedback.strengths.length}</p>
                  <p className="text-[10px] text-nerva-darkgray">Keputusan Tepat</p>
                </div>
                <div className="bg-red-500/10 rounded-xl p-3 border border-red-500/20 text-center">
                  <p className="text-xl font-bold text-red-400">{feedback.improvements.length}</p>
                  <p className="text-[10px] text-nerva-darkgray">Perlu Perbaikan</p>
                </div>
                {lastSessionData.patients && (
                  <>
                    <div className="bg-blue-500/10 rounded-xl p-3 border border-blue-500/20 text-center">
                      <p className="text-xl font-bold text-blue-400">
                        {lastSessionData.patients.filter(p => p.tertangani).length}/{lastSessionData.patients.length}
                      </p>
                      <p className="text-[10px] text-nerva-darkgray">Pasien Ditangani</p>
                    </div>
                    <div className="bg-purple-500/10 rounded-xl p-3 border border-purple-500/20 text-center">
                      <p className="text-xl font-bold text-purple-400">
                        {Math.round(lastSessionData.patients.reduce((s, p) => s + (p.skor || 0), 0) / lastSessionData.patients.length)}
                      </p>
                      <p className="text-[10px] text-nerva-darkgray">Skor Rata-rata</p>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </div>

          {/* Decision Flow Visualization */}
          {decisionFlow.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="card p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                🔀 Decision Flow — Alur Keputusan Klinis
              </h3>
              <div className="flex flex-wrap gap-2 items-center">
                {decisionFlow.map((d, i) => {
                  const isCorrect = d.benar;
                  const label = d.tindakan || d.teks || `Step ${i + 1}`;
                  return (
                    <div key={i} className="flex items-center gap-1">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.08 }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${
                          isCorrect
                            ? 'border-green-500/30 bg-green-500/10 text-green-400'
                            : 'border-red-500/30 bg-red-500/10 text-red-400'
                        }`}
                        title={d.feedback || ''}
                      >
                        {isCorrect ? <HiCheck className="text-xs" /> : <HiX className="text-xs" />}
                        <span className="truncate max-w-[100px]">{label}</span>
                      </motion.div>
                      {i < decisionFlow.length - 1 && (
                        <HiArrowRight className="text-nerva-darkgray text-xs flex-shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Strengths */}
          {feedback.strengths.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="card p-5 border-l-4 border-green-500">
              <h3 className="text-sm font-bold text-white mb-3">✅ Yang Berjalan Baik</h3>
              <div className="space-y-2">
                {feedback.strengths.slice(0, 6).map((item, i) => (
                  <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-green-500/5">
                    <span className="text-green-400 flex-shrink-0 text-sm">✅</span>
                    <div>
                      <p className="text-xs text-white font-medium">{item.text}</p>
                      <p className="text-[10px] text-nerva-darkgray mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Improvements */}
          {feedback.improvements.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
              className="card p-5 border-l-4 border-red-500">
              <h3 className="text-sm font-bold text-white mb-3">⚠️ Yang Perlu Diperbaiki</h3>
              <div className="space-y-3">
                {feedback.improvements.slice(0, 5).map((item, i) => (
                  <div key={i}>
                    <div className="flex items-start gap-2 p-2 rounded-lg bg-red-500/5">
                      <span className="text-red-400 flex-shrink-0 text-sm">❌</span>
                      <div>
                        <p className="text-xs text-white font-medium">{item.text}</p>
                        <p className="text-[10px] text-nerva-darkgray mt-0.5">{item.detail}</p>
                      </div>
                    </div>
                    {item.tip && (
                      <div className="ml-6 mt-1 bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-2">
                        <p className="text-[10px] text-yellow-300">💡 <span className="font-medium">Tips:</span> {item.tip}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* AI Recommendations */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="card p-5 border border-purple-500/20">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <HiLightBulb className="text-yellow-400" /> Rekomendasi AI
            </h3>
            <div className="space-y-2">
              {[
                { icon: '🔥', title: 'Ulangi simulasi N-Rush', desc: 'Repetisi meningkatkan kecepatan clinical reasoning', path: '/dashboard/nrush' },
                { icon: '📚', title: 'Review materi di N-Labs', desc: 'Perkuat pemahaman teori sebelum praktik', path: '/dashboard/nlabs' },
                { icon: '📋', title: 'Cek kompetensi di N-Grade', desc: 'Evaluasi kompetensi di 7 area keperawatan', path: '/dashboard/ngrade' },
                { icon: '📊', title: 'Lihat trend di N-Track', desc: 'Monitor perkembangan performa secara longitudinal', path: '/dashboard/ntrack' },
              ].map((rec, i) => (
                <button key={i} onClick={() => navigate(rec.path)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl bg-nerva-blue/5 border border-nerva-blue/20 hover:border-nerva-teal/30 hover:bg-nerva-teal/5 transition-all text-left">
                  <span className="text-lg">{rec.icon}</span>
                  <div>
                    <p className="text-xs text-white font-medium">{rec.title}</p>
                    <p className="text-[10px] text-nerva-darkgray">{rec.desc}</p>
                  </div>
                  <HiArrowRight className="text-nerva-darkgray ml-auto text-xs" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Perfect Score Celebration */}
          {score >= 95 && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="card p-6 text-center bg-gradient-to-br from-green-500/10 to-nerva-teal/10 border border-green-500/30">
              <span className="text-4xl block mb-2">🎉</span>
              <h3 className="text-lg font-bold text-white">Skor Hampir Sempurna!</h3>
              <p className="text-xs text-nerva-darkgray mt-1">
                Performa luar biasa! Kamu siap menghadapi kasus yang lebih menantang.
              </p>
            </motion.div>
          )}
        </>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 flex-wrap">
        <button onClick={() => navigate('/dashboard/nrush')} className="btn-primary text-sm px-5 py-2.5">🔥 N-Rush</button>
        <button onClick={() => navigate('/dashboard/ncase')} className="btn-teal text-sm px-5 py-2.5">🏥 N-Case</button>
        <button onClick={() => navigate('/dashboard/ntrack')} className="btn-secondary text-sm px-5 py-2.5">📊 N-Track</button>
      </div>
    </motion.div>
  );
};

export default NSense;
