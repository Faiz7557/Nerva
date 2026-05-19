import { useState } from 'react';
import { useAuthStore } from '../../../store/authStore';
import { useProgressStore } from '../../../store/progressStore';
import { useGamificationStore } from '../../../store/gamificationStore';
import { motion } from 'framer-motion';
import { HiUser, HiMail, HiIdentification, HiAcademicCap, HiPencil, HiCheck } from 'react-icons/hi';
import ProgressBar from '../../../components/shared/ProgressBar';
import toast from 'react-hot-toast';

const ProfilPage = () => {
  const { user } = useAuthStore();
  const { progressFitur, bookmarks } = useProgressStore();
  const { xp, getLevel, getLevelProgress, getAllBadges, xpHistory } = useGamificationStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    nama: user?.nama || '',
    email: user?.email || '',
    institusi: user?.institusi || '',
  });

  const isDosen = user?.role === 'dosen';
  const level = getLevel();
  const levelProgress = getLevelProgress();
  const allBadges = getAllBadges();

  const totalProgress = Object.values(progressFitur).reduce((a, b) => a + b, 0) / Object.values(progressFitur).length;

  const handleSave = () => {
    setIsEditing(false);
    toast.success('✅ Profil berhasil diperbarui');
  };

  const stats = isDosen
    ? [
        { label: 'Mahasiswa Aktif', value: '24', icon: '👨‍🎓' },
        { label: 'Kelas Diampu', value: '3', icon: '📚' },
        { label: 'Rata-rata Akurasi Kelas', value: '78%', icon: '📊' },
      ]
    : [
        { label: 'Total XP', value: `${xp}`, icon: '⚡' },
        { label: 'Level', value: level.nama, icon: level.icon },
        { label: 'Badge', value: `${allBadges.filter(b => b.earned).length}/${allBadges.length}`, icon: '🎖️' },
        { label: 'Progress', value: `${Math.round(totalProgress)}%`, icon: '📈' },
        { label: 'Bookmark', value: `${bookmarks.length}`, icon: '🔖' },
        { label: 'Fitur Selesai', value: `${Object.values(progressFitur).filter(v => v >= 100).length}/${Object.keys(progressFitur).length}`, icon: '✅' },
      ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="section-title">👤 Profil Saya</h1>
        <p className="section-subtitle">Kelola informasi akun dan pantau statistik</p>
      </div>

      {/* Profile Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="card">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-nerva-royal to-nerva-teal 
                            flex items-center justify-center text-white text-4xl font-bold shadow-nerva">
              {user?.nama?.charAt(0) || 'U'}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-nerva-navy">{user?.nama}</h2>
                <span className="text-xs font-semibold text-nerva-royal bg-nerva-light px-3 py-1 rounded-full capitalize">
                  {user?.role || 'mahasiswa'}
                </span>
              </div>
              <button
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className={`flex items-center gap-2 px-4 py-2 rounded-nerva-sm text-sm font-semibold transition-all
                           ${isEditing
                            ? 'bg-nerva-green text-white hover:bg-nerva-green/90'
                            : 'bg-nerva-light text-nerva-royal hover:bg-nerva-royal hover:text-white'}`}>
                {isEditing ? <><HiCheck /> Simpan</> : <><HiPencil /> Edit Profil</>}
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-nerva-darkgray mb-1 flex items-center gap-1">
                  <HiUser className="text-nerva-royal" /> Nama Lengkap
                </label>
                {isEditing ? (
                  <input value={editForm.nama} onChange={(e) => setEditForm({ ...editForm, nama: e.target.value })}
                    className="input-field" />
                ) : (
                  <p className="text-nerva-navy font-medium">{user?.nama}</p>
                )}
              </div>

              <div>
                <label className="block text-xs text-nerva-darkgray mb-1 flex items-center gap-1">
                  <HiIdentification className="text-nerva-royal" /> {isDosen ? 'NIP' : 'NIM'}
                </label>
                <p className="text-nerva-navy font-medium">{isDosen ? user?.nip : user?.nim}</p>
              </div>

              <div>
                <label className="block text-xs text-nerva-darkgray mb-1 flex items-center gap-1">
                  <HiMail className="text-nerva-royal" /> Email
                </label>
                {isEditing ? (
                  <input value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="input-field" />
                ) : (
                  <p className="text-nerva-navy font-medium">{user?.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs text-nerva-darkgray mb-1 flex items-center gap-1">
                  <HiAcademicCap className="text-nerva-royal" /> Institusi
                </label>
                {isEditing ? (
                  <input value={editForm.institusi} onChange={(e) => setEditForm({ ...editForm, institusi: e.target.value })}
                    className="input-field" />
                ) : (
                  <p className="text-nerva-navy font-medium">{user?.institusi}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <h2 className="section-title">📊 Statistik</h2>
        <div className={`grid ${isDosen ? 'grid-cols-3' : 'grid-cols-3 sm:grid-cols-6'} gap-4`}>
          {stats.map((stat, i) => (
            <div key={i} className="card text-center">
              <span className="text-2xl block mb-1">{stat.icon}</span>
              <p className="text-xl font-bold text-nerva-navy">{stat.value}</p>
              <p className="text-[10px] text-nerva-darkgray mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* XP Level Card + Badge Gallery (Mahasiswa only) */}
      {!isDosen && (
        <>
          {/* XP Level Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="card bg-gradient-to-r from-nerva-navy to-nerva-blue text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{level.icon}</span>
                <div>
                  <h2 className="text-xl font-bold">Level {level.level}: {level.nama}</h2>
                  <p className="text-white/70 text-sm">{xp} XP total</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-extrabold">{levelProgress}%</p>
                <p className="text-white/60 text-xs">
                  {level.max === Infinity ? 'MAX LEVEL!' : `${level.max - xp} XP ke level ${level.level + 1}`}
                </p>
              </div>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div className="h-3 rounded-full bg-gradient-to-r from-nerva-teal to-nerva-cyan transition-all duration-700"
                style={{ width: `${levelProgress}%` }} />
            </div>
          </motion.div>

          {/* Badge Gallery */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
            <h2 className="text-lg font-bold text-nerva-navy mb-4">🎖️ Badge Collection</h2>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
              {allBadges.map((badge) => (
                <div key={badge.id}
                  className={`flex flex-col items-center p-4 rounded-nerva-sm text-center transition-all
                             ${badge.earned ? 'bg-nerva-light hover:shadow-nerva' : 'bg-gray-50 opacity-40 grayscale'}`}>
                  <span className="text-4xl mb-2">{badge.icon}</span>
                  <p className="text-xs font-bold text-nerva-navy leading-tight">{badge.nama}</p>
                  <p className="text-[10px] text-nerva-darkgray mt-1 leading-tight">{badge.deskripsi}</p>
                  {badge.earned ? (
                    <span className="text-[10px] text-nerva-green mt-2 font-semibold">✓ Diperoleh</span>
                  ) : (
                    <span className="text-[10px] text-nerva-darkgray mt-2">🔒 Terkunci</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* XP History */}
          {xpHistory.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card">
              <h2 className="text-lg font-bold text-nerva-navy mb-4">⚡ Riwayat XP</h2>
              <div className="divide-y divide-nerva-light">
                {xpHistory.slice(0, 10).map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-sm font-medium text-nerva-navy">{item.source}</p>
                      <p className="text-xs text-nerva-darkgray">{item.waktu}</p>
                    </div>
                    <span className="text-sm font-bold text-nerva-teal">+{item.amount} XP</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Progress Overview */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
            <h2 className="text-lg font-bold text-nerva-navy mb-4">📈 Progress Pembelajaran</h2>
            <div className="space-y-4">
              {Object.entries(progressFitur).map(([fitur, progress]) => (
                <div key={fitur} className="flex items-center gap-4">
                  <span className="w-16 text-sm font-semibold text-nerva-navy capitalize">{fitur}</span>
                  <div className="flex-1">
                    <ProgressBar progress={progress} showPercentage={false} size="sm" />
                  </div>
                  <span className="text-sm font-semibold text-nerva-royal w-12 text-right">{progress}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}

      {/* Account Settings */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
        <h2 className="text-lg font-bold text-nerva-navy mb-4">⚙️ Pengaturan Akun</h2>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-4 bg-nerva-gray rounded-nerva-sm hover:bg-nerva-light transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-xl">🔔</span>
              <div className="text-left">
                <p className="font-semibold text-nerva-navy text-sm">Notifikasi</p>
                <p className="text-xs text-nerva-darkgray">Kelola preferensi notifikasi</p>
              </div>
            </div>
            <span className="text-nerva-darkgray">→</span>
          </button>
          <button className="w-full flex items-center justify-between p-4 bg-nerva-gray rounded-nerva-sm hover:bg-nerva-light transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-xl">🔒</span>
              <div className="text-left">
                <p className="font-semibold text-nerva-navy text-sm">Ubah Password</p>
                <p className="text-xs text-nerva-darkgray">Perbarui kata sandi akun</p>
              </div>
            </div>
            <span className="text-nerva-darkgray">→</span>
          </button>
          <button className="w-full flex items-center justify-between p-4 bg-nerva-gray rounded-nerva-sm hover:bg-nerva-light transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-xl">🌐</span>
              <div className="text-left">
                <p className="font-semibold text-nerva-navy text-sm">Bahasa</p>
                <p className="text-xs text-nerva-darkgray">Bahasa Indonesia</p>
              </div>
            </div>
            <span className="text-nerva-darkgray">→</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilPage;
