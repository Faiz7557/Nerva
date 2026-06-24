import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiUserGroup, HiX } from 'react-icons/hi';
import scenarios from '../../../data/mockSyncScenarios';

const NSync = () => {
  const navigate = useNavigate();
  const [selectedScenario, setSelectedScenario] = useState(null);

  const completedScenarios = (() => {
    try { return JSON.parse(localStorage.getItem('nerva-sync-completed') || '{}'); } catch { return {}; }
  })();

  const handleSelectRole = (scenarioId, roleId) => {
    navigate(`/dashboard/nsync/simulasi/${scenarioId}?role=${roleId}`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="section-title flex items-center gap-2">
          <HiUserGroup className="text-nerva-teal" /> N-Sync
        </h1>
        <p className="section-subtitle">Simulasi Kolaboratif Virtual — Latih kemampuan teamwork dan komunikasi klinis dalam tim kesehatan.</p>
      </div>

      {/* Explanation Banner */}
      <div className="card p-5 bg-gradient-to-br from-nerva-blue/20 to-nerva-teal/10 border border-nerva-teal/20">
        <div className="flex items-start gap-4">
          <span className="text-3xl">🤝</span>
          <div>
            <h3 className="text-sm font-bold text-white">Bagaimana N-Sync Bekerja?</h3>
            <p className="text-xs text-nerva-darkgray mt-1">
              Pilih skenario klinis dan peran Anda dalam tim. AI akan mensimulasikan anggota tim lainnya dengan respons realistis.
              Setiap langkah menguji pengambilan keputusan, komunikasi SBAR, dan koordinasi tim.
            </p>
            <div className="flex gap-4 mt-3">
              {['👥 Teamwork', '📋 SBAR', '⚡ Crisis Management', '🎯 Role Clarity'].map((item, i) => (
                <span key={i} className="text-[10px] text-nerva-teal">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Cards */}
      <div className="grid gap-4">
        {scenarios.map((scenario, idx) => {
          const completed = completedScenarios[scenario.id];
          return (
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-xl border-2 overflow-hidden transition-all hover:shadow-lg ${
                completed ? 'border-green-500/30 hover:shadow-green-500/10' : 'border-nerva-blue/20 hover:border-nerva-teal/40 hover:shadow-nerva-teal/10'
              }`}
            >
              <div className="p-5 bg-nerva-navy/80">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-bold text-white">{scenario.title}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 ${scenario.difficultyColor}`}>
                        {scenario.difficulty}
                      </span>
                      {completed && <span className="text-[10px] text-green-400 font-bold">✅ Skor: {completed}</span>}
                    </div>
                    <p className="text-xs text-nerva-darkgray">{scenario.description}</p>
                    <p className="text-[10px] text-nerva-darkgray mt-1">📍 {scenario.setting}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-3 flex-wrap">
                  <span className="text-[10px] text-nerva-darkgray">👥 {scenario.roles.length} peran</span>
                  <span className="text-[10px] text-nerva-darkgray">📋 {scenario.steps.length} langkah</span>
                  <span className="text-[10px] text-nerva-darkgray">⏱️ ~{scenario.estimatedTime} menit</span>
                </div>

                {/* Roles preview */}
                <div className="flex gap-2 mt-3">
                  {scenario.roles.map(role => (
                    <span key={role.id} className="text-lg" title={role.nama}>{role.icon}</span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedScenario(scenario)}
                  className="w-full btn-primary py-2.5 mt-4 text-sm"
                >
                  {completed ? '🔄 Ulangi Skenario' : '▶️ Mulai Skenario'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Role Selection Modal */}
      <AnimatePresence>
        {selectedScenario && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedScenario(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="bg-nerva-navy border border-nerva-blue/30 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-nerva-blue/20">
                <div>
                  <h3 className="text-sm font-bold text-white">Pilih Peran Anda</h3>
                  <p className="text-[10px] text-nerva-darkgray">{selectedScenario.title}</p>
                </div>
                <button onClick={() => setSelectedScenario(null)} className="text-nerva-darkgray hover:text-white p-1">
                  <HiX className="text-lg" />
                </button>
              </div>

              <div className="p-5 space-y-3">
                {/* Patient preview */}
                <div className="bg-nerva-blue/10 rounded-xl p-3 border border-nerva-blue/20">
                  <p className="text-xs text-white font-medium">🏥 Pasien: {selectedScenario.patient.nama}, {selectedScenario.patient.usia} tahun</p>
                  <p className="text-[10px] text-nerva-darkgray mt-0.5">{selectedScenario.patient.kondisi}</p>
                </div>

                {/* Role cards */}
                {selectedScenario.roles.map(role => (
                  <motion.button
                    key={role.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectRole(selectedScenario.id, role.id)}
                    className="w-full text-left rounded-xl border-2 border-nerva-blue/20 hover:border-nerva-teal/40 p-4 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center text-lg`}>
                        {role.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white group-hover:text-nerva-teal transition-colors">
                          {role.nama}
                        </h4>
                        <p className="text-[10px] text-nerva-darkgray line-clamp-2">{role.deskripsi}</p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Learning Objectives */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-white mb-3">🎯 Capaian Pembelajaran</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { icon: '🤝', text: 'Kolaborasi interprofesional dalam tim kesehatan' },
            { icon: '📋', text: 'Komunikasi SBAR terstruktur dalam situasi darurat' },
            { icon: '🎭', text: 'Pemahaman peran dan tanggung jawab dalam tim' },
            { icon: '⚡', text: 'Manajemen krisis dan pengambilan keputusan cepat' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-nerva-blue/5">
              <span className="text-sm">{item.icon}</span>
              <p className="text-xs text-gray-300">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default NSync;
