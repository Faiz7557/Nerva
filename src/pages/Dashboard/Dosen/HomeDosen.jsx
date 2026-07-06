import { useState } from 'react';
import { useAuthStore } from '../../../store/authStore';
import { useProgressStore } from '../../../store/progressStore';
import { useGradeStore } from '../../../store/gradeStore';
import { dataMahasiswaDosen } from '../../../data/mockPerforma';
import { getGreeting } from '../../../utils/helpers';
import { motion, AnimatePresence } from 'framer-motion';
import { HiUsers, HiStatusOnline, HiAcademicCap, HiExclamation, HiArrowRight, HiTrendingUp, HiClock, HiX } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import toast from 'react-hot-toast';

const HomeDosen = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [selectedFeature, setSelectedFeature] = useState(null);
  const [selectedPerformance, setSelectedPerformance] = useState(null);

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

  // Get all session history for a specific feature from all students
  const getFeatureSessions = (featureName) => {
    const sessions = [];
    dynamicStudents.forEach(m => {
      if (m.riwayatSesi) {
        m.riwayatSesi.forEach(sesi => {
          let mappedFitur = sesi.fitur;
          if (mappedFitur === 'Simulasi') mappedFitur = 'N-Labs';
          else if (mappedFitur === 'N-Case') mappedFitur = 'N-Smart';
          
          if (mappedFitur === featureName) {
            sessions.push({
              studentId: m.id,
              studentName: m.nama,
              studentNim: m.nim,
              title: sesi.judul,
              waktu: sesi.waktu,
              skor: sesi.skor,
              status: sesi.status
            });
          }
        });
      }
    });
    return sessions;
  };

  // Get list of students in a performance category
  const getPerformanceStudents = (categoryName) => {
    if (categoryName?.startsWith('Excellent')) {
      return dynamicStudents.filter(m => m.akurasi >= 80);
    } else if (categoryName?.startsWith('Baik')) {
      return dynamicStudents.filter(m => m.akurasi >= 60 && m.akurasi < 80);
    } else if (categoryName?.startsWith('Kurang')) {
      return dynamicStudents.filter(m => m.akurasi < 60);
    }
    return [];
  };

  const featureSessions = selectedFeature ? getFeatureSessions(selectedFeature) : [];
  const featureTotalSessions = featureSessions.length;
  const featureAvgScore = featureSessions.filter(s => s.skor !== null && s.skor !== undefined).length > 0
    ? Math.round(featureSessions.filter(s => s.skor !== null && s.skor !== undefined).reduce((a, s) => a + s.skor, 0) / featureSessions.filter(s => s.skor !== null && s.skor !== undefined).length)
    : null;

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
    { name: 'Excellent (≥80)', value: dynamicStudents.filter(m => m.akurasi >= 80).length, color: '#2ED573' },
    { name: 'Baik (60-79)', value: dynamicStudents.filter(m => m.akurasi >= 60 && m.akurasi < 80).length, color: '#FFB800' },
    { name: 'Kurang (<60)', value: dynamicStudents.filter(m => m.akurasi < 60).length, color: '#FF4757' },
  ];

  const stats = [
    { label: 'Total Mahasiswa', value: totalMahasiswa, icon: HiUsers, color: 'from-nerva-royal to-nerva-blue' },
    { label: 'Aktif Hari Ini', value: aktifHariIni, icon: HiStatusOnline, color: 'from-nerva-green to-emerald-500' },
    { label: 'Rata-rata Akurasi', value: `${rataAkurasi}%`, icon: HiAcademicCap, color: 'from-nerva-teal to-nerva-cyan' },
    { label: 'Perlu Perhatian', value: perluPerhatian.length, icon: HiExclamation, color: 'from-nerva-red to-orange-500' },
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
      <div className="bg-gradient-to-r from-nerva-navy to-nerva-blue rounded-nerva p-8 text-white border border-nerva-blue/20 shadow-nerva">
        <h1 className="text-3xl font-bold mb-2">
          {getGreeting()}, {user?.nama?.split(' ')[0]}! 👋
        </h1>
        <p className="text-white/80 text-base">
          Pantau perkembangan dan performa {totalMahasiswa} mahasiswa Anda secara real-time.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
                  <p className="text-2xl font-bold text-nerva-navy">{stat.value}</p>
                  <p className="text-xs font-medium text-nerva-darkgray mt-0.5">{stat.label}</p>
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
          <h3 className="text-sm font-bold text-nerva-navy mb-4 flex items-center gap-2">
            <HiTrendingUp className="text-nerva-teal text-lg" /> Penggunaan Fitur (Sesi Minggu Ini)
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
                <Bar dataKey="value" fill="#0ABFBC" radius={[4, 4, 0, 0]}
                  onClick={(data) => {
                    if (data && data.name) {
                      setSelectedFeature(data.name);
                    }
                  }}
                  className="cursor-pointer"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Distribution */}
        <div className="card p-5">
          <h3 className="text-sm font-bold text-nerva-navy mb-4 flex items-center gap-2">
            <HiAcademicCap className="text-nerva-teal text-lg" /> Distribusi Performa
          </h3>
          <div className="flex items-center gap-6">
            <div className="w-36 h-36">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={performanceDistData} dataKey="value" cx="50%" cy="50%"
                    innerRadius={30} outerRadius={55} paddingAngle={3}
                    onClick={(data) => {
                      if (data && data.name) {
                        setSelectedPerformance(data.name);
                      }
                    }}
                    className="cursor-pointer"
                  >
                    {performanceDistData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {performanceDistData.map((item, i) => (
                <div key={i} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setSelectedPerformance(item.name)}>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-nerva-darkgray">
                    {item.name}: <span className="text-nerva-navy font-bold">{item.value}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Perlu Perhatian */}
      {perluPerhatian.length > 0 && (
        <div className="card p-5 border-l-4 border-nerva-red">
          <h3 className="text-sm font-bold text-nerva-navy mb-4 flex items-center gap-2">
            <HiExclamation className="text-nerva-red text-lg" /> Mahasiswa Perlu Perhatian
          </h3>
          <div className="space-y-3">
            {perluPerhatian.map(m => (
              <div key={m.id} className="flex items-center justify-between p-3.5 rounded-xl bg-red-50/50 border border-red-100 hover:bg-red-50/80 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-nerva-red font-bold text-sm">
                    {m.nama.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-nerva-navy">{m.nama}</p>
                    <p className="text-xs text-nerva-darkgray mt-0.5">
                      NIM: {m.nim} • Akurasi: <span className="text-nerva-red font-semibold">{m.akurasi}%</span>
                    </p>
                  </div>
                </div>
                <button onClick={() => navigate(`/dosen/mahasiswa/${m.id}`)}
                  className="text-nerva-royal text-xs font-semibold hover:text-nerva-blue flex items-center gap-1 transition-colors">
                  Detail <HiArrowRight />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rekomendasi Remedial Kelas */}
      {remedialRecommendations.length > 0 && (
        <div className="rounded-nerva p-5 shadow-nerva border border-nerva-yellow/30 bg-gradient-to-br from-white to-nerva-yellow/5 border-l-4 border-l-nerva-yellow text-left">
          <h3 className="text-sm font-bold text-nerva-navy mb-1.5 flex items-center gap-2">
            <span className="text-nerva-yellow text-base">📢</span> Rekomendasi Intervensi & Remedial Kelas
          </h3>
          <p className="text-xs text-nerva-darkgray mb-4">
            Kompetensi kelas di area berikut berada di bawah batas KKM (75%). Sistem menyarankan intervensi terarah:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {remedialRecommendations.map(rec => (
              <div key={rec.id} className="flex items-start justify-between p-3.5 rounded-xl bg-white border border-nerva-light shadow-sm">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-nerva-navy">{rec.name}</span>
                    <span className="text-[10px] bg-nerva-red/10 text-nerva-red px-2 py-0.5 rounded-full font-bold">Rata-rata: {rec.avg}%</span>
                  </div>
                  <p className="text-xs text-nerva-darkgray mt-2 leading-relaxed">
                    Saran Intervensi: Pelajari kembali materi <span className="text-nerva-royal font-semibold">"{rec.fallbackMateri}"</span> di fitur <span className="font-bold">{rec.fit}</span>.
                  </p>
                </div>
                <button 
                  onClick={() => toast.success(`Notifikasi penugasan remedial "${rec.fallbackMateri}" berhasil disiarkan ke kelas!`)} 
                  className="text-xs bg-nerva-royal text-white hover:bg-nerva-blue px-3 py-1.5 rounded-nerva-sm font-semibold shadow-nerva hover:shadow-nerva-lg active:scale-95 transition-all ml-3 shrink-0 flex items-center gap-1"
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
        <h3 className="text-sm font-bold text-nerva-navy mb-4 flex items-center gap-2">
          <HiClock className="text-nerva-teal text-lg" /> Aktivitas Terkini
        </h3>
        <div className="space-y-3">
          {recentActivities.map((a, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-nerva-light/80 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nerva-royal to-nerva-teal flex items-center justify-center text-white text-xs font-bold shadow-sm">
                  {a.nama.charAt(0)}
                </div>
                <div>
                  <p className="text-xs text-nerva-navy">
                    <span className="font-bold text-nerva-navy">{a.nama}</span> — {a.aksi}
                  </p>
                  <p className="text-[10px] text-nerva-darkgray mt-0.5">{a.waktu}</p>
                </div>
              </div>
              {a.skor && (
                <span className={`text-xs font-bold ${a.skor >= 80 ? 'text-nerva-green' : a.skor >= 60 ? 'text-nerva-yellow' : 'text-nerva-red'}`}>
                  {a.skor}%
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button onClick={() => navigate('/dosen/ntrack')}
          className="card-hover p-5 text-left group">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📊</span>
            <div>
              <p className="text-sm font-bold text-nerva-navy group-hover:text-nerva-royal transition-colors">N-Track Dosen</p>
              <p className="text-xs text-nerva-darkgray mt-0.5">Monitor semua mahasiswa</p>
            </div>
          </div>
        </button>
        <button onClick={() => navigate('/dosen/ntrack-grade')}
          className="card-hover p-5 text-left group">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎓</span>
            <div>
              <p className="text-sm font-bold text-nerva-navy group-hover:text-nerva-royal transition-colors">N-Grade Recap</p>
              <p className="text-xs text-nerva-darkgray mt-0.5">Rekap kompetensi kelas</p>
            </div>
          </div>
        </button>
        <button onClick={() => navigate('/dosen/profil')}
          className="card-hover p-5 text-left group">
          <div className="flex items-center gap-3">
            <span className="text-3xl">👤</span>
            <div>
              <p className="text-sm font-bold text-nerva-navy group-hover:text-nerva-royal transition-colors">Profil Dosen</p>
              <p className="text-xs text-nerva-darkgray mt-0.5">Pengaturan akun</p>
            </div>
          </div>
        </button>
      </div>

      {/* Feature Usage Drilldown Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <div className="fixed inset-0 bg-nerva-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-nerva max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-nerva-lg border border-nerva-light flex flex-col"
            >
              {/* Header */}
              <div className="p-5 border-b border-nerva-light flex items-center justify-between bg-gradient-to-r from-nerva-gray to-white">
                <div>
                  <h3 className="text-base font-bold text-nerva-navy flex items-center gap-2">
                    <span>📊</span> Detail Analisis Penggunaan: <span className="text-nerva-royal">{selectedFeature}</span>
                  </h3>
                  <p className="text-[11px] text-nerva-darkgray mt-0.5">
                    Data partisipasi dan performa pengerjaan modul {selectedFeature}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedFeature(null)}
                  className="p-2 hover:bg-nerva-light rounded-full transition-colors text-nerva-darkgray hover:text-nerva-navy"
                >
                  <HiX className="text-lg" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1">
                {/* Banner Summary */}
                <div className="bg-gradient-to-br from-nerva-royal/10 to-nerva-teal/5 border border-nerva-light p-4 rounded-xl grid grid-cols-2 gap-4">
                  <div className="text-center border-r border-nerva-light/60 last:border-0">
                    <p className="text-2xl font-bold text-nerva-navy">{featureTotalSessions}</p>
                    <p className="text-xs text-nerva-darkgray mt-0.5">Total Akses Sesi</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-nerva-teal">
                      {featureAvgScore !== null ? `${featureAvgScore}%` : '-'}
                    </p>
                    <p className="text-xs text-nerva-darkgray mt-0.5">Rata-rata Skor Sesi</p>
                  </div>
                </div>

                {/* Session list */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-nerva-navy uppercase tracking-wider">Aktivitas Akses Terkini</h4>
                  
                  <div className="divide-y divide-nerva-light/60">
                    {featureSessions.length === 0 ? (
                      <p className="text-xs text-nerva-darkgray text-center py-6">Belum ada sesi tercatat untuk fitur ini.</p>
                    ) : (
                      featureSessions.map((sesi, idx) => (
                        <div key={idx} className="flex items-center justify-between py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nerva-royal to-nerva-teal flex items-center justify-center text-white text-xs font-bold shadow-sm">
                              {sesi.studentName.charAt(0)}
                            </div>
                            <div>
                              <button
                                onClick={() => {
                                  setSelectedFeature(null);
                                  navigate(`/dosen/mahasiswa/${sesi.studentId}`);
                                }}
                                className="font-bold text-nerva-navy hover:text-nerva-royal hover:underline transition-colors text-xs text-left"
                              >
                                {sesi.studentName} <span className="font-normal text-[10px] text-nerva-darkgray">({sesi.studentNim})</span>
                              </button>
                              <p className="text-[11px] text-nerva-darkgray mt-0.5">
                                Topik: <span className="text-nerva-navy font-medium">{sesi.title}</span>
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] text-nerva-darkgray">{sesi.waktu}</p>
                            <div className="mt-1">
                              {sesi.skor !== null ? (
                                <span className={`text-xs font-bold ${
                                  sesi.skor >= 80 ? 'text-nerva-green' : sesi.skor >= 60 ? 'text-nerva-yellow' : 'text-nerva-red'
                                }`}>
                                  Skor: {sesi.skor}%
                                </span>
                              ) : (
                                <span className="text-[9px] bg-nerva-light text-nerva-royal px-2 py-0.5 rounded-full font-medium">
                                  Dibaca
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 bg-nerva-gray border-t border-nerva-light text-right">
                <button
                  onClick={() => setSelectedFeature(null)}
                  className="px-4 py-2 bg-white border border-nerva-light rounded-nerva-sm text-xs font-semibold text-nerva-darkgray hover:text-nerva-navy hover:bg-nerva-light transition-all"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Performance Distribution Drilldown Modal */}
      <AnimatePresence>
        {selectedPerformance && (
          <div className="fixed inset-0 bg-nerva-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-nerva max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-nerva-lg border border-nerva-light flex flex-col"
            >
              {/* Header */}
              <div className="p-5 border-b border-nerva-light flex items-center justify-between bg-gradient-to-r from-nerva-gray to-white">
                <div>
                  <h3 className="text-base font-bold text-nerva-navy flex items-center gap-2">
                    <span>🎓</span> Detail Distribusi Performa: <span className={
                      selectedPerformance.startsWith('Excellent') ? 'text-nerva-green' :
                      selectedPerformance.startsWith('Baik') ? 'text-nerva-yellow' : 'text-nerva-red'
                    }>{selectedPerformance}</span>
                  </h3>
                  <p className="text-[11px] text-nerva-darkgray mt-0.5">
                    Daftar mahasiswa dalam kategori kelompok performa {selectedPerformance}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPerformance(null)}
                  className="p-2 hover:bg-nerva-light rounded-full transition-colors text-nerva-darkgray hover:text-nerva-navy"
                >
                  <HiX className="text-lg" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1">
                {/* Banner Summary */}
                <div className={`p-4 rounded-xl border grid grid-cols-2 gap-4 ${
                  selectedPerformance.startsWith('Excellent') ? 'bg-green-50/50 border-green-100' :
                  selectedPerformance.startsWith('Baik') ? 'bg-amber-50/50 border-amber-100' : 'bg-red-50/50 border-red-100'
                }`}>
                  <div className="text-center border-r border-nerva-light/60 last:border-0">
                    <p className={`text-2xl font-bold ${
                      selectedPerformance.startsWith('Excellent') ? 'text-nerva-green' :
                      selectedPerformance.startsWith('Baik') ? 'text-nerva-yellow' : 'text-nerva-red'
                    }`}>
                      {getPerformanceStudents(selectedPerformance).length}
                    </p>
                    <p className="text-xs text-nerva-darkgray mt-0.5">Jumlah Mahasiswa</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-nerva-navy">
                      {getPerformanceStudents(selectedPerformance).length > 0
                        ? `${Math.round(getPerformanceStudents(selectedPerformance).reduce((a, m) => a + m.akurasi, 0) / getPerformanceStudents(selectedPerformance).length)}%`
                        : '0%'
                      }
                    </p>
                    <p className="text-xs text-nerva-darkgray mt-0.5">Rata-rata Akurasi Kelompok</p>
                  </div>
                </div>

                {/* Student list */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-nerva-navy uppercase tracking-wider">Daftar Mahasiswa</h4>
                  
                  <div className="divide-y divide-nerva-light/60">
                    {getPerformanceStudents(selectedPerformance).length === 0 ? (
                      <p className="text-xs text-nerva-darkgray text-center py-6">Tidak ada mahasiswa dalam kategori ini.</p>
                    ) : (
                      getPerformanceStudents(selectedPerformance).map((mhs, idx) => (
                        <div key={idx} className="flex items-center justify-between py-3.5">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm ${
                              selectedPerformance.startsWith('Excellent') ? 'bg-green-100 text-nerva-green' :
                              selectedPerformance.startsWith('Baik') ? 'bg-amber-100 text-nerva-yellow' : 'bg-red-100 text-nerva-red'
                            }`}>
                              {mhs.nama.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-sm text-nerva-navy">{mhs.nama}</p>
                              <p className="text-xs text-nerva-darkgray mt-0.5">
                                NIM: {mhs.nim} • Akurasi: <span className="font-semibold text-nerva-navy">{mhs.akurasi}%</span> • Safety: <span className="font-semibold text-nerva-navy">{mhs.patientSafety}%</span>
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedPerformance(null);
                                navigate(`/dosen/mahasiswa/${mhs.id}`);
                              }}
                              className="text-xs bg-nerva-light hover:bg-nerva-royal/10 text-nerva-royal px-3 py-1.5 rounded-nerva-sm font-semibold transition-all border border-nerva-royal/10 hover:border-nerva-royal/20"
                            >
                              Detail
                            </button>
                            <button
                              onClick={() => {
                                if (selectedPerformance.startsWith('Excellent')) {
                                  toast.success(`Apresiasi performa berhasil dikirim ke ${mhs.nama}! 🌟`);
                                } else if (selectedPerformance.startsWith('Baik')) {
                                  toast.success(`Pesan motivasi berhasil dikirim ke ${mhs.nama}! 💬`);
                                } else {
                                  toast.success(`Tugas intervensi & remedial berhasil dikirim ke ${mhs.nama}! 🚨`);
                                }
                              }}
                              className={`text-xs text-white px-3 py-1.5 rounded-nerva-sm font-semibold transition-all shadow-sm active:scale-95 ${
                                selectedPerformance.startsWith('Excellent') ? 'bg-nerva-green hover:bg-green-600' :
                                selectedPerformance.startsWith('Baik') ? 'bg-nerva-royal hover:bg-nerva-blue' : 'bg-nerva-red hover:bg-red-600'
                              }`}
                            >
                              {selectedPerformance.startsWith('Excellent') ? 'Apresiasi' :
                               selectedPerformance.startsWith('Baik') ? 'Motivasi' : 'Remedial'}
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 bg-nerva-gray border-t border-nerva-light text-right">
                <button
                  onClick={() => setSelectedPerformance(null)}
                  className="px-4 py-2 bg-white border border-nerva-light rounded-nerva-sm text-xs font-semibold text-nerva-darkgray hover:text-nerva-navy hover:bg-nerva-light transition-all"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HomeDosen;
