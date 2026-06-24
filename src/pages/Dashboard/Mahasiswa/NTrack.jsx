import { useAuthStore } from '../../../store/authStore';
import { useProgressStore } from '../../../store/progressStore';
import { useGradeStore } from '../../../store/gradeStore';
import { exportPerformaPDF } from '../../../utils/exportPDF';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import ProgressBar from '../../../components/shared/ProgressBar';
import { getSkorLabel } from '../../../utils/helpers';
import { HiDownload } from 'react-icons/hi';
import toast from 'react-hot-toast';

const NTrack = () => {
  const { user } = useAuthStore();
  const { sessionHistory = [], progressFitur = {} } = useProgressStore() || {};
  const { competencyScores = {} } = useGradeStore() || {};

  const radarData = [
    { subject: 'Akurasi', value: competencyScores.proceduralSkills || 0, fullMark: 100 },
    { subject: 'Kecepatan', value: competencyScores.emergencyDecision || 0, fullMark: 100 },
    { subject: 'Patient Safety', value: competencyScores.patientSafety || 0, fullMark: 100 },
    { subject: 'Clinical Reasoning', value: competencyScores.clinicalReasoning || 0, fullMark: 100 },
    { subject: 'Komunikasi', value: competencyScores.communication || 0, fullMark: 100 },
  ];

  const progressData = [
    { nama: "N-DC", progress: progressFitur.ndc || 0, selesai: (progressFitur.ndc || 0) >= 100 ? 4 : 2, total: 4 },
    { nama: "N-Labs", progress: progressFitur.nlabs || 0, selesai: Math.round((progressFitur.nlabs || 0) / 6.25), total: 16 },
    { nama: "N-Sync", progress: progressFitur.nsync || 0, selesai: (progressFitur.nsync || 0) > 0 ? 2 : 1, total: 2 },
    { nama: "N-Smart", progress: progressFitur.nsmart || 0, selesai: (progressFitur.nsmart || 0) > 0 ? 3 : 1, total: 3 },
    { nama: "N-Rush", progress: progressFitur.nrush || 0, selesai: (progressFitur.nrush || 0) > 0 ? 3 : 0, total: 3 },
  ];

  const performaDinamis = {
    radar: {
      akurasi: competencyScores.proceduralSkills || 0,
      kecepatan: competencyScores.emergencyDecision || 0,
      patientSafety: competencyScores.patientSafety || 0,
      clinicalReasoning: competencyScores.clinicalReasoning || 0,
      komunikasi: competencyScores.communication || 0,
    },
    progressFitur: progressData,
    riwayatSesi: sessionHistory
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">📊 N-Track — Performance Analytics</h1>
          <p className="section-subtitle">Pantau perkembangan kompetensi klinis kamu secara real-time</p>
        </div>
        <button onClick={() => { exportPerformaPDF(user, performaDinamis); toast.success('PDF berhasil di-export!'); }}
          className="btn-primary flex items-center gap-2">
          <HiDownload /> Export PDF
        </button>
      </div>

      {/* User Info */}
      <div className="card flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-nerva-royal to-nerva-teal 
                        flex items-center justify-center text-white text-xl font-bold">
          {user?.nama?.charAt(0) || 'U'}
        </div>
        <div>
          <h2 className="text-lg font-bold text-nerva-navy">{user?.nama}</h2>
          <p className="text-sm text-nerva-darkgray">{user?.nim} • {user?.institusi}</p>
        </div>
      </div>

      {/* Radar Chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="text-lg font-bold text-nerva-navy mb-4">🎯 Radar Kompetensi</h2>
        <div className="w-full" style={{ height: 350 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#E8F4FD" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#8A9BB0' }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#8A9BB0' }} />
              <Radar name="Kompetensi" dataKey="value" stroke="#1E5FBB" fill="#1E5FBB" fillOpacity={0.3} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-4 justify-center mt-4">
          {radarData.map((d) => (
            <div key={d.subject} className="text-center">
              <p className="text-xs text-nerva-darkgray">{d.subject}</p>
              <p className={`font-bold ${getSkorLabel(d.value).color}`}>{d.value}%</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Progress Per Fitur */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
        <h2 className="text-lg font-bold text-nerva-navy mb-4">📈 Progress Per Fitur</h2>
        <div className="space-y-4">
          {progressData.map((f) => (
            <div key={f.nama} className="flex items-center gap-4">
              <span className="w-20 text-sm font-semibold text-nerva-navy">{f.nama}</span>
              <div className="flex-1">
                <ProgressBar progress={f.progress} showPercentage={false} size="md" 
                  color={f.progress >= 80 ? 'green' : f.progress >= 50 ? 'default' : 'yellow'} />
              </div>
              <span className="text-sm font-semibold text-nerva-royal w-12 text-right">{f.progress}%</span>
              <span className="text-xs text-nerva-darkgray w-16 text-right">{f.selesai}/{f.total}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Riwayat Sesi */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
        <h2 className="text-lg font-bold text-nerva-navy mb-4">📝 Riwayat Sesi</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-nerva-light">
                <th className="text-left py-3 text-xs text-nerva-darkgray font-semibold uppercase">Fitur</th>
                <th className="text-left py-3 text-xs text-nerva-darkgray font-semibold uppercase">Judul</th>
                <th className="text-center py-3 text-xs text-nerva-darkgray font-semibold uppercase">Skor</th>
                <th className="text-right py-3 text-xs text-nerva-darkgray font-semibold uppercase">Waktu</th>
                <th className="text-right py-3 text-xs text-nerva-darkgray font-semibold uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {sessionHistory.map((sesi) => (
                <tr key={sesi.id} className="border-b border-nerva-light/50 hover:bg-nerva-gray transition-colors">
                  <td className="py-3">
                    <span className="bg-nerva-light text-nerva-royal px-2 py-1 rounded-full text-xs font-semibold">
                      {sesi.fitur}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-nerva-navy font-medium">{sesi.judul}</td>
                  <td className="py-3 text-center">
                    {sesi.skor !== null ? (
                      <span className={`font-bold ${getSkorLabel(sesi.skor).color}`}>{sesi.skor}%</span>
                    ) : (
                      <span className="text-nerva-darkgray text-sm">—</span>
                    )}
                  </td>
                  <td className="py-3 text-right text-sm text-nerva-darkgray">{sesi.waktu}</td>
                  <td className="py-3 text-right">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium
                                     ${sesi.status === 'selesai' ? 'bg-green-100 text-nerva-green' : 'bg-blue-100 text-nerva-royal'}`}>
                      {sesi.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default NTrack;
