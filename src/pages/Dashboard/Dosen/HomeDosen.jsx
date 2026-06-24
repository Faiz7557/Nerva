import { useAuthStore } from '../../../store/authStore';
import { dataMahasiswaDosen } from '../../../data/mockPerforma';
import { getGreeting } from '../../../utils/helpers';
import { motion } from 'framer-motion';
import { HiUsers, HiStatusOnline, HiAcademicCap, HiExclamation, HiArrowRight, HiTrendingUp, HiClock } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const HomeDosen = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const totalMahasiswa = dataMahasiswaDosen.length;
  const aktifHariIni = dataMahasiswaDosen.filter(m => m.status === 'aktif').length;
  const rataAkurasi = Math.round(dataMahasiswaDosen.reduce((a, m) => a + m.akurasi, 0) / totalMahasiswa);
  const perluPerhatian = dataMahasiswaDosen.filter(m => m.status === 'perlu_perhatian');

  // Chart data
  const featureUsageData = [
    { name: 'N-Labs', value: 42 },
    { name: 'N-Path', value: 35 },
    { name: 'N-Smart', value: 28 },
    { name: 'N-Case', value: 38 },
    { name: 'N-Rush', value: 31 },
    { name: 'N-Sync', value: 15 },
    { name: 'N-DC', value: 22 },
    { name: 'N-Grade', value: 18 },
  ];

  const performanceDistData = [
    { name: 'Excellent (≥80)', value: Math.round(totalMahasiswa * 0.3), color: '#22c55e' },
    { name: 'Baik (60-79)', value: Math.round(totalMahasiswa * 0.45), color: '#eab308' },
    { name: 'Kurang (<60)', value: Math.round(totalMahasiswa * 0.25), color: '#ef4444' },
  ];

  const stats = [
    { label: 'Total Mahasiswa', value: totalMahasiswa, icon: HiUsers, color: 'from-blue-500 to-blue-600' },
    { label: 'Aktif Hari Ini', value: aktifHariIni, icon: HiStatusOnline, color: 'from-green-500 to-emerald-600' },
    { label: 'Rata-rata Akurasi', value: `${rataAkurasi}%`, icon: HiAcademicCap, color: 'from-nerva-teal to-nerva-cyan' },
    { label: 'Perlu Perhatian', value: perluPerhatian.length, icon: HiExclamation, color: 'from-red-500 to-rose-600' },
  ];

  const recentActivities = [
    { nama: dataMahasiswaDosen[0]?.nama || 'Dian Pratama', aksi: 'Menyelesaikan N-Case: Henti Jantung', waktu: '30 menit lalu', skor: 91 },
    { nama: dataMahasiswaDosen[1]?.nama || 'Alya Ramadhani', aksi: 'Membaca materi N-Labs: Triase START', waktu: '1 jam lalu', skor: null },
    { nama: dataMahasiswaDosen[2]?.nama || 'Budi Santoso', aksi: 'Bermain N-Rush Level 2', waktu: '3 jam lalu', skor: 75 },
    { nama: dataMahasiswaDosen[3]?.nama || 'Citra Dewi', aksi: 'Menyelesaikan N-Grade Assessment', waktu: '5 jam lalu', skor: 68 },
    { nama: dataMahasiswaDosen[4]?.nama || 'Fajar Hidayat', aksi: 'Selesai N-DC: Validasi Informasi', waktu: '1 hari lalu', skor: 82 },
    { nama: dataMahasiswaDosen[5]?.nama || 'Gita Puspita', aksi: 'Kolaborasi N-Sync: Code Blue', waktu: '2 hari lalu', skor: 88 },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Greeting */}
      <div className="rounded-2xl bg-gradient-to-br from-nerva-blue/30 to-nerva-teal/10 border border-nerva-blue/20 p-6">
        <h1 className="text-2xl font-bold text-white mb-1">
          {getGreeting()}, {user?.nama?.split(' ')[0]}! 👋
        </h1>
        <p className="text-sm text-nerva-darkgray">
          Pantau perkembangan dan performa {totalMahasiswa} mahasiswa Anda secara real-time.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card p-4"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="text-white text-lg" />
                </div>
                <div>
                  <p className="text-lg font-bold text-white">{stat.value}</p>
                  <p className="text-[10px] text-nerva-darkgray">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Feature Usage */}
        <div className="card p-5">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <HiTrendingUp className="text-nerva-teal" /> Penggunaan Fitur (Sesi Minggu Ini)
          </h3>
          <div className="w-full h-52">
            <ResponsiveContainer>
              <BarChart data={featureUsageData}>
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#8896A6' }} />
                <YAxis tick={{ fontSize: 9, fill: '#8896A6' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0A1628', border: '1px solid #1A3A6E', borderRadius: '8px', fontSize: '11px' }}
                  itemStyle={{ color: '#0ABFBC' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" fill="#0ABFBC" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Distribution */}
        <div className="card p-5">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <HiAcademicCap className="text-nerva-teal" /> Distribusi Performa
          </h3>
          <div className="flex items-center gap-4">
            <div className="w-36 h-36">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={performanceDistData} dataKey="value" cx="50%" cy="50%"
                    innerRadius={30} outerRadius={55} paddingAngle={3}>
                    {performanceDistData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {performanceDistData.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-gray-300">{item.name}: <span className="text-white font-bold">{item.value}</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Perlu Perhatian */}
      {perluPerhatian.length > 0 && (
        <div className="card p-5 border-l-4 border-red-500">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <HiExclamation className="text-red-400" /> Mahasiswa Perlu Perhatian
          </h3>
          <div className="space-y-2">
            {perluPerhatian.map(m => (
              <div key={m.id} className="flex items-center justify-between p-3 rounded-xl bg-red-500/5 border border-red-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 font-bold text-sm">
                    {m.nama.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{m.nama}</p>
                    <p className="text-[10px] text-nerva-darkgray">NIM: {m.nim} • Akurasi: {m.akurasi}%</p>
                  </div>
                </div>
                <button onClick={() => navigate(`/dosen/mahasiswa/${m.id}`)}
                  className="text-nerva-teal text-xs font-medium hover:underline flex items-center gap-1">
                  Detail <HiArrowRight />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <HiClock className="text-nerva-teal" /> Aktivitas Terkini
        </h3>
        <div className="space-y-2">
          {recentActivities.map((a, i) => (
            <div key={i} className="flex items-center justify-between py-2.5 border-b border-nerva-blue/10 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-nerva-blue/20 flex items-center justify-center text-white text-xs font-bold">
                  {a.nama.charAt(0)}
                </div>
                <div>
                  <p className="text-xs text-white">
                    <span className="font-bold">{a.nama}</span> — {a.aksi}
                  </p>
                  <p className="text-[10px] text-nerva-darkgray">{a.waktu}</p>
                </div>
              </div>
              {a.skor && (
                <span className={`text-xs font-bold ${a.skor >= 80 ? 'text-green-400' : a.skor >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {a.skor}%
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button onClick={() => navigate('/dosen/ntrack')}
          className="card p-4 hover:border-nerva-teal/30 transition-all text-left group">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📊</span>
            <div>
              <p className="text-sm font-bold text-white group-hover:text-nerva-teal transition-colors">N-Track Dosen</p>
              <p className="text-[10px] text-nerva-darkgray">Monitor semua mahasiswa</p>
            </div>
          </div>
        </button>
        <button onClick={() => navigate('/dosen/ntrack-grade')}
          className="card p-4 hover:border-nerva-teal/30 transition-all text-left group">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎓</span>
            <div>
              <p className="text-sm font-bold text-white group-hover:text-nerva-teal transition-colors">N-Grade Recap</p>
              <p className="text-[10px] text-nerva-darkgray">Rekap kompetensi kelas</p>
            </div>
          </div>
        </button>
        <button onClick={() => navigate('/dosen/profil')}
          className="card p-4 hover:border-nerva-teal/30 transition-all text-left group">
          <div className="flex items-center gap-3">
            <span className="text-2xl">👤</span>
            <div>
              <p className="text-sm font-bold text-white group-hover:text-nerva-teal transition-colors">Profil Dosen</p>
              <p className="text-[10px] text-nerva-darkgray">Pengaturan akun</p>
            </div>
          </div>
        </button>
      </div>
    </motion.div>
  );
};

export default HomeDosen;
