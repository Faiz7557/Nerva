import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useMateriStore } from '../../../store/materiStore';
import { useProgress } from '../../../hooks/useProgress';
import { HiSearch, HiBookmark, HiBookmarkAlt, HiX, HiPlus } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { askNerix } from '../../../services/aiService';

// Import subcomponents
import NLabsProcedure from './NLabsProcedure';
import NLabsSimulation from './NLabsSimulation';

const NLabs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'library';

  const handleTabChange = (tab) => {
    setSearchParams({ tab });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="section-title">📚 N-Labs — Integrated Simulation-Based Learning</h1>
        <p className="section-subtitle">Pusat pembelajaran simulasi keperawatan berbasis evidence dan interaktif</p>
      </div>

      {/* Tabs Selector */}
      <div className="flex border-b border-nerva-blue/20 max-sm:flex-col max-sm:space-y-2">
        <button
          onClick={() => handleTabChange('library')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 -mb-[2px] flex items-center gap-2 max-sm:border-b max-sm:w-full ${
            activeTab === 'library'
              ? 'border-nerva-royal text-nerva-royal max-sm:bg-nerva-royal/10'
              : 'border-transparent text-nerva-darkgray hover:text-nerva-royal'
          }`}
        >
          <span>📚</span> Smart Clinical Library
        </button>
        <button
          onClick={() => handleTabChange('procedure')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 -mb-[2px] flex items-center gap-2 max-sm:border-b max-sm:w-full ${
            activeTab === 'procedure'
              ? 'border-nerva-royal text-nerva-royal max-sm:bg-nerva-royal/10'
              : 'border-transparent text-nerva-darkgray hover:text-nerva-royal'
          }`}
        >
          <span>📋</span> Interactive Procedure Guide
        </button>
        <button
          onClick={() => handleTabChange('simulation')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 -mb-[2px] flex items-center gap-2 max-sm:border-b max-sm:w-full ${
            activeTab === 'simulation'
              ? 'border-nerva-royal text-nerva-royal max-sm:bg-nerva-royal/10'
              : 'border-transparent text-nerva-darkgray hover:text-nerva-royal'
          }`}
        >
          <span>🎮</span> Virtual Skill Simulation
        </button>
      </div>

      {/* Tab Contents */}
      <div>
        {activeTab === 'library' && <NLabsLibrary />}
        {activeTab === 'procedure' && <NLabsProcedure />}
        {activeTab === 'simulation' && <NLabsSimulation />}
      </div>
    </div>
  );
};

// Extracted Library Subcomponent
const NLabsLibrary = () => {
  const [search, setSearch] = useState('');
  const [kategori, setKategori] = useState('Semua');
  const { isBookmarked, toggleBookmark } = useProgress();
  const navigate = useNavigate();

  // Load from store
  const { materiList, addMateri } = useMateriStore();

  // Ask Nerix State
  const [nerixQuery, setNerixQuery] = useState('');
  const [nerixResult, setNerixResult] = useState(null);
  const [nerixLoading, setNerixLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form States
  const [formJudul, setFormJudul] = useState('');
  const [formKategori, setFormKategori] = useState('Kedaruratan');
  const [formIcon, setFormIcon] = useState('🫁');
  const [formValidasi, setFormValidasi] = useState('');
  const [formSumber, setFormSumber] = useState('');
  const [formEvidenceLevel, setFormEvidenceLevel] = useState('Level Ia');
  const [formEvidenceDesc, setFormEvidenceDesc] = useState('');
  const [formRingkasan, setFormRingkasan] = useState('');
  const [formKondisi1, setFormKondisi1] = useState('');
  const [formTindakan1, setFormTindakan1] = useState('');
  const [formKondisi2, setFormKondisi2] = useState('');
  const [formTindakan2, setFormTindakan2] = useState('');
  const [formPoinPenting, setFormPoinPenting] = useState('');

  const kategoriMateri = [
    "Semua",
    "Kedaruratan",
    "Medikal",
    "Bedah",
    "Tindakan Klinis",
    "Anak",
    "Maternitas"
  ];

  const filtered = materiList.filter(m => {
    const matchSearch = m.judul.toLowerCase().includes(search.toLowerCase()) ||
                       m.ringkasan.toLowerCase().includes(search.toLowerCase());
    const matchKategori = kategori === 'Semua' || m.kategori === kategori;
    return matchSearch && matchKategori;
  });

  const bookmarked = materiList.filter(m => isBookmarked(m.id));

  const handleAskNerix = async (e) => {
    e.preventDefault();
    if (!nerixQuery.trim()) return;
    setNerixLoading(true);
    setNerixResult(null);
    try {
      const res = await askNerix(nerixQuery, materiList);
      setNerixResult(res);
    } catch (err) {
      toast.error('Gagal mendapatkan respon AI.');
    } finally {
      setNerixLoading(false);
    }
  };

  const handleAddMateri = (e) => {
    e.preventDefault();
    if (!formJudul || !formValidasi || !formRingkasan || !formEvidenceDesc || !formPoinPenting) {
      toast.error('Harap lengkapi semua kolom wajib!');
      return;
    }

    const newMateri = {
      judul: formJudul,
      kategori: formKategori,
      icon: formIcon,
      validasi: formValidasi,
      sumber: formSumber ? formSumber.split(',').map(s => s.trim()).filter(Boolean) : ['Pedoman Praktik NERVA'],
      evidenceLevel: formEvidenceLevel,
      evidenceDesc: formEvidenceDesc,
      ringkasan: formRingkasan,
      algoritma: [
        { kondisi: formKondisi1, tindakan: formTindakan1 },
        { kondisi: formKondisi2, tindakan: formTindakan2 }
      ].filter(alg => alg.kondisi && alg.tindakan),
      poinPenting: formPoinPenting.split('\n').map(p => p.trim()).filter(Boolean)
    };

    addMateri(newMateri);
    toast.success('🎉 Materi klinis baru berhasil ditambahkan!');
    setShowAddModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormJudul('');
    setFormKategori('Kedaruratan');
    setFormIcon('🫁');
    setFormValidasi('');
    setFormSumber('');
    setFormEvidenceLevel('Level Ia');
    setFormEvidenceDesc('');
    setFormRingkasan('');
    setFormKondisi1('');
    setFormTindakan1('');
    setFormKondisi2('');
    setFormTindakan2('');
    setFormPoinPenting('');
  };

  return (
    <div className="space-y-6">
      {/* Ask Nerix & Search Bar Container */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray text-lg" />
              <input
                type="text" placeholder="Cari materi klinis..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                className="input-field pl-11 text-base"
              />
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary px-4 flex items-center gap-1 text-sm whitespace-nowrap"
            >
              <HiPlus /> Tambah Materi
            </button>
          </div>

          {/* Kategori Filter */}
          <div className="flex flex-wrap gap-2">
            {kategoriMateri.map((kat) => (
              <button key={kat}
                onClick={() => setKategori(kat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all
                           ${kategori === kat
                            ? 'bg-nerva-royal text-white shadow-nerva'
                            : 'bg-white text-nerva-darkgray border border-nerva-light hover:border-nerva-royal'}`}>
                {kat}
              </button>
            ))}
          </div>
        </div>

        {/* Ask Nerix AI Card */}
        <div className="card p-4 border border-nerva-blue/20 bg-nerva-navy/60 backdrop-blur-sm space-y-3">
          <h3 className="text-xs font-bold text-white flex items-center gap-1.5 uppercase tracking-wider">
            <span>💡</span> Ask Nerix (Cari dengan AI)
          </h3>
          <form onSubmit={handleAskNerix} className="flex gap-2">
            <input
              type="text"
              placeholder="Ketik keluhan klinis (ex: nyeri dada)..."
              value={nerixQuery}
              onChange={(e) => setNerixQuery(e.target.value)}
              className="input-field py-2 text-xs flex-1"
            />
            <button
              type="submit"
              disabled={nerixLoading}
              className="btn-primary py-2 px-3 text-xs"
            >
              {nerixLoading ? '...' : 'Cari'}
            </button>
          </form>

          {nerixLoading && (
            <div className="flex items-center gap-2 text-xs text-nerva-darkgray animate-pulse">
              <span className="w-2.5 h-2.5 rounded-full bg-nerva-royal animate-ping" />
              <span>Nerix sedang memikirkan kasus klinis Anda...</span>
            </div>
          )}

          {nerixResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-nerva-blue/5 rounded-lg border border-nerva-blue/15 text-[10px] space-y-2 text-gray-300"
            >
              <p><strong>Alasan:</strong> {nerixResult.alasan}</p>
              <p><strong>Tindakan Awal:</strong> <span className="text-yellow-400">{nerixResult.tindakanAwal}</span></p>
              {nerixResult.rekomendasiId && nerixResult.rekomendasiId.length > 0 && (
                <div className="pt-1.5 border-t border-nerva-blue/10 flex flex-wrap gap-1.5">
                  <span className="text-[9px] text-nerva-darkgray flex items-center">Rekomendasi:</span>
                  {nerixResult.rekomendasiId.map(recId => {
                    const matchedMat = materiList.find(m => m.id === recId);
                    if (!matchedMat) return null;
                    return (
                      <button
                        key={recId}
                        onClick={() => navigate(`/dashboard/nlabs/library/${recId}`)}
                        className="text-[9.5px] font-bold text-nerva-teal hover:underline flex items-center gap-0.5"
                      >
                        {matchedMat.icon} {matchedMat.judul} →
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5">
        {filtered.map((materi, i) => (
          <motion.div key={materi.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
            className="card-hover group relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                const wasBookmarked = isBookmarked(materi.id);
                toggleBookmark(materi.id);
                toast(wasBookmarked ? '🔖 Bookmark dihapus' : '📌 Ditambahkan ke bookmark', {
                  icon: wasBookmarked ? '🗑️' : '⭐',
                });
              }}
              className="absolute top-4 right-4 text-xl text-nerva-darkgray hover:text-nerva-yellow transition-colors font-medium">
              {isBookmarked(materi.id) ? <HiBookmark className="text-nerva-yellow" /> : <HiBookmarkAlt />}
            </button>

            <div className="text-4xl mb-3">{materi.icon}</div>
            <div className="flex flex-wrap gap-1.5 items-center">
              <span className="text-[10px] font-semibold text-nerva-royal bg-nerva-light px-2 py-0.5 rounded-full">
                {materi.kategori}
              </span>
              {materi.evidenceLevel && (
                <span className="text-[10px] font-semibold text-white bg-indigo-600 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                  🏆 {materi.evidenceLevel}
                </span>
              )}
            </div>
            <h3 className="font-bold text-nerva-navy mt-2 mb-1 pr-8">{materi.judul}</h3>
            <p className="text-xs text-nerva-darkgray line-clamp-2 mb-4">{materi.ringkasan}</p>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-nerva-darkgray">✅ {materi.validasi}</span>
              <button onClick={() => navigate(`/dashboard/nlabs/library/${materi.id}`)}
                className="text-nerva-royal text-xs font-semibold hover:underline">
                Baca →
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-nerva-darkgray text-lg">Tidak ada materi ditemukan</p>
        </div>
      )}

      {/* Bookmark Section */}
      {bookmarked.length > 0 && (
        <div className="pt-6">
          <h2 className="section-title">🔖 Bookmark Saya</h2>
          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5">
            {bookmarked.map((materi) => (
              <div key={materi.id} className="card-hover cursor-pointer" onClick={() => navigate(`/dashboard/nlabs/library/${materi.id}`)}>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{materi.icon}</span>
                  <div>
                    <h3 className="font-bold text-nerva-navy text-sm">{materi.judul}</h3>
                    <p className="text-[10px] text-nerva-darkgray">{materi.kategori}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Clinical Material Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-nerva-navy border border-nerva-blue/30 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl p-6"
            >
              <div className="flex justify-between items-center pb-4 border-b border-nerva-blue/20 mb-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>➕</span> Tambah Materi Klinis Baru (N-LABS)
                </h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-nerva-darkgray hover:text-white p-1 rounded-lg"
                >
                  <HiX className="text-xl" />
                </button>
              </div>

              <form onSubmit={handleAddMateri} className="space-y-4 text-xs">
                {/* Judul & Kategori */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Judul Materi *</label>
                    <input
                      type="text"
                      value={formJudul}
                      onChange={(e) => setFormJudul(e.target.value)}
                      placeholder="Contoh: Asuhan Luka Bakar"
                      className="input-field text-xs py-2"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Kategori *</label>
                    <select
                      value={formKategori}
                      onChange={(e) => setFormKategori(e.target.value)}
                      className="input-field text-xs py-2 bg-nerva-navy"
                    >
                      {kategoriMateri.filter(k => k !== 'Semua').map(kat => (
                        <option key={kat} value={kat}>{kat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Icon & Validasi */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Icon Visual *</label>
                    <select
                      value={formIcon}
                      onChange={(e) => setFormIcon(e.target.value)}
                      className="input-field text-xs py-2 bg-nerva-navy"
                    >
                      {['🫁', '❤️', '🩸', '🏥', '💉', '💔', '⚠️', '😣', '🦶', '🦠', '👶', '🩺'].map(e => (
                        <option key={e} value={e}>{e} Icon</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Validasi Ahli (Dosen/Spesialis) *</label>
                    <input
                      type="text"
                      value={formValidasi}
                      onChange={(e) => setFormValidasi(e.target.value)}
                      placeholder="Contoh: Ns. Hartini, M.Kep, Sp.KMB"
                      className="input-field text-xs py-2"
                      required
                    />
                  </div>
                </div>

                {/* Evidence Level & Sumber */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Tingkat Bukti Ilmiah (EBP) *</label>
                    <select
                      value={formEvidenceLevel}
                      onChange={(e) => setFormEvidenceLevel(e.target.value)}
                      className="input-field text-xs py-2 bg-nerva-navy"
                    >
                      <option value="Level Ia">Level Ia (Systematic Review of RCTs)</option>
                      <option value="Level Ib">Level Ib (Individual RCT)</option>
                      <option value="Level IIa">Level IIa (Systematic Review of Cohort)</option>
                      <option value="Level IIb">Level IIb (Individual Cohort)</option>
                      <option value="Level III">Level III (Case-control study)</option>
                      <option value="Level IV">Level IV (Expert Opinions)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Sumber/Referensi (Pisahkan dengan koma)</label>
                    <input
                      type="text"
                      value={formSumber}
                      onChange={(e) => setFormSumber(e.target.value)}
                      placeholder="Contoh: SDKI 2017, AHA Guideline 2023"
                      className="input-field text-xs py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">Keterangan Bukti Riset (EBP Description) *</label>
                  <input
                    type="text"
                    value={formEvidenceDesc}
                    onChange={(e) => setFormEvidenceDesc(e.target.value)}
                    placeholder="Contoh: Analisis metaanalisis 12 RCT dari Journal of Nursing tahun 2023..."
                    className="input-field text-xs py-2"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">Ringkasan Materi *</label>
                  <textarea
                    value={formRingkasan}
                    onChange={(e) => setFormRingkasan(e.target.value)}
                    rows={2}
                    placeholder="Tuliskan intisari materi klinis di sini..."
                    className="input-field text-xs py-2"
                    required
                  />
                </div>

                {/* Algoritma */}
                <div className="p-4 bg-nerva-blue/5 rounded-xl border border-nerva-blue/10 space-y-3">
                  <h3 className="font-bold text-nerva-teal border-b border-nerva-blue/15 pb-1">🔀 ALGORITMA PENANGANAN CLINICAL</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Jika Kondisi A:</label>
                      <input
                        type="text"
                        value={formKondisi1}
                        onChange={(e) => setFormKondisi1(e.target.value)}
                        placeholder="Contoh: Nyeri dada parah"
                        className="input-field text-xs py-1.5"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Tindakan A:</label>
                      <input
                        type="text"
                        value={formTindakan1}
                        onChange={(e) => setFormTindakan1(e.target.value)}
                        placeholder="Contoh: Ambil rekam EKG 12-lead segera"
                        className="input-field text-xs py-1.5"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Jika Kondisi B:</label>
                      <input
                        type="text"
                        value={formKondisi2}
                        onChange={(e) => setFormKondisi2(e.target.value)}
                        placeholder="Contoh: Saturasi SpO2 < 92%"
                        className="input-field text-xs py-1.5"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Tindakan B:</label>
                      <input
                        type="text"
                        value={formTindakan2}
                        onChange={(e) => setFormTindakan2(e.target.value)}
                        placeholder="Contoh: Berikan oksigen nasal kanul 2-4 Lpm"
                        className="input-field text-xs py-1.5"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">Poin Penting Asuhan Keperawatan (Pisahkan dengan baris baru) *</label>
                  <textarea
                    value={formPoinPenting}
                    onChange={(e) => setFormPoinPenting(e.target.value)}
                    rows={3}
                    placeholder="Poin 1&#10;Poin 2&#10;Poin 3..."
                    className="input-field text-xs py-2"
                    required
                  />
                </div>

                <div className="flex gap-3 justify-end pt-3 border-t border-nerva-blue/20">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="btn-secondary py-2.5 px-4"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="btn-primary py-2.5 px-6"
                  >
                    Simpan Materi
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NLabs;
