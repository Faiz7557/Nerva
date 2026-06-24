import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiFire, HiLockClosed, HiStar, HiChevronDown, HiChevronUp } from 'react-icons/hi';
import { useGameStore } from '../../../store/gameStore';
import levels from '../../../data/mockNRushLevels';

const NRush = () => {
  const navigate = useNavigate();
  const { bestScores, isLevelUnlocked } = useGameStore();
  const [showTips, setShowTips] = useState(false);

  const handleStartLevel = (levelId) => {
    if (!isLevelUnlocked(levelId)) return;
    navigate('/dashboard/nrush/game', { state: { level: levelId } });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="section-title flex items-center gap-2">
          <HiFire className="text-red-400" /> N-Rush
        </h1>
        <p className="section-subtitle">
          Simulasi Kegawatdaruratan IGD Imersif — Latih triase, pengambilan keputusan klinis, dan manajemen pasien kritis dalam tekanan waktu.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Level Terbuka', value: levels.filter(l => isLevelUnlocked(l.id)).length, icon: '🔓', color: 'from-green-500/20 to-emerald-500/20' },
          { label: 'Level Selesai', value: Object.keys(bestScores).length, icon: '✅', color: 'from-blue-500/20 to-cyan-500/20' },
          { label: 'Skor Tertinggi', value: Math.max(0, ...Object.values(bestScores)), icon: '🏆', color: 'from-yellow-500/20 to-amber-500/20' },
          { label: 'Total Pasien', value: levels.reduce((s, l) => s + l.patients.length, 0), icon: '🏥', color: 'from-purple-500/20 to-pink-500/20' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-gradient-to-br ${stat.color} rounded-xl border border-nerva-blue/20 p-4`}
          >
            <span className="text-xl">{stat.icon}</span>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
            <p className="text-xs text-nerva-darkgray">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Level Grid */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-white">Pilih Level</h2>
        <div className="grid gap-3">
          {levels.map((level, idx) => {
            const unlocked = isLevelUnlocked(level.id);
            const best = bestScores[level.id] || 0;
            const completed = best > 0;

            return (
              <motion.button
                key={level.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08 }}
                onClick={() => handleStartLevel(level.id)}
                disabled={!unlocked}
                className={`w-full text-left rounded-xl border-2 overflow-hidden transition-all group ${
                  unlocked
                    ? completed
                      ? 'border-green-500/30 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/10'
                      : 'border-nerva-blue/30 hover:border-nerva-teal/50 hover:shadow-lg hover:shadow-nerva-teal/10'
                    : 'border-nerva-blue/10 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-stretch">
                  {/* Level Number */}
                  <div className={`w-20 flex-shrink-0 flex flex-col items-center justify-center ${
                    completed ? 'bg-green-500/10' : unlocked ? 'bg-nerva-blue/10' : 'bg-gray-800/50'
                  }`}>
                    <span className="text-2xl">{level.icon}</span>
                    <span className="text-xs font-bold text-white mt-1">Level {level.id}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-white group-hover:text-nerva-teal transition-colors">
                          {level.nama}
                        </h3>
                        <p className="text-xs text-nerva-darkgray mt-0.5 line-clamp-2">{level.deskripsi}</p>
                      </div>
                      {!unlocked && <HiLockClosed className="text-nerva-darkgray/50 text-lg flex-shrink-0 ml-2" />}
                      {completed && <HiStar className="text-yellow-400 text-lg flex-shrink-0 ml-2" />}
                    </div>

                    {/* Tags */}
                    <div className="flex items-center gap-3 mt-3 flex-wrap">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${level.difficultyColor} bg-white/5`}>
                        {level.difficulty}
                      </span>
                      <span className="text-[10px] text-nerva-darkgray">
                        👥 {level.patients.length} pasien
                      </span>
                      <span className="text-[10px] text-nerva-darkgray">
                        ⏱️ {Math.floor(level.timer / 60)} menit
                      </span>
                      {best > 0 && (
                        <span className={`text-[10px] font-bold ${best >= 80 ? 'text-green-400' : best >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                          🏆 Best: {best}/100
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* How to Play */}
      <div className="card">
        <button
          onClick={() => setShowTips(!showTips)}
          className="flex items-center justify-between w-full text-left"
        >
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            💡 Cara Bermain N-Rush
          </h3>
          {showTips ? <HiChevronUp className="text-nerva-darkgray" /> : <HiChevronDown className="text-nerva-darkgray" />}
        </button>

        {showTips && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-3 space-y-2"
          >
            {[
              { icon: '1️⃣', text: 'Pilih pasien yang paling membutuhkan penanganan segera (triase: MERAH > KUNING > HIJAU)' },
              { icon: '2️⃣', text: 'Lakukan tindakan keperawatan yang tepat sesuai kondisi — ingat prinsip ABC (Airway-Breathing-Circulation)' },
              { icon: '3️⃣', text: 'Kelola resources dengan bijak — O₂, IV set, dan obat terbatas' },
              { icon: '4️⃣', text: 'Gunakan SBAR untuk komunikasi terstruktur dengan dokter' },
              { icon: '5️⃣', text: 'Perhatikan timer pasien — pasien kritis bisa memburuk jika tidak ditangani' },
              { icon: '⭐', text: 'Dapatkan skor tinggi untuk membuka level berikutnya!' },
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-2 py-1">
                <span className="text-sm flex-shrink-0">{tip.icon}</span>
                <p className="text-xs text-nerva-darkgray">{tip.text}</p>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default NRush;
