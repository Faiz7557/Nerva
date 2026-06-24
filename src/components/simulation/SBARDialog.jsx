import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';

const SBARDialog = ({ isOpen, onClose, patient, onSubmit }) => {
  const [sbarData, setSbarData] = useState({
    situation: '',
    background: '',
    assessment: '',
    recommendation: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);

  const situationOptions = patient ? [
    `Pasien ${patient.nama}, ${patient.usia} tahun, datang dengan keluhan ${patient.kondisi}`,
    `Melaporkan kondisi pasien ${patient.nama} yang membutuhkan perhatian segera`,
    `Pasien ${patient.nama} mengalami perubahan kondisi yang signifikan`,
  ] : [];

  const assessmentOptions = [
    'Pasien dalam kondisi kritis, membutuhkan intervensi segera',
    'Kondisi pasien stabil dengan monitoring ketat',
    'Pasien menunjukkan tanda-tanda perburukan, perlu evaluasi ulang',
    'Tanda vital abnormal, risiko deteriorasi tinggi',
  ];

  const recommendationOptions = [
    'Mohon visite segera untuk evaluasi dan tata laksana lanjutan',
    'Mohon instruksi pemberian terapi tambahan',
    'Mohon persetujuan untuk tindakan diagnostik lanjutan',
    'Mohon koordinasi dengan tim spesialis terkait',
  ];

  const handleSubmit = () => {
    // Score based on completeness
    let s = 0;
    if (sbarData.situation) s += 25;
    if (sbarData.background.length > 10) s += 25;
    if (sbarData.assessment) s += 25;
    if (sbarData.recommendation) s += 25;
    setScore(s);
    setSubmitted(true);
    onSubmit?.({ ...sbarData, score: s, patientId: patient?.id });
  };

  const handleClose = () => {
    setSbarData({ situation: '', background: '', assessment: '', recommendation: '' });
    setSubmitted(false);
    setScore(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-nerva-navy border border-nerva-blue/30 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-nerva-blue/20">
            <div>
              <h3 className="text-white font-bold flex items-center gap-2">📋 Komunikasi SBAR</h3>
              {patient && (
                <p className="text-xs text-nerva-darkgray mt-0.5">Pasien: {patient.nama}</p>
              )}
            </div>
            <button onClick={handleClose} className="text-nerva-darkgray hover:text-white p-1">
              <HiX className="text-lg" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            {!submitted ? (
              <>
                {/* S - Situation */}
                <div>
                  <label className="text-xs font-bold text-yellow-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-400 text-xs font-bold">S</span>
                    Situation
                  </label>
                  <select
                    value={sbarData.situation}
                    onChange={(e) => setSbarData({ ...sbarData, situation: e.target.value })}
                    className="w-full bg-nerva-blue/10 border border-nerva-blue/30 rounded-lg px-3 py-2 text-sm text-white focus:border-nerva-teal/50 outline-none"
                  >
                    <option value="">Pilih deskripsi situasi...</option>
                    {situationOptions.map((opt, i) => (
                      <option key={i} value={opt} className="bg-nerva-navy">{opt}</option>
                    ))}
                  </select>
                </div>

                {/* B - Background */}
                <div>
                  <label className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-bold">B</span>
                    Background
                  </label>
                  <textarea
                    value={sbarData.background}
                    onChange={(e) => setSbarData({ ...sbarData, background: e.target.value })}
                    placeholder="Jelaskan riwayat pasien, terapi yang sudah diberikan, alergi, dll..."
                    className="w-full bg-nerva-blue/10 border border-nerva-blue/30 rounded-lg px-3 py-2 text-sm text-white placeholder-nerva-darkgray/50 focus:border-nerva-teal/50 outline-none resize-none h-20"
                  />
                </div>

                {/* A - Assessment */}
                <div>
                  <label className="text-xs font-bold text-green-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs font-bold">A</span>
                    Assessment
                  </label>
                  <select
                    value={sbarData.assessment}
                    onChange={(e) => setSbarData({ ...sbarData, assessment: e.target.value })}
                    className="w-full bg-nerva-blue/10 border border-nerva-blue/30 rounded-lg px-3 py-2 text-sm text-white focus:border-nerva-teal/50 outline-none"
                  >
                    <option value="">Pilih hasil asesmen...</option>
                    {assessmentOptions.map((opt, i) => (
                      <option key={i} value={opt} className="bg-nerva-navy">{opt}</option>
                    ))}
                  </select>
                </div>

                {/* R - Recommendation */}
                <div>
                  <label className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-xs font-bold">R</span>
                    Recommendation
                  </label>
                  <select
                    value={sbarData.recommendation}
                    onChange={(e) => setSbarData({ ...sbarData, recommendation: e.target.value })}
                    className="w-full bg-nerva-blue/10 border border-nerva-blue/30 rounded-lg px-3 py-2 text-sm text-white focus:border-nerva-teal/50 outline-none"
                  >
                    <option value="">Pilih rekomendasi...</option>
                    {recommendationOptions.map((opt, i) => (
                      <option key={i} value={opt} className="bg-nerva-navy">{opt}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!sbarData.situation}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-nerva-teal to-nerva-cyan text-white font-semibold 
                             hover:shadow-lg hover:shadow-nerva-teal/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Kirim Laporan SBAR
                </button>
              </>
            ) : (
              /* Result */
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center py-4">
                <div className={`text-4xl font-bold mb-2 ${score >= 75 ? 'text-green-400' : score >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {score}/100
                </div>
                <p className="text-sm text-white font-medium mb-1">Skor Komunikasi SBAR</p>
                <p className="text-xs text-nerva-darkgray mb-4">
                  {score >= 75 ? 'Komunikasi SBAR yang baik dan terstruktur! 🎉' 
                    : score >= 50 ? 'Cukup baik, pastikan semua komponen SBAR terisi lengkap.'
                    : 'Perlu peningkatan — pastikan semua komponen SBAR terisi.'}
                </p>
                <button onClick={handleClose}
                  className="px-6 py-2 rounded-lg bg-nerva-blue/30 text-white text-sm hover:bg-nerva-blue/50 transition-all">
                  Tutup
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SBARDialog;
