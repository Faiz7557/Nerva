import { useAuthStore } from '../../../store/authStore';
import { useProgressStore } from '../../../store/progressStore';
import { useGradeStore } from '../../../store/gradeStore';
import { dataMahasiswaDosen } from '../../../data/mockPerforma';
import { getGreeting } from '../../../utils/helpers';
import { motion } from 'framer-motion';
import { HiUsers, HiStatusOnline, HiAcademicCap, HiExclamation, HiArrowRight, HiTrendingUp, HiClock } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import toast from 'react-hot-toast';

const HomeDosen = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const progressStore = useProgressStore();
  const gradeStore = useGradeStore();
  const competencyScores = gradeStore?.competencyScores || {};

  const dynamicStudents = dataMahasiswaDosen.map(m => {
    if (m.id === 'm001') {
      const liveAkurasi = competencyScores.proceduralSkills || 0;
      const liveSafety = competencyScores.patientSafety || 0;
      const status = (liveAkurasi < 60 || liveSafety < 60) ? 'perlu_perhatian' : 'aktif';
      return {
        ...m,
        akurasi: liveAkurasi,
        patientSafety: liveSafety,
        status,
        radar: {
          ...m.radar,
          akurasi: liveAkurasi,
          kecepatan: competencyScores.emergencyDecision || 0,
          patientSafety: liveSafety,
          clinicalReasoning: competencyScores.clinicalReasoning || 0,
          komunikasi: competencyScores.communication || 0,
        }
      };
    }
    return m;
  });

  const totalMahasiswa = dynamicStudents.length;
  const aktifHariIni = dynamicStudents.filter(m => m.status === 'aktif').length;
  const rataAkurasi = Math.round(dynamicStudents.reduce((a, m) => a + m.akurasi, 0) / totalMahasiswa);
  const perluPerhatian = dynamicStudents.filter(m => m.status === 'perlu_perhatian');

  // Dynamic feature usage calculation
  const featureCounts = {
    'N-Labs': 0,
    'N-Path': 0,
    'N-Smart': 0,
    'N-Case': 0,
    'N-Rush': 0,
    'N-Sync': 0,
    'N-DC': 0,
    'N-Grade': 0,
  };

  dynamicStudents.forEach(st => {
    if (st.riwayatSesi) {
      st.riwayatSesi.forEach(sesi => {
        const fit = sesi.fitur;
        if (fit in featureCounts) {
          featureCounts[fit]++;
        } else {
          if (fit === 'Simulasi') featureCounts['N-Labs']++;
          else if (fit === 'N-Case') featureCounts['N-Smart']++;
        }
      });
    }
  });

  const featureUsageData = [
    { name: 'N-Labs', value: 30 + featureCounts['N-Labs'] },
    { name: 'N-Path', value: 25 + featureCounts['N-Path'] },
    { name: 'N-Smart', value: 20 + featureCounts['N-Smart'] },
    { name: 'N-Case', value: 15 + featureCounts['N-Case'] },
    { name: 'N-Rush', value: 10 + featureCounts['N-Rush'] },
    { name: 'N-Sync', value: 5 + featureCounts['N-Sync'] },
    { name: 'N-DC', value: 12 + featureCounts['N-DC'] },
    { name: 'N-Grade', value: 8 + featureCounts['N-Grade'] },
  ];

  // Auto-remedial engine calculations
  const generateStudentCompetency = (akurasi) => {
    const base = akurasi;
    return {
      clinicalReasoning: Math.min(100, Math.max(30, base + Math.floor((1 * 17) % 20 - 10))),
      emergencyDecision: Math.min(100, Math.max(30, base + Math.floor((2 * 17) % 20 - 10))),
      patientSafety: Math.min(100, Math.max(30, base + Math.floor((3 * 17) % 20 - 10))),
      communication: Math.min(100, Math.max(30, base + Math.floor((4 * 17) % 20 - 10))),
      proceduralSkills: Math.min(100, Math.max(30, base + Math.floor((5 * 17) % 20 - 10))),
      digitalLiteracy: Math.min(100, Math.max(30, base + Math.floor((6 * 17) % 20 - 10))),
      ethics: Math.min(100, Math.max(30, base + Math.floor((7 * 17) % 20 - 10))),
    };
  };

  const studentCompetencies = dynamicStudents.map(m => {
    if (m.id === 'm001') {
      return {
        clinicalReasoning: competencyScores.clinicalReasoning || 0,
        emergencyDecision: competencyScores.emergencyDecision || 0,
        patientSafety: competencyScores.patientSafety || 0,
        communication: competencyScores.communication || 0,
        proceduralSkills: competencyScores.proceduralSkills || 0,
        digitalLiteracy: competencyScores.digitalLiteracy || 0,
        ethics: competencyScores.ethics || 0,
      };
    }
    return generateStudentCompetency(m.akurasi);
  });

  const areasList = [
    { id: 'clinicalReasoning', name: 'Clinical Reasoning', fallbackMateri: 'Asuhan Keperawatan Kritis', fit: 'N-Labs' },
    { id: 'emergencyDecision', name: 'Emergency Decision Making', fallbackMateri: 'Algoritma ACLS Dewasa', fit: 'N-Labs' },
    { id: 'patientSafety', name: 'Patient Safety', fallbackMateri: 'Protokol Patient Safety', fit: 'N-Labs' },
    { id: 'communication', name: 'Komunikasi Terapeutik (SBAR)', fallbackMateri: 'Komunikasi SBAR Efektif', fit: 'N-Labs' },
    { id: 'proceduralSkills', name: 'Procedural Skills', fallbackMateri: 'Injeksi Intra-Muskular (IM)', fit: 'N-Labs' },
    { id: 'digitalLiteracy', name: 'Literasi Digital Keperawatan', fallbackMateri: 'Modul Keamanan SIMRS', fit: 'N-DC' },
    { id: 'ethics', name: 'Etika & Legalitas Keperawatan', fallbackMateri: 'Modul Etika Keperawatan Digital', fit: 'N-DC' },
  ];

  const classAverages = areasList.map(area => {
    const sum = studentCompetencies.reduce((a, c) => a + c[area.id], 0);
    const avg = Math.round(sum / studentCompetencies.length);
    return { ...area, avg };
  });

  const remedialRecommendations = classAverages.filter(a => a.avg < 75);

  const performanceDistData = [
    { name: 'Excellent (≥80)', value: dynamicStudents.filter(m => m.akurasi >= 80).length, color: '#22c55e' },
    { name: 'Baik (60-79)', value: dynamicStudents.filter(m => m.akurasi >= 60 && m.akurasi < 80).length, color: '#eab308' },
    { name: 'Kurang (<60)', value: dynamicStudents.filter(m => m.akurasi < 60).length, color: '#ef4444' },
  ];

  const stats = [
    { label: 'Total Mahasiswa', value: totalMahasiswa, icon: HiUsers, color: 'from-blue-500 to-blue-600' },
    { label: 'Aktif Hari Ini', value: aktifHariIni, icon: HiStatusOnline, color: 'from-green-500 to-emerald-600' },
    { label: 'Rata-rata Akurasi', value: `${rataAkurasi}%`, icon: HiAcademicCap, color: 'from-nerva-teal to-nerva-cyan' },
    { label: 'Perlu Perhatian', value: perluPerhatian.length, icon: HiExclamation, color: 'from-red-500 to-rose-600' },
  ];

  const liveActivities = progressStore.sessionHistory.slice(0, 3).map(sesi => ({
    nama: 'Alya Ramadhani',
    aksi: `${sesi.status === 'dibaca' ? 'Membaca' : 'Menyelesaikan'} ${sesi.fitur}: ${sesi.judul}`,
    waktu: sesi.waktu,
    skor: sesi.skor
  }));

  const mockActivities = [
    { nama: 'Dian Pratama', aksi: 'Menyelesaikan N-Case: Henti Jantung', waktu: '30 menit lalu', skor: 91 },
    { nama: 'Budi Santoso', aksi: 'Bermain N-Rush Level 2', waktu: '3 jam lalu', skor: 75 },
    { nama: 'Citra Dewi', aksi: 'Menyelesaikan N-Grade Assessment', waktu: '5 jam lalu', skor: 68 },
    { nama: 'Fajar Hidayat', aksi: 'Selesai N-DC: Validasi Informasi', waktu: '1 hari lalu', skor: 82 },
    { nama: 'Gita Puspita', aksi: 'Kolaborasi N-Sync: Code Blue', waktu: '2 hari lalu', skor: 88 },
  ];

  const recentActivities = [...liveActivities, ...mockActivities].slice(0, 6);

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
      {/* Rekomendasi Remedial Kelas */}
      {remedialRecommendations.length > 0 && (
        <div className="card p-5 border-l-4 border-yellow-500 bg-yellow-500/5 text-left">
          <h3 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
            <span className="text-yellow-400 text-base">📢</span> Rekomendasi Intervensi & Remedial Kelas
          </h3>
          <p className="text-[10px] text-nerva-darkgray mb-4">
            Kompetensi kelas di area berikut berada di bawah batas KKM (75%). Sistem menyarankan intervensi terarah:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {remedialRecommendations.map(rec => (
              <div key={rec.id} className="flex items-start justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">{rec.name}</span>
                    <span className="text-[9px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded-full font-bold">Rata-rata: {rec.avg}%</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Saran Intervensi: Pelajari kembali materi <span className="text-nerva-teal font-medium">"{rec.fallbackMateri}"</span> di fitur <span className="font-semibold">{rec.fit}</span>.
                  </p>
                </div>
                <button 
                  onClick={() => toast.success(`Notifikasi penugasan remedial "${rec.fallbackMateri}" berhasil disiarkan ke kelas!`)} 
                  className="text-xs bg-nerva-royal/20 hover:bg-nerva-royal/40 text-nerva-royal hover:text-white px-2.5 py-1.5 rounded-lg border border-nerva-royal/30 font-medium transition-all ml-3 shrink-0"
                >
                  📢 Kirim Tugas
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
