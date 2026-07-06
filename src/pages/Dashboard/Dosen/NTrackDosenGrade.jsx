import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { HiArrowLeft, HiAcademicCap, HiChevronDown, HiChevronUp, HiDownload } from 'react-icons/hi';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer } from 'recharts';
import { dataMahasiswaDosen } from '../../../data/mockPerforma';
import { competencyAreas, benchmarks } from '../../../data/mockAssessment';
import { useState } from 'react';
import { useGradeStore } from '../../../store/gradeStore';
import { useAuthStore } from '../../../store/authStore';
import { exportRekapKelulusanPDF } from '../../../utils/exportPDF';
import toast from 'react-hot-toast';

// Mock competency data per student
const generateStudentCompetency = (akurasi) => {
  const base = akurasi;
  return competencyAreas.reduce((acc, area) => {
    acc[area.id] = Math.min(100, Math.max(30, base + Math.floor(Math.random() * 20 - 10)));
    return acc;
  }, {});
};

const NTrackDosenGrade = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [sortBy, setSortBy] = useState('avgScore');
  const [sortDir, setSortDir] = useState('desc');

  const gradeStore = useGradeStore();
  const competencyScores = gradeStore?.competencyScores || {};
  const certificateEligible = gradeStore?.certificateEligible || false;

  // Generate mock competency data for each student
  const students = dataMahasiswaDosen.map(m => {
    if (m.id === 'm001') {
      const competency = {
        clinicalReasoning: competencyScores.clinicalReasoning || 0,
        emergencyDecision: competencyScores.emergencyDecision || 0,
        patientSafety: competencyScores.patientSafety || 0,
        communication: competencyScores.communication || 0,
        proceduralSkills: competencyScores.proceduralSkills || 0,
        digitalLiteracy: competencyScores.digitalLiteracy || 0,
        ethics: competencyScores.ethics || 0,
      };
      const avgScore = Math.round(Object.values(competency).reduce((s, v) => s + v, 0) / 7);
      const eligible = certificateEligible;
      return { ...m, competency, avgScore, eligible };
    }
    const competency = generateStudentCompetency(m.akurasi);
    const avgScore = Math.round(Object.values(competency).reduce((s, v) => s + v, 0) / 7);
    const eligible = Object.values(competency).every(s => s >= 70);
    return { ...m, competency, avgScore, eligible };
  });

  // Class average
  const classAvg = {};
  competencyAreas.forEach(area => {
    classAvg[area.id] = Math.round(students.reduce((s, st) => s + st.competency[area.id], 0) / students.length);
  });

  const radarData = competencyAreas.map(area => ({
    area: area.nama.length > 15 ? area.nama.substring(0, 15) + '...' : area.nama,
    'Rata-rata Kelas': classAvg[area.id],
    Benchmark: benchmarks.institusi,
  }));

  // Sort
  const toggleSort = (field) => {
    if (sortBy === field) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setSortDir('desc'); }
  };

  const sorted = [...students].sort((a, b) => {
    const mul = sortDir === 'asc' ? 1 : -1;
    return (a[sortBy] - b[sortBy]) * mul;
  });

  const eligibleCount = students.filter(s => s.eligible).length;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/dosen/home')} className="flex items-center gap-2 text-nerva-darkgray hover:text-nerva-royal transition-colors text-sm font-medium">
          <HiArrowLeft /> Kembali
        </button>
        <button 
          onClick={() => {
            exportRekapKelulusanPDF(user?.nama || 'Dosen', students);
            toast.success('Rekap kelulusan berhasil diexport!');
          }} 
          className="btn-primary flex items-center gap-2 text-xs font-semibold py-2 px-4"
        >
          <HiDownload /> Export Kelulusan
        </button>
      </div>

      <div>
        <h1 className="section-title flex items-center gap-2">
          <HiAcademicCap className="text-nerva-teal" /> N-Grade Recap — Kompetensi Kelas
        </h1>
        <p className="section-subtitle">Rekapitulasi skor kompetensi seluruh mahasiswa di 7 area keperawatan.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-nerva-navy">{students.length}</p>
          <p className="text-xs text-nerva-darkgray mt-1">Total Mahasiswa</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-nerva-teal">
            {Math.round(students.reduce((s, st) => s + st.avgScore, 0) / students.length)}
          </p>
          <p className="text-xs text-nerva-darkgray mt-1">Rata-rata Kelas</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-nerva-green">{eligibleCount}</p>
          <p className="text-xs text-nerva-darkgray mt-1">Eligible Sertifikat</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-nerva-red">{students.length - eligibleCount}</p>
          <p className="text-xs text-nerva-darkgray mt-1">Belum Eligible</p>
        </div>
      </div>

      {/* Class Radar */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-nerva-navy mb-3">📊 Peta Kompetensi Kelas (Rata-rata)</h3>
        <div className="w-full h-64">
          <ResponsiveContainer>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="area" tick={{ fontSize: 9, fill: '#8896A6' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: '#8896A6' }} />
              <Radar name="Rata-rata Kelas" dataKey="Rata-rata Kelas" stroke="#0ABFBC" fill="#0ABFBC" fillOpacity={0.3} />
              <Radar name="Benchmark" dataKey="Benchmark" stroke="#1E5FBB" fill="transparent" strokeDasharray="5 5" />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Student Table */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-nerva-navy mb-3">📋 Skor Per Mahasiswa</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-nerva-light">
                <th className="text-left py-2 px-2 text-nerva-darkgray font-medium">Nama</th>
                <th className="text-center py-2 px-1 text-nerva-darkgray font-medium cursor-pointer hover:text-nerva-navy"
                  onClick={() => toggleSort('avgScore')}>
                  <span className="flex items-center justify-center gap-0.5">
                    Skor {sortBy === 'avgScore' && (sortDir === 'desc' ? <HiChevronDown /> : <HiChevronUp />)}
                  </span>
                </th>
                {competencyAreas.map(area => (
                  <th key={area.id} className="text-center py-2 px-1 text-nerva-darkgray font-medium" title={area.nama}>
                    {area.icon}
                  </th>
                ))}
                <th className="text-center py-2 px-1 text-nerva-darkgray font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map(st => (
                <tr key={st.id} className="border-b border-nerva-light/50 hover:bg-nerva-gray cursor-pointer"
                  onClick={() => navigate(`/dosen/mahasiswa/${st.id}`)}>
                  <td className="py-2.5 px-2 text-nerva-navy font-semibold">{st.nama}</td>
                  <td className="py-2.5 px-1 text-center font-bold">
                    <span className={`${st.avgScore >= 80 ? 'text-nerva-green' : st.avgScore >= 60 ? 'text-nerva-yellow' : 'text-nerva-red'}`}>
                      {st.avgScore}
                    </span>
                  </td>
                  {competencyAreas.map(area => (
                    <td key={area.id} className="py-2.5 px-1 text-center font-semibold">
                      <span className={`${
                        st.competency[area.id] >= 80 ? 'text-nerva-green' :
                        st.competency[area.id] >= 70 ? 'text-nerva-yellow' : 'text-nerva-red'
                      }`}>
                        {st.competency[area.id]}
                      </span>
                    </td>
                  ))}
                  <td className="py-2.5 px-1 text-center">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      st.eligible ? 'bg-green-100 text-nerva-green' : 'bg-red-100 text-nerva-red'
                    }`}>
                      {st.eligible ? 'Eligible' : 'Ineligible'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Weak Areas */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-nerva-navy mb-3">⚠️ Area Kompetensi Terendah Kelas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {competencyAreas
            .sort((a, b) => classAvg[a.id] - classAvg[b.id])
            .slice(0, 4)
            .map(area => (
              <div key={area.id} className="flex items-center gap-3 p-3 rounded-xl bg-nerva-gray border border-nerva-light hover:shadow-sm transition-all">
                <span className="text-xl">{area.icon}</span>
                <div className="flex-1">
                  <p className="text-xs text-nerva-navy font-semibold">{area.nama}</p>
                  <div className="w-full bg-nerva-light rounded-full h-2 mt-1.5">
                    <div className={`h-2 rounded-full ${classAvg[area.id] >= 70 ? 'bg-nerva-yellow' : 'bg-nerva-red'}`}
                      style={{ width: `${classAvg[area.id]}%` }} />
                  </div>
                </div>
                <span className={`text-sm font-bold ${classAvg[area.id] >= 70 ? 'text-nerva-yellow' : 'text-nerva-red'}`}>
                  {classAvg[area.id]}
                </span>
              </div>
            ))}
        </div>
      </div>
    </motion.div>
  );
};

export default NTrackDosenGrade;
