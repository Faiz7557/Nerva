import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dataMahasiswaDosen } from '../../../data/mockPerforma';
import { useProgressStore } from '../../../store/progressStore';
import { useGradeStore } from '../../../store/gradeStore';
import { exportPerformaPDF } from '../../../utils/exportPDF';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiTrendingUp, HiTrendingDown, HiMinus, HiMail } from 'react-icons/hi';
import ProgressBar from '../../../components/shared/ProgressBar';
import Badge from '../../../components/shared/Badge';
import toast from 'react-hot-toast';
import CertificateModal from '../../../components/shared/CertificateModal';

const DetailMahasiswa = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isCertOpen, setIsCertOpen] = useState(false);

  const progressStore = useProgressStore();
  const gradeStore = useGradeStore();
  const competencyScores = gradeStore?.competencyScores || {};

  let mhs = dataMahasiswaDosen.find(m => m.id === id);

  if (mhs && mhs.id === 'm001') {
    const liveAkurasi = competencyScores.proceduralSkills || 0;
    const liveSafety = competencyScores.patientSafety || 0;
    const status = (liveAkurasi < 60 || liveSafety < 60) ? 'perlu_perhatian' : 'aktif';
    
    // Map progressFitur to the shape used in DetailMahasiswa
    const progressFitur = progressStore?.progressFitur || {};
    const progressFiturMapped = [
      { nama: "N-DC", progress: progressFitur.ndc || 0, selesai: (progressFitur.ndc || 0) >= 100 ? 4 : 2, total: 4 },
      { nama: "N-Labs", progress: progressFitur.nlabs || 0, selesai: Math.round((progressFitur.nlabs || 0) / 6.25), total: 16 },
      { nama: "N-Sync", progress: progressFitur.nsync || 0, selesai: (progressFitur.nsync || 0) > 0 ? 2 : 1, total: 2 },
      { nama: "N-Smart", progress: progressFitur.nsmart || 0, selesai: (progressFitur.nsmart || 0) > 0 ? 3 : 1, total: 3 },
      { nama: "N-Rush", progress: progressFitur.nrush || 0, selesai: (progressFitur.nrush || 0) > 0 ? 3 : 0, total: 3 },
    ];

    mhs = {
      ...mhs,
      akurasi: liveAkurasi,
      patientSafety: liveSafety,
      status,
      radar: {
        akurasi: liveAkurasi,
        kecepatan: competencyScores.emergencyDecision || 0,
        patientSafety: liveSafety,
        clinicalReasoning: competencyScores.clinicalReasoning || 0,
        komunikasi: competencyScores.communication || 0,
      },
      progressFitur: progressFiturMapped,
      riwayatSesi: progressStore.sessionHistory
    };
  }

  const isEligible = mhs?.id === 'm001'
    ? gradeStore.certificateEligible
    : mhs
      ? Object.values(mhs.radar).every(s => s >= 70)
      : false;

  if (!mhs) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">👨‍🎓</p>
        <p className="text-nerva-darkgray text-lg">Mahasiswa tidak ditemukan</p>
        <button onClick={() => navigate('/dosen/ntrack')} className="btn-primary mt-4">Kembali ke N-Track</button>
      </div>
    );
  }

  const trendIcons = {
    naik: <HiTrendingUp className="text-nerva-green" />,
    turun: <HiTrendingDown className="text-nerva-red" />,
    stabil: <HiMinus className="text-nerva-darkgray" />,
  };

  const radarKeys = ['akurasi', 'kecepatan', 'patientSafety', 'clinicalReasoning', 'komunikasi'];
  const radarLabels = {
    akurasi: 'Akurasi',
    kecepatan: 'Kecepatan',
    patientSafety: 'Patient Safety',
    clinicalReasoning: 'Clinical Reasoning',
    komunikasi: 'Komunikasi',
  };

  // Generate SVG radar chart points
  const cx = 120, cy = 120, r = 90;
  const getPoint = (index, value) => {
    const angle = (Math.PI * 2 * index) / radarKeys.length - Math.PI / 2;
    const dist = (value / 100) * r;
    return {
      x: cx + dist * Math.cos(angle),
      y: cy + dist * Math.sin(angle),
    };
  };

  const radarPoints = radarKeys.map((key, i) => getPoint(i, mhs.radar[key]));
  const radarPath = radarPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <button onClick={() => navigate('/dosen/ntrack')}
        className="flex items-center gap-2 text-nerva-darkgray hover:text-nerva-royal transition-colors font-medium">
        <HiArrowLeft /> Kembali ke N-Track
      </button>

      {/* Student Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-nerva-royal to-nerva-teal 
                          flex items-center justify-center text-white text-3xl font-bold shadow-nerva flex-shrink-0">
            {mhs.nama.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
              <div>
                <h1 className="text-2xl font-bold text-nerva-navy">{mhs.nama}</h1>
                <p className="text-sm text-nerva-darkgray">{mhs.nim} • {mhs.institusi}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge tipe={mhs.status === 'aktif' ? 'hijau' : 'merah'}
                  teks={mhs.status === 'aktif' ? 'Aktif' : 'Perlu Perhatian'} />
                <div className="flex items-center gap-1 text-sm">
                  {trendIcons[mhs.trend]}
                  <span className="text-nerva-darkgray capitalize">{mhs.trend}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-nerva-darkgray">
              <span className="flex items-center gap-1"><HiMail className="text-nerva-royal" /> {mhs.email}</span>
              <span>Last active: {mhs.lastActive}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Akurasi', value: `${mhs.akurasi}%`, color: mhs.akurasi >= 80 ? 'text-nerva-green' : mhs.akurasi >= 60 ? 'text-nerva-yellow' : 'text-nerva-red', icon: '🎯' },
          { label: 'Patient Safety', value: `${mhs.patientSafety}%`, color: mhs.patientSafety >= 80 ? 'text-nerva-green' : mhs.patientSafety >= 60 ? 'text-nerva-yellow' : 'text-nerva-red', icon: '🛡️' },
          { label: 'Sesi Selesai', value: `${mhs.riwayatSesi?.filter(s => s.status === 'selesai').length || 0}`, color: 'text-nerva-royal', icon: '📋' },
          { label: 'Avg Skor', value: `${Math.round(mhs.riwayatSesi?.filter(s => s.skor).reduce((a, s) => a + s.skor, 0) / (mhs.riwayatSesi?.filter(s => s.skor).length || 1))}%`, color: 'text-nerva-royal', icon: '📊' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="card text-center">
            <span className="text-2xl block mb-1">{stat.icon}</span>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-nerva-darkgray">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
          <h2 className="text-lg font-bold text-nerva-navy mb-4">🎯 Kompetensi Radar</h2>
          <div className="flex justify-center">
            <svg viewBox="0 0 240 240" className="w-full max-w-[260px]">
              {/* Grid circles */}
              {[20, 40, 60, 80, 100].map(v => {
                const gridPoints = radarKeys.map((_, i) => getPoint(i, v));
                const gridPath = gridPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
                return <path key={v} d={gridPath} fill="none" stroke="#E5E7EB" strokeWidth="0.5" />;
              })}
              {/* Axis lines */}
              {radarKeys.map((_, i) => {
                const p = getPoint(i, 100);
                return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#E5E7EB" strokeWidth="0.5" />;
              })}
              {/* Data area */}
              <path d={radarPath} fill="rgba(59, 130, 246, 0.2)" stroke="#3B82F6" strokeWidth="2" />
              {/* Data points */}
              {radarPoints.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="4" fill="#3B82F6" stroke="white" strokeWidth="2" />
              ))}
              {/* Labels */}
              {radarKeys.map((key, i) => {
                const p = getPoint(i, 115);
                return (
                  <text key={key} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
                    fontSize="8" fill="#6B7280" fontWeight="500">
                    {radarLabels[key]}
                  </text>
                );
              })}
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {radarKeys.map(key => (
              <div key={key} className="flex items-center justify-between text-sm">
                <span className="text-nerva-darkgray">{radarLabels[key]}</span>
                <span className={`font-bold ${mhs.radar[key] >= 80 ? 'text-nerva-green' : mhs.radar[key] >= 60 ? 'text-nerva-yellow' : 'text-nerva-red'}`}>
                  {mhs.radar[key]}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Progress per fitur */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card">
          <h2 className="text-lg font-bold text-nerva-navy mb-4">📈 Progress per Fitur</h2>
          <div className="space-y-4">
            {mhs.progressFitur?.map(fitur => (
              <div key={fitur.nama}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-nerva-navy">{fitur.nama}</span>
                  <span className="text-xs text-nerva-darkgray">{fitur.selesai}/{fitur.total}</span>
                </div>
                <ProgressBar progress={fitur.progress} showPercentage={false} size="sm" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Session History */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
        <h2 className="text-lg font-bold text-nerva-navy mb-4">📋 Riwayat Sesi</h2>
        <div className="space-y-3">
          {mhs.riwayatSesi?.map((sesi, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-nerva-gray rounded-nerva-sm">
              <div className="flex items-center gap-4">
                <span className="text-2xl">
                  {sesi.fitur === 'N-Case' ? '🏥' : sesi.fitur === 'N-Rush' ? '🔥' : sesi.fitur === 'N-Smart' ? '⚡' : sesi.fitur === 'N-Labs' ? '📚' : '🗺️'}
                </span>
                <div>
                  <p className="font-semibold text-nerva-navy text-sm">{sesi.judul}</p>
                  <p className="text-xs text-nerva-darkgray">{sesi.fitur} • {sesi.waktu}</p>
                </div>
              </div>
              <div className="text-right">
                {sesi.skor ? (
                  <span className={`font-bold text-lg ${sesi.skor >= 80 ? 'text-nerva-green' : sesi.skor >= 60 ? 'text-nerva-yellow' : 'text-nerva-red'}`}>
                    {sesi.skor}%
                  </span>
                ) : (
                  <span className="text-xs bg-nerva-light text-nerva-royal px-2 py-1 rounded-full">Dibaca</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Instructor Notes */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className={`card border-l-4 ${mhs.status === 'aktif' ? 'border-nerva-green' : 'border-nerva-red'}`}>
        <h2 className="text-lg font-bold text-nerva-navy mb-2">📝 Catatan Dosen</h2>
        <p className="text-nerva-darkgray text-sm leading-relaxed">{mhs.catatan}</p>
      </motion.div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4">
        <button onClick={() => toast.success(`Pesan berhasil dikirim ke ${mhs.nama}!`)} className="btn-primary flex items-center gap-2">
          <HiMail /> Kirim Pesan
        </button>
        <button 
          onClick={() => {
            const userObj = { nama: mhs.nama, nim: mhs.nim, institusi: mhs.institusi };
            exportPerformaPDF(userObj, mhs);
            toast.success(`Laporan ${mhs.nama} berhasil di-export!`);
          }} 
          className="btn-secondary flex items-center gap-2"
        >
          📊 Export Laporan
        </button>
        {isEligible && (
          <button onClick={() => setIsCertOpen(true)} className="btn-teal flex items-center gap-1.5">
            🏅 Lihat Sertifikat & Blockchain
          </button>
        )}
        <button onClick={() => navigate('/dosen/ntrack')} className="btn-teal">
          ← Kembali ke Daftar
        </button>
      </div>

      {/* Certificate Modal */}
      {mhs && (
        <CertificateModal
          isOpen={isCertOpen}
          onClose={() => setIsCertOpen(false)}
          studentData={mhs}
          avgScore={
            mhs.id === 'm001'
              ? Math.round(Object.values(gradeStore?.competencyScores || {}).reduce((s, v) => s + v, 0) / 7)
              : Math.round(Object.values(mhs.radar).reduce((s, v) => s + v, 0) / 5)
          }
        />
      )}
    </div>
  );
};

export default DetailMahasiswa;
