import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowLeft } from 'react-icons/hi';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { useGradeStore } from '../../../store/gradeStore';
import { useGamificationStore } from '../../../store/gamificationStore';
import { competencyAreas, benchmarks } from '../../../data/mockAssessment';

const NGradeHasil = () => {
  const navigate = useNavigate();
  const { competencyScores = {}, getLatestResult } = useGradeStore() || {};
  const { addXP, checkBadges } = useGamificationStore() || {};
  const [xpAwarded, setXpAwarded] = useState(false);
  const result = getLatestResult ? getLatestResult() : null;

  const avgScore = result ? result.skorTotal : Math.round(Object.values(competencyScores || {}).reduce((s, v) => s + v, 0) / 7);
  const scores = result ? result.skorPerArea : (competencyScores || {});

  // Award XP
  useEffect(() => {
    if (!xpAwarded && result) {
      setXpAwarded(true);
      const xp = Math.round(35 * (avgScore / 100));
      if (xp > 0) {
        addXP(xp, 'N-Grade Assessment');
        toast.success(`+${xp} XP dari Assessment!`);
      }
      checkBadges();
      if (avgScore >= 80) {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
      }
    }
  }, [result]);

  const radarData = competencyAreas.map(area => ({
    area: area.icon,
    Skor: scores[area.id] || 0,
    Target: 70,
  }));

  // Sort areas by score
  const sortedAreas = [...competencyAreas].sort((a, b) => (scores[b.id] || 0) - (scores[a.id] || 0));
  const strengths = sortedAreas.slice(0, 3);
  const improvements = sortedAreas.slice(-3).reverse();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto space-y-6">
      <button onClick={() => navigate('/dashboard/ngrade')} className="flex items-center gap-2 text-nerva-darkgray hover:text-white text-sm">
        <HiArrowLeft /> Kembali ke N-Grade
      </button>

      {/* Hero Score */}
      <div className="text-center card p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className={`w-28 h-28 mx-auto rounded-full flex items-center justify-center text-3xl font-bold border-4 ${
            avgScore >= 80 ? 'border-green-500/50 text-green-400 bg-green-500/10' :
            avgScore >= 60 ? 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10' :
            'border-red-500/50 text-red-400 bg-red-500/10'
          }`}
        >
          {avgScore}
        </motion.div>
        <h2 className="text-xl font-bold text-white mt-3">
          {avgScore >= 80 ? '🎉 Excellent!' : avgScore >= 60 ? '👍 Good Job!' : '💪 Keep Trying!'}
        </h2>
        <p className="text-xs text-nerva-darkgray mt-1">
          {result ? `Durasi: ${result.durasi} menit • ${result.tanggal}` : 'Hasil Assessment Kompetensi'}
        </p>
        <p className="text-xs mt-2">
          <span className="text-nerva-darkgray">Benchmark Nasional: </span>
          <span className={avgScore >= benchmarks.nasional ? 'text-green-400' : 'text-red-400'}>
            {avgScore >= benchmarks.nasional ? '✅' : '❌'} {benchmarks.nasional}
          </span>
        </p>
      </div>

      {/* Radar */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-white mb-3">📊 Peta Kompetensi</h3>
        <div className="w-full h-56">
          <ResponsiveContainer>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1A3A6E" />
              <PolarAngleAxis dataKey="area" tick={{ fontSize: 14 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
              <Radar name="Skor" dataKey="Skor" stroke="#0ABFBC" fill="#0ABFBC" fillOpacity={0.3} />
              <Radar name="Target" dataKey="Target" stroke="#f59e0b" fill="transparent" strokeDasharray="4 4" />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-white mb-3">📋 Skor Per Area</h3>
        <div className="space-y-3">
          {competencyAreas.map(area => {
            const score = scores[area.id] || 0;
            return (
              <div key={area.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-white flex items-center gap-1.5">
                    {area.icon} {area.nama}
                  </span>
                  <span className={`text-xs font-bold ${score >= 80 ? 'text-green-400' : score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {score}
                  </span>
                </div>
                <div className="w-full bg-nerva-blue/20 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Strengths & Improvements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-4">
          <h3 className="text-sm font-bold text-green-400 mb-3">✅ Kekuatan</h3>
          {strengths.map(area => (
            <div key={area.id} className="flex items-center gap-2 py-1.5">
              <span>{area.icon}</span>
              <div className="flex-1">
                <p className="text-xs text-white">{area.nama}</p>
                <p className="text-[10px] text-nerva-darkgray">{scores[area.id]} — {scores[area.id] >= 80 ? 'Kompeten' : 'Berkembang'}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="card p-4">
          <h3 className="text-sm font-bold text-yellow-400 mb-3">⚠️ Perlu Ditingkatkan</h3>
          {improvements.map(area => (
            <div key={area.id} className="flex items-center gap-2 py-1.5">
              <span>{area.icon}</span>
              <div className="flex-1">
                <p className="text-xs text-white">{area.nama}</p>
                <p className="text-[10px] text-nerva-darkgray">{scores[area.id]} — perlu latihan lebih</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="card p-5 border border-purple-500/20">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">🤖 Rekomendasi AI</h3>
        <div className="space-y-3 text-xs text-gray-300">
          <p>Berdasarkan analisis performa Anda, berikut rekomendasi pembelajaran yang dipersonalisasi:</p>
          <div className="space-y-2">
            {improvements.map((area, i) => (
              <div key={area.id} className="flex items-start gap-2 bg-nerva-blue/10 rounded-lg p-3 border border-nerva-blue/20">
                <span className="text-sm">{['1️⃣', '2️⃣', '3️⃣'][i]}</span>
                <div>
                  <p className="text-white font-medium">Tingkatkan {area.nama}</p>
                  <p className="text-nerva-darkgray text-[10px] mt-0.5">
                    {area.id === 'communication' && 'Latih komunikasi SBAR di fitur N-Rush dan N-Sync. Pelajari materi komunikasi terapeutik di N-Labs.'}
                    {area.id === 'digitalLiteracy' && 'Selesaikan modul literasi digital di N-DC. Fokus pada validasi informasi medis dan keamanan data.'}
                    {area.id === 'emergencyDecision' && 'Ulangi simulasi N-Rush untuk meningkatkan kecepatan pengambilan keputusan. Review kasus emergensi di N-Smart.'}
                    {area.id === 'clinicalReasoning' && 'Kerjakan lebih banyak kasus klinis di N-Smart. Pelajari algoritma klinis di N-Labs.'}
                    {area.id === 'patientSafety' && 'Review SOP patient safety di N-Labs. Latih prinsip 5 Benar Obat di simulasi N-Rush.'}
                    {area.id === 'proceduralSkills' && 'Latih prosedur klinis di N-Smart dan N-Labs. Ulangi SOP step-by-step.'}
                    {area.id === 'ethics' && 'Pelajari kasus etika klinis di N-Labs. Diskusikan dilema etis melalui skenario N-Smart.'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button onClick={() => navigate('/dashboard/ngrade/assessment')}
          className="flex-1 btn-secondary py-3 text-sm">🔄 Ulangi Assessment</button>
        <button onClick={() => navigate('/dashboard/ngrade')}
          className="flex-1 btn-primary py-3 text-sm">📊 Kembali ke N-Grade</button>
      </div>
    </motion.div>
  );
};

export default NGradeHasil;
