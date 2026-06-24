import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgressStore } from '../../../store/progressStore';
import { useMateriStore } from '../../../store/materiStore';
import { generateClinicalFeedback } from '../../../services/aiService';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSparkles, HiLightBulb, HiChartBar, HiArrowRight, HiCheck, HiX } from 'react-icons/hi';

const NSmartFeedback = () => {
  const navigate = useNavigate();
  const { lastSessionData } = useProgressStore();
  const { materiList } = useMateriStore();
  const hasSession = !!lastSessionData;

  const [aiFeedback, setAiFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (lastSessionData) {
      setLoading(true);
      generateClinicalFeedback(lastSessionData)
        .then(res => setAiFeedback(res))
        .catch(err => console.error('[NERVA AI] Feedback fetch failed:', err))
        .finally(() => setLoading(false));
    }
  }, [lastSessionData]);

  // Build local fallback feedback if AI is offline
  const buildLocalFeedback = () => {
    if (!lastSessionData) return { strengths: [], improvements: [] };
    const strengths = [];
    const improvements = [];

    if (lastSessionData.type === 'N-Rush Emergency' && lastSessionData.decisions) {
      lastSessionData.decisions.forEach((d) => {
        if (d.benar) {
          strengths.push({ text: `${d.pasienNama}: ${d.tindakan}`, detail: d.feedback });
        } else {
          improvements.push({ text: `${d.pasienNama}: ${d.tindakan}`, detail: d.feedback, tip: 'Review protokol terkait di N-Labs.' });
        }
      });
    }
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

  const getAdaptiveRecommendation = () => {
    if (!lastSessionData) return null;
    const score = lastSessionData.score || lastSessionData.skor || 0;
    
    // Determine target category based on session name or default
    const matchedCategory = lastSessionData.kategori || 'Kedaruratan';
    
    // Find matching material from library
    const matched = materiList.find(m => 
      m.kategori.toLowerCase() === matchedCategory.toLowerCase() ||
      m.judul.toLowerCase().includes(matchedCategory.toLowerCase())
    ) || materiList[0];

    return {
      score,
      category: matchedCategory,
      material: matched
    };
  };

  const feedback = buildLocalFeedback();
  const score = lastSessionData?.score || lastSessionData?.skor || 0;
  const sessionType = lastSessionData?.type || lastSessionData?.fitur || 'Simulasi';
  const decisionFlow = lastSessionData?.decisions?.slice(0, 8) || lastSessionData?.answers?.slice(0, 8) || [];
  const rec = getAdaptiveRecommendation();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="section-title flex items-center gap-2">
          <HiSparkles className="text-purple-400" /> N-Smart — AI Learning Support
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
            Selesaikan simulasi di N-Rush, N-Smart, atau N-Sync terlebih dahulu untuk mendapatkan analisis AI yang dipersonalisasi.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <button onClick={() => navigate('/dashboard/nrush')} className="btn-primary text-sm px-5 py-2.5">🔥 N-Rush</button>
            <button onClick={() => navigate('/dashboard/nsmart')} className="btn-teal text-sm px-5 py-2.5">🏥 N-Smart</button>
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
                  score >= 70 ? 'border-green-500/50 text-green-400 bg-green-500/10' :
                  score >= 50 ? 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10' :
                  'border-red-500/50 text-red-400 bg-red-500/10'
                }`}>
                  {score}
                </div>
                <p className="text-sm font-bold text-white mt-2">{sessionType}</p>
                <p className="text-[10px] text-nerva-darkgray">
                  {score >= 70 ? '🏆 Performa Lulus' : score >= 50 ? '👍 Performa Baik' : '📖 Perlu Peningkatan'}
                </p>
                {lastSessionData.waktu && (
                  <p className="text-[9px] text-nerva-darkgray mt-2">Diselesaikan: {lastSessionData.waktu}</p>
                )}
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="card p-5 md:col-span-2">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <HiChartBar className="text-nerva-teal" /> Ringkasan Performa Sesi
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
                        transition={{ delay: i * 0.05 }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-medium ${
                          isCorrect
                            ? 'border-green-500/30 bg-green-500/10 text-green-400'
                            : 'border-red-500/30 bg-red-500/10 text-red-400'
                        }`}
                        title={d.feedback || ''}
                      >
                        {isCorrect ? <HiCheck className="text-xs" /> : <HiX className="text-xs" />}
                        <span className="truncate max-w-[120px]">{label}</span>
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

          {/* Rich AI Feedback from Gemini */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-5 border border-purple-500/20"
          >
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2 border-b border-nerva-blue/15 pb-2">
              <HiSparkles className="text-purple-400 animate-pulse" /> Analisis Klinis Cerdas Nerix
            </h3>
            
            {loading ? (
              /* Loading Skeleton */
              <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-nerva-blue/20 rounded w-1/3"></div>
                <div className="h-3 bg-nerva-blue/10 rounded w-full"></div>
                <div className="h-3 bg-nerva-blue/10 rounded w-5/6"></div>
                <div className="h-3 bg-nerva-blue/10 rounded w-4/5"></div>
              </div>
            ) : aiFeedback ? (
              /* Markdown Feedback Rendered Cleanly */
              <div className="text-xs text-gray-300 leading-relaxed space-y-3 whitespace-pre-line">
                {aiFeedback}
              </div>
            ) : (
              /* Local Fallback Feedback view */
              <div className="space-y-4">
                {feedback.strengths.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-green-400">✅ Poin Kuat:</h4>
                    {feedback.strengths.slice(0, 3).map((item, i) => (
                      <p key={i} className="text-xs text-gray-300">• <span className="font-bold">{item.text}</span>: {item.detail}</p>
                    ))}
                  </div>
                )}
                {feedback.improvements.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-red-400">⚠️ Area Perbaikan:</h4>
                    {feedback.improvements.slice(0, 3).map((item, i) => (
                      <p key={i} className="text-xs text-gray-300">• <span className="font-bold">{item.text}</span>: {item.detail}</p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Adaptive AI Learning Recommendations Card */}
          {rec && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className={`card p-5 border-l-4 ${rec.score < 70 ? 'border-amber-500' : 'border-nerva-teal'}`}
            >
              <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                <HiLightBulb className="text-yellow-400 animate-bounce" /> Rekomendasi Belajar Personal
              </h3>
              
              <div className="space-y-3">
                {rec.score < 70 ? (
                  <>
                    <p className="text-xs text-gray-300">
                      Skor Anda masih di bawah Kriteria Ketuntasan Minimal (70%). Nerix menyarankan Anda untuk mempelajari materi teoritis dan SOP penanganan yang relevan di Smart Clinical Library sebelum mengulangi kuis kasus ini.
                    </p>
                    {/* Link to recommended material */}
                    <button
                      onClick={() => navigate(`/dashboard/nlabs/library/${rec.material.id}`)}
                      className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 hover:border-amber-500/50 hover:bg-amber-500/10 transition-all text-left"
                    >
                      <span className="text-2xl">{rec.material.icon}</span>
                      <div className="flex-1">
                        <span className="text-[9px] font-bold text-amber-400 uppercase tracking-wider block">BACA REFERENSI:</span>
                        <p className="text-xs text-white font-bold">{rec.material.judul}</p>
                        <p className="text-[10px] text-nerva-darkgray mt-0.5">{rec.material.ringkasan}</p>
                      </div>
                      <HiArrowRight className="text-amber-400 ml-auto text-sm" />
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-xs text-gray-300">
                      Luar biasa! Anda telah melampaui batas kelulusan kasus dengan baik. Nerix merekomendasikan Anda untuk menguji kecepatan keputusan klinis di bawah tekanan waktu di modul **N-RUSH** atau mencoba kasus sulit lainnya.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => navigate('/dashboard/nrush')}
                        className="flex items-center gap-3 p-3 rounded-xl bg-nerva-teal/5 border border-nerva-teal/20 hover:border-nerva-teal/50 hover:bg-nerva-teal/10 transition-all text-left"
                      >
                        <span className="text-xl">🔥</span>
                        <div>
                          <p className="text-xs text-white font-bold">Uji Kecepatan N-RUSH</p>
                          <p className="text-[9px] text-nerva-darkgray">Simulasi Triage IGD Cepat</p>
                        </div>
                        <HiArrowRight className="text-nerva-teal ml-auto text-xs" />
                      </button>

                      <button
                        onClick={() => navigate('/dashboard/nsmart')}
                        className="flex items-center gap-3 p-3 rounded-xl bg-nerva-blue/5 border border-nerva-blue/20 hover:border-nerva-teal/30 hover:bg-nerva-teal/5 transition-all text-left"
                      >
                        <span className="text-xl">🏥</span>
                        <div>
                          <p className="text-xs text-white font-bold">Kasus N-Smart Lainnya</p>
                          <p className="text-[9px] text-nerva-darkgray">Pilih Kasus Level "Sulit"</p>
                        </div>
                        <HiArrowRight className="text-nerva-teal ml-auto text-xs" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 flex-wrap">
        <button onClick={() => navigate('/dashboard/nsmart')} className="btn-primary text-sm px-5 py-2.5">🏥 N-Smart Dashboard</button>
        <button onClick={() => navigate('/dashboard/nlabs')} className="btn-teal text-sm px-5 py-2.5">📚 N-Labs Library</button>
      </div>
    </motion.div>
  );
};

export default NSmartFeedback;
