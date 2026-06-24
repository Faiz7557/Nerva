import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiBookOpen, HiLightBulb, HiChevronDown, HiChevronUp, HiCheck, HiX } from 'react-icons/hi';
import { useNdcStore } from '../../../store/ndcStore';
import toast from 'react-hot-toast';

const NDC = () => {
  const navigate = useNavigate();
  const { modules, addModule } = useNdcStore();
  const [completedModules, setCompletedModules] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nerva-dc-completed') || '[]');
    } catch { return []; }
  });
  const [expandedId, setExpandedId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('📚');
  const [color, setColor] = useState('from-blue-500 to-cyan-500');
  const [estimatedTime, setEstimatedTime] = useState('10');
  const [sectionTitle, setSectionTitle] = useState('');
  const [sectionContent, setSectionContent] = useState('');
  const [quizScenario, setQuizScenario] = useState('');
  const [quizQuestion, setQuizQuestion] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('a');
  const [quizExplanation, setQuizExplanation] = useState('');

  const completedCount = completedModules.length;
  const progress = modules.length > 0 ? Math.round((completedCount / modules.length) * 100) : 0;

  const handleAddModule = (e) => {
    e.preventDefault();
    if (!title || !description || !sectionTitle || !sectionContent || !quizQuestion || !optA || !optB || !optC || !optD || !quizExplanation) {
      toast.error('Harap isi semua kolom yang diwajibkan!');
      return;
    }

    const newModule = {
      title,
      icon,
      color,
      description,
      estimatedTime: parseInt(estimatedTime) || 10,
      sections: [
        {
          id: 's1',
          title: sectionTitle,
          content: sectionContent,
          keyPoints: ['Poin utama materi ditambahkan oleh dosen'],
          tips: ['Terapkan materi ini dalam asuhan klinis sehari-hari']
        }
      ],
      quiz: [
        {
          id: 'q1',
          scenario: quizScenario || '',
          question: quizQuestion,
          options: [
            { id: 'a', text: optA },
            { id: 'b', text: optB },
            { id: 'c', text: optC },
            { id: 'd', text: optD }
          ],
          correctAnswer,
          explanation: quizExplanation,
          category: 'general'
        }
      ]
    };

    addModule(newModule);
    toast.success('🎉 Modul digital baru berhasil ditambahkan!');
    setShowAddModal(false);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setIcon('📚');
    setColor('from-blue-500 to-cyan-500');
    setEstimatedTime('10');
    setSectionTitle('');
    setSectionContent('');
    setQuizScenario('');
    setQuizQuestion('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setCorrectAnswer('a');
    setQuizExplanation('');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center max-sm:flex-col max-sm:items-start max-sm:gap-4">
        <div>
          <h1 className="section-title flex items-center gap-2">
            <HiLightBulb className="text-amber-400" /> N-DC (Nursing Digital Center)
          </h1>
          <p className="section-subtitle">
            Digital Competency & Literacy — Tingkatkan literasi digital Anda sebagai perawat modern di era transformasi digital kesehatan.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2 whitespace-nowrap"
        >
          <span>➕</span> Tambah Modul Baru
        </button>
      </div>

      {/* Progress */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-white">Progress Literasi Digital</h3>
          <span className="text-xs text-nerva-teal font-bold">{completedCount}/{modules.length} modul selesai</span>
        </div>
        <div className="w-full bg-nerva-blue/20 rounded-full h-3">
          <motion.div
            className="h-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8 }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] text-nerva-darkgray">
            {completedCount === modules.length && modules.length > 0 ? '🎉 Semua modul selesai!' : '📖 Lanjutkan belajar...'}
          </span>
          <span className="text-[10px] text-nerva-darkgray">
            ~{modules.reduce((s, m) => s + m.estimatedTime, 0)} menit total
          </span>
        </div>
      </div>

      {/* Module Cards */}
      <div className="space-y-3">
        {modules.map((mod, idx) => {
          const isCompleted = completedModules.includes(mod.id);
          const isExpanded = expandedId === mod.id;

          return (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`rounded-xl border-2 overflow-hidden transition-all ${
                isCompleted ? 'border-green-500/30' : 'border-nerva-blue/20 hover:border-nerva-blue/40'
              }`}
            >
              {/* Gradient top band */}
              <div className={`h-1.5 bg-gradient-to-r ${mod.color}`} />

              <div className="bg-nerva-navy/80 p-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{mod.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white">{mod.title}</h3>
                        {isCompleted && <HiCheck className="text-green-400 text-sm" />}
                      </div>
                      <p className="text-xs text-nerva-darkgray mt-0.5 line-clamp-2">{mod.description}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[10px] text-nerva-darkgray">⏱️ {mod.estimatedTime} menit</span>
                        <span className="text-[10px] text-nerva-darkgray">📄 {mod.sections.length} materi</span>
                        <span className="text-[10px] text-nerva-darkgray">❓ {mod.quiz.length} soal</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setExpandedId(isExpanded ? null : mod.id)}
                    className="text-nerva-darkgray hover:text-white p-1"
                  >
                    {isExpanded ? <HiChevronUp /> : <HiChevronDown />}
                  </button>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 pt-4 border-t border-nerva-blue/20"
                  >
                    <h4 className="text-xs font-bold text-nerva-darkgray uppercase tracking-wider mb-2">
                      Daftar Materi:
                    </h4>
                    <div className="space-y-1.5 mb-4">
                      {mod.sections.map((section, sIdx) => (
                        <div key={section.id || sIdx} className="flex items-center gap-2 text-xs text-gray-300">
                          <span className="text-nerva-darkgray">{sIdx + 1}.</span>
                          <span>{section.title}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => navigate(`/dashboard/ndc/${mod.id}`)}
                      className="w-full btn-primary py-2.5 text-sm"
                    >
                      {isCompleted ? '🔄 Ulangi Modul' : '📖 Mulai Belajar'}
                    </button>
                  </motion.div>
                )}

                {/* Quick start (when not expanded) */}
                {!isExpanded && (
                  <button
                    onClick={() => navigate(`/dashboard/ndc/${mod.id}`)}
                    className="mt-3 w-full py-2 rounded-lg border border-nerva-blue/20 text-xs text-nerva-darkgray hover:text-white hover:border-nerva-teal/40 transition-all"
                  >
                    {isCompleted ? '🔄 Ulangi' : '→ Mulai Belajar'}
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Learning Outcomes */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <HiBookOpen className="text-nerva-teal" /> Learning Outcomes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {[
            { icon: '🔍', text: 'Mampu memvalidasi informasi kesehatan dan mengidentifikasi hoax medis' },
            { icon: '🤖', text: 'Memahami peran, limitasi, dan etika AI dalam keperawatan' },
            { icon: '🔐', text: 'Menguasai prinsip keamanan data pasien dan kepatuhan regulasi' },
            { icon: '📱', text: 'Mengenal tools digital kesehatan modern (telehealth, wearable, EHR)' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-nerva-blue/5">
              <span className="text-sm flex-shrink-0">{item.icon}</span>
              <p className="text-xs text-gray-300">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Add Module Modal */}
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
                  <span>➕</span> Tambah Modul Baru N-DC
                </h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-nerva-darkgray hover:text-white p-1 rounded-lg"
                >
                  <HiX className="text-xl" />
                </button>
              </div>

              <form onSubmit={handleAddModule} className="space-y-4 text-xs">
                {/* Info Umum */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Judul Modul *</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Contoh: Telehealth Nursing"
                      className="input-field text-xs py-2"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Kategori Icon (Emoji) *</label>
                    <select
                      value={icon}
                      onChange={(e) => setIcon(e.target.value)}
                      className="input-field text-xs py-2 bg-nerva-navy"
                    >
                      {['📚', '💻', '🔐', '📱', '📊', '🤖', '🏥', '🌟', '🩺', '❤️'].map(e => (
                        <option key={e} value={e}>{e} Icon</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Warna Aksen *</label>
                    <select
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="input-field text-xs py-2 bg-nerva-navy"
                    >
                      <option value="from-blue-500 to-cyan-500">Blue-Cyan</option>
                      <option value="from-purple-500 to-indigo-500">Purple-Indigo</option>
                      <option value="from-green-500 to-emerald-500">Green-Emerald</option>
                      <option value="from-amber-500 to-orange-500">Amber-Orange</option>
                      <option value="from-rose-500 to-red-500">Rose-Red</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Estimasi Waktu (menit) *</label>
                    <input
                      type="number"
                      value={estimatedTime}
                      onChange={(e) => setEstimatedTime(e.target.value)}
                      className="input-field text-xs py-2"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">Ringkasan Modul *</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    placeholder="Tuliskan deskripsi singkat modul digital ini..."
                    className="input-field text-xs py-2"
                    required
                  />
                </div>

                {/* Materi 1 */}
                <div className="p-4 bg-nerva-blue/5 rounded-xl border border-nerva-blue/10 space-y-3">
                  <h3 className="font-bold text-nerva-teal border-b border-nerva-blue/15 pb-1">📖 MATERI UTAMA</h3>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Judul Sub-Materi *</label>
                    <input
                      type="text"
                      value={sectionTitle}
                      onChange={(e) => setSectionTitle(e.target.value)}
                      placeholder="Contoh: Pengenalan Telehealth"
                      className="input-field text-xs py-2"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Isi Materi Lengkap *</label>
                    <textarea
                      value={sectionContent}
                      onChange={(e) => setSectionContent(e.target.value)}
                      rows={4}
                      placeholder="Tuliskan narasi materi secara mendalam. Pisahkan paragraf dengan enter ganda..."
                      className="input-field text-xs py-2"
                      required
                    />
                  </div>
                </div>

                {/* Kuis 1 */}
                <div className="p-4 bg-nerva-blue/5 rounded-xl border border-nerva-blue/10 space-y-3">
                  <h3 className="font-bold text-amber-400 border-b border-nerva-blue/15 pb-1">❓ SOAL EVALUASI (KUIS)</h3>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Skenario Kasus (Opsional)</label>
                    <input
                      type="text"
                      value={quizScenario}
                      onChange={(e) => setQuizScenario(e.target.value)}
                      placeholder="Contoh: Seorang perawat sedang melakukan konseling video..."
                      className="input-field text-xs py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Pertanyaan Kuis *</label>
                    <input
                      type="text"
                      value={quizQuestion}
                      onChange={(e) => setQuizQuestion(e.target.value)}
                      placeholder="Contoh: Apakah tindakan utama yang harus dipersiapkan?"
                      className="input-field text-xs py-2"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Pilihan A *</label>
                      <input
                        type="text"
                        value={optA}
                        onChange={(e) => setOptA(e.target.value)}
                        placeholder="Pilihan A"
                        className="input-field text-xs py-1.5"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Pilihan B *</label>
                      <input
                        type="text"
                        value={optB}
                        onChange={(e) => setOptB(e.target.value)}
                        placeholder="Pilihan B"
                        className="input-field text-xs py-1.5"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Pilihan C *</label>
                      <input
                        type="text"
                        value={optC}
                        onChange={(e) => setOptC(e.target.value)}
                        placeholder="Pilihan C"
                        className="input-field text-xs py-1.5"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Pilihan D *</label>
                      <input
                        type="text"
                        value={optD}
                        onChange={(e) => setOptD(e.target.value)}
                        placeholder="Pilihan D"
                        className="input-field text-xs py-1.5"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Kunci Jawaban Benar *</label>
                      <select
                        value={correctAnswer}
                        onChange={(e) => setCorrectAnswer(e.target.value)}
                        className="input-field text-xs py-2 bg-nerva-navy"
                      >
                        <option value="a">A</option>
                        <option value="b">B</option>
                        <option value="c">C</option>
                        <option value="d">D</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Penjelasan/Pembahasan *</label>
                      <input
                        type="text"
                        value={quizExplanation}
                        onChange={(e) => setQuizExplanation(e.target.value)}
                        placeholder="Mengapa jawaban tersebut benar..."
                        className="input-field text-xs py-2"
                        required
                      />
                    </div>
                  </div>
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
                    Simpan Modul
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default NDC;
