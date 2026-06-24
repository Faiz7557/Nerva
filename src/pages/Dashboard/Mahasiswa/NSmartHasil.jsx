import { useLocation, useNavigate } from 'react-router-dom';
import { useProgressStore } from '../../../store/progressStore';
import { exportNSmartResultPDF } from '../../../utils/exportPDF';
import { motion } from 'framer-motion';
import { getSkorLabel } from '../../../utils/helpers';
import { HiDownload } from 'react-icons/hi';
import toast from 'react-hot-toast';

const NSmartHasil = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { lastCaseResult } = useProgressStore();

  // Use location.state first, fallback to persisted store data
  const stateData = location.state || lastCaseResult;
  const answers = stateData?.answers;
  const kasus = stateData?.kasus;

  if (!answers || !kasus) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">📊</p>
        <p className="text-nerva-darkgray text-lg">Data hasil tidak ditemukan</p>
        <p className="text-nerva-darkgray text-sm mt-1">Silakan selesaikan kasus terlebih dahulu</p>
        <button onClick={() => navigate('/dashboard/nsmart')} className="btn-primary mt-4">Kembali ke N-Smart</button>
      </div>
    );
  }

  const benar = answers.filter(a => a.benar).length;
  const total = answers.length;
  const skor = Math.round((benar / total) * 100);
  const skorInfo = getSkorLabel(skor);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Result Header */}
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        className="card text-center py-12">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }}
          className="text-7xl mb-4">
          {skor >= 70 ? '✅' : '❌'}
        </motion.div>
        <h1 className="text-3xl font-bold text-nerva-navy mb-2">
          {skor >= 70 ? 'Keputusan Tepat!' : 'Kurang Tepat'}
        </h1>
        <p className={`text-5xl font-extrabold mb-2 ${skorInfo.color}`}>{skor}%</p>
        <p className={`text-lg font-semibold ${skorInfo.color}`}>{skorInfo.label}</p>
        <p className="text-nerva-darkgray mt-2">{benar} dari {total} keputusan benar</p>
        <p className="text-xs text-nerva-darkgray mt-1">Kasus: {kasus.judul}</p>
      </motion.div>

      {/* Detail Answers */}
      <div className="space-y-4">
        <h2 className="section-title">Ringkasan Keputusan</h2>
        {answers.map((ans, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className={`card border-2 ${ans.benar ? 'border-nerva-green' : 'border-nerva-red'}`}>
            <div className="flex items-start gap-4">
              <span className="text-3xl">{ans.benar ? '✅' : '❌'}</span>
              <div>
                <p className="text-xs text-nerva-darkgray mb-1">Keputusan {i + 1}</p>
                <p className="font-semibold text-nerva-navy mb-2">Jawaban: {ans.teks}</p>
                <p className={`text-sm ${ans.benar ? 'text-nerva-green' : 'text-nerva-red'}`}>
                  {ans.feedback}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button onClick={() => navigate('/dashboard/nsmart')} className="btn-primary flex-1">
          Kembali ke Daftar Kasus
        </button>
        <button onClick={() => {
          exportNSmartResultPDF(kasus.judul, kasus.pasien, answers, skor);
          toast.success('PDF hasil kasus berhasil di-export!');
        }} className="btn-secondary flex-1 flex items-center justify-center gap-2">
          <HiDownload /> Export PDF
        </button>
        <button onClick={() => navigate('/dashboard/nsmart/feedback')} className="btn-teal flex-1">
          🧠 Lihat Feedback AI
        </button>
      </div>
    </div>
  );
};

export default NSmartHasil;
