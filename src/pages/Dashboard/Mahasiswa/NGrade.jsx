import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiAcademicCap, HiChartBar, HiClipboardCheck, HiTrendingUp } from 'react-icons/hi';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer } from 'recharts';
import { useGradeStore } from '../../../store/gradeStore';
import { useAuthStore } from '../../../store/authStore';
import { competencyAreas, benchmarks } from '../../../data/mockAssessment';
import CertificateModal from '../../../components/shared/CertificateModal';

const NGrade = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { competencyScores = {}, assessmentHistory = [], certificateEligible = false } = useGradeStore() || {};
  const [isCertOpen, setIsCertOpen] = useState(false);

  const avgScore = Math.round(Object.values(competencyScores || {}).reduce((s, v) => s + v, 0) / 7);
  const lastAssessment = assessmentHistory[assessmentHistory.length - 1];

  // Radar chart data
  const radarData = competencyAreas.map(area => ({
    area: area.nama.length > 18 ? area.nama.substring(0, 18) + '...' : area.nama,
    Anda: competencyScores[area.id] || 0,
    Benchmark: benchmarks.institusi,
  }));

  const getStatusLabel = (score) => {
    if (score >= 80) return { label: 'Kompeten', color: 'text-green-400', bg: 'bg-green-500/10' };
    if (score >= 60) return { label: 'Berkembang', color: 'text-yellow-400', bg: 'bg-yellow-500/10' };
    return { label: 'Perlu Peningkatan', color: 'text-red-400', bg: 'bg-red-500/10' };
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="section-title flex items-center gap-2">
          <HiAcademicCap className="text-nerva-teal" /> N-Grade
        </h1>
        <p className="section-subtitle">Sistem Penilaian Kompetensi Terintegrasi — Ukur kesiapan klinis Anda berdasarkan 7 area kompetensi keperawatan.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Overall Score */}
        <div className="card p-5">
          <div className="flex items-center gap-4">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold border-4 ${
              avgScore >= 80 ? 'border-green-500/50 text-green-400' : avgScore >= 60 ? 'border-yellow-500/50 text-yellow-400' : 'border-red-500/50 text-red-400'
            }`}>
              {avgScore}
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">Skor Kompetensi</h3>
              <p className="text-xs text-nerva-darkgray">
                {avgScore >= 80 ? '🎯 Di atas standar nasional' : avgScore >= 60 ? '📈 Mendekati standar' : '⚠️ Di bawah standar'}
              </p>
              {lastAssessment && (
                <p className="text-[10px] text-nerva-darkgray mt-1">
                  Terakhir: {lastAssessment.tanggal} • Durasi: {lastAssessment.durasi} menit
                </p>
              )}
              <div className="flex items-center gap-3 mt-2 text-[10px]">
                <span className="text-nerva-darkgray">Benchmark Nasional: <span className="text-white font-bold">{benchmarks.nasional}</span></span>
                <span className="text-nerva-darkgray">Institusi: <span className="text-white font-bold">{benchmarks.institusi}</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Certificate Status */}
        <div className={`card p-5 border ${certificateEligible ? 'border-green-500/30' : 'border-nerva-blue/20'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
              certificateEligible ? 'bg-green-500/20' : 'bg-nerva-blue/10'
            }`}>
              {certificateEligible ? '🏅' : '📜'}
            </div>
            <div>
              <h3 className="text-white font-bold">Sertifikat Kompetensi</h3>
              <p className={`text-xs ${certificateEligible ? 'text-green-400' : 'text-nerva-darkgray'}`}>
                {certificateEligible ? '✅ Eligible — Semua area ≥ 70' : `⏳ ${Object.values(competencyScores || {}).filter(s => s >= 70).length}/7 area tercapai`}
              </p>
            </div>
          </div>
          {!certificateEligible && (
            <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-1.5 mt-3 overflow-hidden">
              <div className="bg-nerva-teal h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${(Object.values(competencyScores || {}).filter(s => s >= 70).length / 7) * 100}%` }} />
            </div>
          )}
        </div>
      </div>

      {/* Radar Chart */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <HiChartBar className="text-nerva-teal" /> Peta Kompetensi
        </h3>
        <div className="w-full h-72">
          <ResponsiveContainer>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1A3A6E" />
              <PolarAngleAxis dataKey="area" tick={{ fontSize: 9, fill: '#8896A6' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: '#8896A6' }} />
              <Radar name="Skor Anda" dataKey="Anda" stroke="#0ABFBC" fill="#0ABFBC" fillOpacity={0.3} />
              <Radar name="Benchmark" dataKey="Benchmark" stroke="#1E5FBB" fill="#1E5FBB" fillOpacity={0.1} strokeDasharray="5 5" />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Competency Area Cards */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <HiClipboardCheck className="text-nerva-teal" /> Detail Per Area Kompetensi
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {competencyAreas.map((area, idx) => {
            const score = competencyScores[area.id] || 0;
            const status = getStatusLabel(score);
            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="card p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{area.icon}</span>
                    <div>
                      <h4 className="text-xs font-bold text-white">{area.nama}</h4>
                      <p className="text-[10px] text-nerva-darkgray">{area.deskripsi}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex-1">
                    <div className="w-full bg-nerva-blue/20 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full ${score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${score}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.05 }}
                      />
                    </div>
                  </div>
                  <span className={`text-sm font-bold ml-3 ${status.color}`}>{score}</span>
                </div>
                <span className={`text-[10px] font-medium mt-1 inline-block px-2 py-0.5 rounded-full ${status.bg} ${status.color}`}>
                  {status.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Assessment History */}
      {assessmentHistory.length > 0 && (
        <div className="card p-5">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <HiTrendingUp className="text-nerva-teal" /> Riwayat Assessment
          </h3>
          <div className="space-y-2">
            {assessmentHistory.slice(-5).reverse().map((h, i) => (
              <div key={h.id} className="flex items-center justify-between py-2 border-b border-nerva-blue/10 last:border-0">
                <div>
                  <p className="text-xs text-white font-medium">{h.tanggal}</p>
                  <p className="text-[10px] text-nerva-darkgray">Durasi: {h.durasi} menit</p>
                </div>
                <div className={`text-sm font-bold ${h.skorTotal >= 80 ? 'text-green-400' : h.skorTotal >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {h.skorTotal}/100
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="flex gap-3">
        <button onClick={() => navigate('/dashboard/ngrade/assessment')}
          className="flex-1 btn-primary py-3 text-sm font-semibold">
          📝 Mulai Assessment
        </button>
        {certificateEligible && (
          <button onClick={() => setIsCertOpen(true)} className="flex-1 btn-teal py-3 text-sm font-semibold">
            🏅 Lihat Sertifikat
          </button>
        )}
      </div>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isCertOpen}
        onClose={() => setIsCertOpen(false)}
        studentData={user}
        avgScore={avgScore}
      />
    </motion.div>
  );
};

export default NGrade;
