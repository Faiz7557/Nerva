import { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMateriStore } from '../../../store/materiStore';
import { useProgress } from '../../../hooks/useProgress';
import { useGamificationStore } from '../../../store/gamificationStore';
import { HiArrowLeft, HiBookmark, HiBookmarkAlt, HiExternalLink } from 'react-icons/hi';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const NLabsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark } = useProgress();
  const { materiList } = useMateriStore();

  const materi = materiList.find(m => m.id === id);
  const { addXP, updateStat } = useGamificationStore();
  const xpAwarded = useRef(false);

  useEffect(() => {
    if (materi && !xpAwarded.current) {
      xpAwarded.current = true;
      addXP(10, `Baca: ${materi.judul}`);
      updateStat('materiDibaca', (v) => v + 1);
      toast.success('+10 XP — Materi dibaca!', { icon: '📚', duration: 2000 });
    }
  }, [materi]);

  if (!materi) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">📋</p>
        <p className="text-nerva-darkgray text-lg">Materi tidak ditemukan</p>
        <button onClick={() => navigate('/dashboard/nlabs')} className="btn-primary mt-4">
          Kembali ke N-Labs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back Button */}
      <button onClick={() => navigate('/dashboard/nlabs')}
        className="flex items-center gap-2 text-nerva-darkgray hover:text-nerva-royal transition-colors font-medium">
        <HiArrowLeft /> Kembali ke N-Labs
      </button>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="text-5xl">{materi.icon}</div>
            <div>
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs font-semibold text-nerva-royal bg-nerva-light px-2 py-0.5 rounded-full">
                  {materi.kategori}
                </span>
                {materi.evidenceLevel && (
                  <span className="text-xs font-semibold text-white bg-indigo-600 px-2 py-0.5 rounded-full flex items-center gap-1">
                    🏆 {materi.evidenceLevel}
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-nerva-navy mt-2">{materi.judul}</h1>
              <p className="text-sm text-nerva-darkgray mt-1">✅ Divalidasi oleh {materi.validasi}</p>
            </div>
          </div>
          <button onClick={() => {
            const wasBookmarked = isBookmarked(materi.id);
            toggleBookmark(materi.id);
            toast(wasBookmarked ? '🔖 Bookmark dihapus' : '📌 Ditambahkan ke bookmark', {
              icon: wasBookmarked ? '🗑️' : '⭐',
            });
          }}
            className="text-2xl text-nerva-darkgray hover:text-nerva-yellow transition-colors">
            {isBookmarked(materi.id) ? <HiBookmark className="text-nerva-yellow" /> : <HiBookmarkAlt />}
          </button>
        </div>
        <p className="mt-4 text-nerva-darkgray leading-relaxed">{materi.ringkasan}</p>

        {/* Sumber */}
        <div className="mt-4 flex flex-wrap gap-2">
          {materi.sumber.map((s, i) => (
            <span key={i} className="text-xs bg-nerva-light text-nerva-royal px-3 py-1 rounded-full font-medium">
              📎 {s}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Evidence-Based Practice (EBP) Grading Card */}
      {materi.evidenceLevel && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="card border-l-4 border-indigo-500 space-y-3">
          <h2 className="text-lg font-bold text-nerva-navy flex items-center gap-2">
            <span>🛡️</span> Evidence-Based Health Grading (EBP)
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md">
              Tingkat Bukti: {materi.evidenceLevel}
            </span>
            <span className="text-[11px] text-nerva-darkgray">
              Hierarki Validasi Keperawatan Nasional & Global
            </span>
          </div>
          <p className="text-xs text-nerva-darkgray leading-relaxed bg-nerva-gray p-3 rounded-lg border border-nerva-light">
            <strong>Keterangan Bukti Ilmiah:</strong> {materi.evidenceDesc || 'Materi ini disusun berdasarkan standar kompetensi dan riset klinis terstandar.'}
          </p>
        </motion.div>
      )}

      {/* Algoritma */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
        <h2 className="text-xl font-bold text-nerva-navy mb-4">🔀 Algoritma Penanganan</h2>
        <div className="space-y-3">
          {materi.algoritma.map((alg, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-nerva-sm bg-nerva-gray border border-nerva-light">
              <div className="flex-shrink-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold
                                ${i === 0 ? 'bg-nerva-red' : i === materi.algoritma.length - 1 ? 'bg-nerva-green' : 'bg-nerva-yellow'}`}>
                  {i + 1}
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-nerva-navy mb-1">
                  Jika: <span className="text-nerva-royal">{alg.kondisi}</span>
                </p>
                <p className="text-sm text-nerva-darkgray">
                  → {alg.tindakan}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Poin Penting */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
        <h2 className="text-xl font-bold text-nerva-navy mb-4">✅ Poin Penting</h2>
        <div className="space-y-3">
          {materi.poinPenting.map((poin, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-nerva-sm hover:bg-nerva-gray transition-colors">
              <span className="text-nerva-green text-lg flex-shrink-0">✓</span>
              <p className="text-nerva-navy">{poin}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Referensi */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
        <h2 className="text-xl font-bold text-nerva-navy mb-4">📚 Referensi</h2>
        <ul className="space-y-2">
          {materi.sumber.map((s, i) => (
            <li key={i} className="flex items-center gap-2 text-nerva-darkgray">
              <HiExternalLink className="text-nerva-royal" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button onClick={() => navigate('/dashboard/nlabs?tab=procedure')} className="btn-primary flex items-center gap-2">
          Lanjut ke Panduan Prosedur →
        </button>
        <button onClick={() => {
          const wasBookmarked = isBookmarked(materi.id);
          toggleBookmark(materi.id);
          toast(wasBookmarked ? '🔖 Bookmark dihapus' : '📌 Ditambahkan ke bookmark', {
            icon: wasBookmarked ? '🗑️' : '⭐',
          });
        }} className="btn-secondary">
          {isBookmarked(materi.id) ? '🔖 Hapus Bookmark' : '📌 Bookmark'}
        </button>
      </div>
    </div>
  );
};

export default NLabsDetail;
