import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';
import { useProgressStore } from '../../../store/progressStore';
import { useGamificationStore } from '../../../store/gamificationStore';
import { performaMahasiswa } from '../../../data/mockPerforma';
import { getGreeting } from '../../../utils/helpers';
import StatCard from '../../../components/shared/StatCard';
import FeatureCard from '../../../components/shared/FeatureCard';
import ProgressBar from '../../../components/shared/ProgressBar';
import { motion } from 'framer-motion';
import { HiAcademicCap, HiShieldCheck, HiLightBulb, HiArrowRight } from 'react-icons/hi';

const fiturList = [
  { key: 'nlabs', icon: '📚', nama: 'N-Labs', desc: 'Perpustakaan Klinis Cerdas', path: '/dashboard/nlabs' },
  { key: 'npath', icon: '🗺️', nama: 'N-Path', desc: 'Panduan Tindakan Step-by-Step', path: '/dashboard/npath' },
  { key: 'nsmart', icon: '⚡', nama: 'N-Smart', desc: 'Simulasi Keterampilan Virtual', path: '/dashboard/nsmart' },
  { key: 'nsync', icon: '🔗', nama: 'N-Sync', desc: 'Hybrid Simulation System', path: '/dashboard/nsync' },
  { key: 'ncase', icon: '🏥', nama: 'N-Case', desc: 'Simulasi Kasus Klinis', path: '/dashboard/ncase' },
  { key: 'nrush', icon: '🔥', nama: 'N-Rush', desc: 'Emergency Game Simulation', path: '/dashboard/nrush' },
  { key: 'nsense', icon: '🧠', nama: 'N-Sense', desc: 'Intelligent Feedback', path: '/dashboard/nsense' },
  { key: 'ntrack', icon: '📊', nama: 'N-Track', desc: 'Performance Analytics', path: '/dashboard/ntrack' },
];

const HomeMahasiswa = () => {
  const { user } = useAuthStore();
  const { fiturUnlocked, progressFitur } = useProgressStore();
  const { getLeaderboard, getAllBadges, xp, getLevel } = useGamificationStore();
  const navigate = useNavigate();
  const { radar, riwayatSesi } = performaMahasiswa;
  const level = getLevel();
  const leaderboard = getLeaderboard();
  const allBadges = getAllBadges();

  const totalProgress = Object.values(progressFitur).reduce((a, b) => a + b, 0) / Object.values(progressFitur).length;

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-nerva-royal to-nerva-teal rounded-nerva p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          {getGreeting()}, {user?.nama?.split(' ')[0]}! 👋
        </h1>
        <p className="text-white/80 text-lg">Semangat belajar hari ini — setiap simulasi membawamu lebih dekat ke IGD nyata</p>
      </motion.div>

      {/* Progress Hari Ini */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="card">
        <h2 className="section-title">Progress Keseluruhan</h2>
        <p className="section-subtitle">Pantau kemajuan belajar kamu di seluruh fitur NERVA</p>
        <ProgressBar progress={totalProgress} label="Total Progress" size="lg" />
        <p className="text-sm text-nerva-darkgray mt-2">
          {Object.values(progressFitur).filter(v => v >= 100).length} dari {Object.values(progressFitur).length} fitur selesai
        </p>
      </motion.div>

      {/* Lanjutkan Belajar */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h2 className="section-title">Lanjutkan Belajar</h2>
        <p className="section-subtitle">Fitur yang sedang kamu kerjakan</p>
        <div className="grid md:grid-cols-3 gap-4">
          {fiturList
            .filter(f => progressFitur[f.key] > 0 && progressFitur[f.key] < 100 && fiturUnlocked[f.key])
            .slice(0, 3)
            .map((fitur) => (
              <div key={fitur.key} className="card-hover" onClick={() => navigate(fitur.path)}>
                <div className="text-3xl mb-3">{fitur.icon}</div>
                <h3 className="font-bold text-nerva-navy">{fitur.nama}</h3>
                <p className="text-sm text-nerva-darkgray mb-3">{fitur.desc}</p>
                <ProgressBar progress={progressFitur[fitur.key]} size="sm" />
                <button className="mt-3 text-nerva-royal text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  Lanjutkan <HiArrowRight />
                </button>
              </div>
            ))}
        </div>
      </motion.div>

      {/* Alur Belajar */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h2 className="section-title">Alur Belajar</h2>
        <p className="section-subtitle">Ikuti alur pembelajaran terstruktur untuk hasil optimal</p>
        <div className="space-y-3">
          {fiturList.map((fitur, i) => {
            const unlocked = fiturUnlocked[fitur.key];
            const progress = progressFitur[fitur.key] || 0;
            const status = progress >= 100 ? '✅' : unlocked ? '🔄' : '🔒';
            return (
              <div key={fitur.key}
                className={`flex items-center gap-4 p-4 rounded-nerva-sm border transition-all cursor-pointer
                           ${!unlocked ? 'bg-gray-50 border-gray-200 opacity-60' : 'bg-white border-nerva-light hover:shadow-nerva'}`}
                onClick={() => unlocked && navigate(fitur.path)}>
                <span className="text-xl">{status}</span>
                <span className="text-2xl">{fitur.icon}</span>
                <div className="flex-1">
                  <p className="font-semibold text-nerva-navy">{fitur.nama}</p>
                  <p className="text-xs text-nerva-darkgray">{fitur.desc}</p>
                </div>
                <div className="w-32 hidden sm:block">
                  <ProgressBar progress={progress} size="sm" showPercentage={false} />
                </div>
                <span className="text-sm font-semibold text-nerva-royal">{progress}%</span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Performa Terakhir */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <h2 className="section-title">Performa Terakhir</h2>
        <p className="section-subtitle">Ringkasan kompetensi kamu</p>
        <div className="grid md:grid-cols-3 gap-4">
          <StatCard label="Akurasi Klinis" nilai={`${radar.akurasi}%`} icon={HiAcademicCap} trend="naik" color="nerva-royal" />
          <StatCard label="Patient Safety" nilai={`${radar.patientSafety}%`} icon={HiShieldCheck} trend="stabil" color="nerva-green" />
          <StatCard label="Clinical Reasoning" nilai={`${radar.clinicalReasoning}%`} icon={HiLightBulb} trend="naik" color="nerva-teal" />
        </div>
      </motion.div>

      {/* Riwayat Sesi */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <h2 className="section-title">Aktivitas Terkini</h2>
        <div className="card overflow-hidden">
          <div className="divide-y divide-nerva-light">
            {riwayatSesi.map((sesi) => (
              <div key={sesi.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-nerva-light flex items-center justify-center text-sm font-bold text-nerva-royal">
                    {sesi.fitur.replace('N-', '')}
                  </div>
                  <div>
                    <p className="font-medium text-nerva-navy">{sesi.judul}</p>
                    <p className="text-xs text-nerva-darkgray">{sesi.fitur} • {sesi.waktu}</p>
                  </div>
                </div>
                {sesi.skor !== null ? (
                  <span className={`font-bold text-sm ${sesi.skor >= 85 ? 'text-nerva-green' : sesi.skor >= 70 ? 'text-nerva-royal' : 'text-nerva-yellow'}`}>
                    {sesi.skor}%
                  </span>
                ) : (
                  <span className="text-xs text-nerva-darkgray bg-nerva-light px-2 py-1 rounded-full">{sesi.status}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Gamification: Leaderboard & Badges */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Leaderboard */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
          className="card">
          <h2 className="text-lg font-bold text-nerva-navy mb-4 flex items-center gap-2">🏆 Leaderboard</h2>
          <div className="space-y-2">
            {leaderboard.slice(0, 5).map((item) => (
              <div key={item.rank}
                className={`flex items-center gap-3 p-3 rounded-nerva-sm transition-all
                           ${item.isUser ? 'bg-nerva-royal/10 border border-nerva-royal/30' : 'hover:bg-nerva-gray'}`}>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                                ${item.rank === 1 ? 'bg-yellow-400 text-white' : item.rank === 2 ? 'bg-gray-300 text-white' : item.rank === 3 ? 'bg-amber-600 text-white' : 'bg-nerva-light text-nerva-darkgray'}`}>
                  {item.rank}
                </span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold truncate ${item.isUser ? 'text-nerva-royal' : 'text-nerva-navy'}`}>
                    {item.nama} {item.isUser && '(Kamu)'}
                  </p>
                </div>
                <span className="text-sm font-mono text-nerva-teal">{item.xp} XP</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="card">
          <h2 className="text-lg font-bold text-nerva-navy mb-4 flex items-center gap-2">🎖️ Badge Collection</h2>
          <div className="grid grid-cols-3 gap-3">
            {allBadges.map((badge) => (
              <div key={badge.id}
                className={`flex flex-col items-center p-3 rounded-nerva-sm text-center transition-all
                           ${badge.earned ? 'bg-nerva-light' : 'bg-gray-50 opacity-50'}`}>
                <span className="text-3xl mb-1">{badge.icon}</span>
                <p className="text-xs font-semibold text-nerva-navy leading-tight">{badge.nama}</p>
                {badge.earned ? (
                  <span className="text-[10px] text-nerva-green mt-1">✓ Diperoleh</span>
                ) : (
                  <span className="text-[10px] text-nerva-darkgray mt-1">🔒 Terkunci</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HomeMahasiswa;
