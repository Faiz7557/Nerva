import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCaseStore } from '../../../store/caseStore';
import { generateClinicalCase } from '../../../services/aiService';
import { motion, AnimatePresence } from 'framer-motion';
import { HiStar, HiArrowRight, HiSparkles, HiX } from 'react-icons/hi';
import Badge from '../../../components/shared/Badge';
import toast from 'react-hot-toast';

const NSmart = () => {
  const [filter, setFilter] = useState('Semua');
  const navigate = useNavigate();

  // Load dynamic cases from store
  const { cases, addCase } = useCaseStore();

  // Modal & AI Generator states
  const [showGenModal, setShowGenModal] = useState(false);
  const [genCategory, setGenCategory] = useState('Kedaruratan');
  const [genDifficulty, setGenDifficulty] = useState('Menengah');
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('Nerix sedang merancang kasus...');

  const kategoriList = ['Semua', ...new Set(cases.map(k => k.kategori))];

  const filtered = cases.filter(k => 
    filter === 'Semua' || k.kategori === filter
  );

  // Cycling loading messages for premium AI feel
  useEffect(() => {
    let interval;
    if (loading) {
      const messages = [
        'Nerix sedang menyusun rekam medis digital...',
        'Memformulasikan parameter tanda-tanda vital...',
        'Merancang skenario keputusan klinis...',
        'Menyusun feedback edukasi keperawatan...',
        'Menyelaraskan standar kompetensi PPNI...'
      ];
      let idx = 0;
      interval = setInterval(() => {
        idx = (idx + 1) % messages.length;
        setLoadingMsg(messages[idx]);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerateCase = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingMsg('Menghubungi AI Tutor Nerix...');
    try {
      const newCase = await generateClinicalCase(genCategory, genDifficulty);
      if (newCase) {
        addCase(newCase);
        toast.success('🎉 Kasus adaptif baru berhasil dibuat oleh AI!');
        setShowGenModal(false);
        // Find the newly added case (it will be at the end of the array)
        // Wait, addCase will add it with a generated ID, let's refresh or find it
        // Or we can just let them select it from the dashboard.
      } else {
        toast.error('Gagal membuat kasus.');
      }
    } catch (err) {
      toast.error('Terjadi kesalahan saat generate kasus.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center max-sm:flex-col max-sm:items-start gap-4">
        <div>
          <h1 className="section-title">🏥 N-Smart — Adaptive Clinical Case Training</h1>
          <p className="section-subtitle">Latih kemampuan reasoning klinis dengan kasus adaptif berbasis skenario</p>
        </div>
        <div className="flex gap-3 max-sm:w-full">
          <button
            onClick={() => setShowGenModal(true)}
            className="btn-primary flex items-center gap-2 text-sm px-4 py-2.5 font-medium whitespace-nowrap"
          >
            <HiSparkles className="text-amber-300 animate-pulse" /> Buat Kasus AI
          </button>
          <button
            onClick={() => navigate('/dashboard/nsmart/feedback')}
            className="btn-teal flex items-center gap-2 text-sm px-4 py-2.5 font-medium whitespace-nowrap"
          >
            🧠 AI Learning Support
          </button>
        </div>
      </div>

      {/* Kategori Filter */}
      <div className="flex flex-wrap gap-2">
        {kategoriList.map((kat) => (
          <button key={kat} onClick={() => setFilter(kat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all
                       ${filter === kat
                        ? 'bg-nerva-royal text-white shadow-nerva'
                        : 'bg-white text-nerva-darkgray border border-nerva-light hover:border-nerva-royal'}`}>
            {kat}
          </button>
        ))}
      </div>

      {/* Kasus Grid */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {filtered.map((kasus, i) => (
          <motion.div key={kasus.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="card-hover relative flex flex-col justify-between" onClick={() => navigate(`/dashboard/nsmart/${kasus.id}`)}>
            {kasus.selesai && (
              <div className="absolute top-4 right-4">
                <Badge tipe="hijau" teks="✅ Selesai" />
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge tipe={kasus.tingkat === 'Sulit' ? 'merah' : kasus.tingkat === 'Menengah' ? 'kuning' : 'hijau'} teks={kasus.tingkat} />
                <span className="text-[10px] text-nerva-darkgray font-bold uppercase">{kasus.kategori}</span>
              </div>

              <h3 className="text-base font-bold text-nerva-navy mb-2 line-clamp-1">{kasus.judul}</h3>
              
              <div className="bg-nerva-gray rounded-nerva-sm p-3 mb-3 border border-nerva-light">
                <p className="text-xs text-nerva-navy font-bold">{kasus.pasien.nama}, {kasus.pasien.usia} tahun</p>
                <p className="text-[11px] text-nerva-darkgray mt-1 line-clamp-2">{kasus.pasien.keluhan}</p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mt-2">
                <span className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, j) => (
                    <HiStar key={j} className={`text-xs ${j < kasus.bintang ? 'text-nerva-yellow' : 'text-gray-300'}`} />
                  ))}
                </span>
                <span className="text-[11px] text-nerva-darkgray">{kasus.langkah.length} keputusan</span>
              </div>

              <button className="mt-4 w-full btn-primary flex items-center justify-center gap-2 text-xs py-2">
                {kasus.selesai ? 'Ulangi Kasus' : 'Mulai Kasus'} <HiArrowRight />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🏥</p>
          <p className="text-nerva-darkgray text-base">Tidak ada kasus dalam kategori ini.</p>
        </div>
      )}

      {/* AI Case Generation Modal */}
      <AnimatePresence>
        {showGenModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-nerva-navy border border-nerva-blue/30 rounded-2xl w-full max-w-md shadow-2xl p-6 relative overflow-hidden"
            >
              {loading ? (
                /* Loading State */
                <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center">
                  <div className="relative">
                    <span className="text-5xl block animate-bounce">🧠</span>
                    <span className="absolute -top-1 -right-1 text-2xl animate-ping">⚡</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">AI Case Architect</h3>
                    <p className="text-xs text-nerva-teal font-medium animate-pulse">{loadingMsg}</p>
                  </div>
                  <div className="w-48 bg-nerva-blue/20 rounded-full h-1.5 overflow-hidden">
                    <motion.div 
                      className="h-1.5 rounded-full bg-nerva-teal" 
                      animate={{ x: [-100, 200] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    />
                  </div>
                </div>
              ) : (
                /* Form State */
                <>
                  <div className="flex justify-between items-center pb-4 border-b border-nerva-blue/20 mb-4">
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <HiSparkles className="text-amber-400" /> Rancang Kasus Klinis AI
                    </h2>
                    <button
                      onClick={() => setShowGenModal(false)}
                      className="text-nerva-darkgray hover:text-white p-1 rounded-lg"
                    >
                      <HiX className="text-lg" />
                    </button>
                  </div>

                  <form onSubmit={handleGenerateCase} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-gray-300 font-bold mb-2">Kategori Kasus Klinis *</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Kedaruratan', 'Medikal', 'Bedah', 'Anak', 'Maternitas', 'Jiwa'].map(cat => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setGenCategory(cat)}
                            className={`py-2 px-1 rounded-lg border text-[10px] font-bold text-center transition-all ${
                              genCategory === cat
                                ? 'bg-nerva-royal border-nerva-royal text-white shadow-nerva'
                                : 'bg-nerva-navy border-nerva-blue/20 text-nerva-darkgray hover:border-nerva-royal'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-300 font-bold mb-2">Tingkat Kesulitan Skenario *</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Mudah', 'Menengah', 'Sulit'].map(diff => (
                          <button
                            key={diff}
                            type="button"
                            onClick={() => setGenDifficulty(diff)}
                            className={`py-2 px-2 rounded-lg border text-xs font-bold text-center transition-all ${
                              genDifficulty === diff
                                ? 'bg-nerva-royal border-nerva-royal text-white shadow-nerva'
                                : 'bg-nerva-navy border-nerva-blue/20 text-nerva-darkgray hover:border-nerva-royal'
                            }`}
                          >
                            {diff}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/15 text-[10px] text-yellow-200">
                      ⚠️ <strong className="text-yellow-400">Info:</strong> AI akan merancang skenario khusus berdasarkan standar kompetensi PPNI & SDKI. Pembuatan membutuhkan waktu sekitar 5-10 detik.
                    </div>

                    <div className="flex gap-3 justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setShowGenModal(false)}
                        className="btn-secondary py-2 px-4"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="btn-primary py-2 px-6 flex items-center gap-1.5"
                      >
                        <HiSparkles /> Mulai Generate
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NSmart;
