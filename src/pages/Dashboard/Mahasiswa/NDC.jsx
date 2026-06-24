import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiBookOpen, HiLightBulb, HiChevronDown, HiChevronUp, HiCheck } from 'react-icons/hi';
import modules from '../../../data/mockDigitalLiteracy';

const NDC = () => {
  const navigate = useNavigate();
  const [completedModules, setCompletedModules] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nerva-dc-completed') || '[]');
    } catch { return []; }
  });
  const [expandedId, setExpandedId] = useState(null);

  const completedCount = completedModules.length;
  const progress = Math.round((completedCount / modules.length) * 100);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="section-title flex items-center gap-2">
          <HiLightBulb className="text-amber-400" /> N-DC
        </h1>
        <p className="section-subtitle">
          Digital Competency & Literacy — Tingkatkan literasi digital Anda sebagai perawat modern di era transformasi digital kesehatan.
        </p>
      </div>

      {/* Progress */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-white">Progress Literasi Digital</h3>
          <span className="text-xs text-nerva-teal font-bold">{completedCount}/{modules.length} modul</span>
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
            {completedCount === modules.length ? '🎉 Semua modul selesai!' : '📖 Lanjutkan belajar...'}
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
              transition={{ delay: idx * 0.08 }}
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
                    <div>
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
                        <div key={section.id} className="flex items-center gap-2 text-xs text-gray-300">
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
    </motion.div>
  );
};

export default NDC;
