import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dataMahasiswaDosen } from '../../../data/mockPerforma';
import { exportKelasLaporanPDF } from '../../../utils/exportPDF';
import { useAuthStore } from '../../../store/authStore';
import { useProgressStore } from '../../../store/progressStore';
import { useGradeStore } from '../../../store/gradeStore';
import { motion } from 'framer-motion';
import Badge from '../../../components/shared/Badge';
import { HiSearch, HiDownload, HiTrendingUp, HiTrendingDown, HiMinus } from 'react-icons/hi';
import toast from 'react-hot-toast';

const NTrackDosen = () => {
  const [filter, setFilter] = useState('Semua');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const progressStore = useProgressStore.getState();
  const gradeStore = useGradeStore.getState();
  const competencyScores = gradeStore.competencyScores;

  const dynamicStudents = dataMahasiswaDosen.map(m => {
    if (m.id === 'm001') {
      return {
        ...m,
        akurasi: competencyScores.proceduralSkills,
        patientSafety: competencyScores.patientSafety,
      };
    }
    return m;
  });

  const filters = ['Semua', 'Aktif', 'Di bawah rata-rata'];

  const rataAkurasi = Math.round(dynamicStudents.reduce((a, m) => a + m.akurasi, 0) / dynamicStudents.length);

  const filtered = dynamicStudents.filter(m => {
    const matchSearch = m.nama.toLowerCase().includes(search.toLowerCase()) || m.nim.includes(search);
    const matchFilter = filter === 'Semua' 
      || (filter === 'Aktif' && m.status === 'aktif')
      || (filter === 'Di bawah rata-rata' && m.akurasi < rataAkurasi);
    return matchSearch && matchFilter;
  });

  const trendIcons = {
    naik: <HiTrendingUp className="text-nerva-green" />,
    turun: <HiTrendingDown className="text-nerva-red" />,
    stabil: <HiMinus className="text-nerva-darkgray" />,
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">📊 N-Track — Monitoring Mahasiswa</h1>
          <p className="section-subtitle">Pantau performa dan perkembangan seluruh mahasiswa</p>
        </div>
        <button onClick={() => { exportKelasLaporanPDF(user?.nama || 'Dosen', dynamicStudents); toast.success('PDF berhasil di-export!'); }} className="btn-primary flex items-center gap-2">
          <HiDownload /> Export PDF
        </button>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                         ${filter === f
                          ? 'bg-nerva-royal text-white shadow-nerva'
                          : 'bg-white text-nerva-darkgray border border-nerva-light hover:border-nerva-royal'}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-sm">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray" />
          <input type="text" placeholder="Cari nama atau NIM..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-11" />
        </div>
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-nerva-light">
              <th className="text-left py-3 px-2 text-xs text-nerva-darkgray font-semibold uppercase">Mahasiswa</th>
              <th className="text-center py-3 px-2 text-xs text-nerva-darkgray font-semibold uppercase">NIM</th>
              <th className="text-center py-3 px-2 text-xs text-nerva-darkgray font-semibold uppercase">Akurasi</th>
              <th className="text-center py-3 px-2 text-xs text-nerva-darkgray font-semibold uppercase">Patient Safety</th>
              <th className="text-center py-3 px-2 text-xs text-nerva-darkgray font-semibold uppercase">Trend</th>
              <th className="text-center py-3 px-2 text-xs text-nerva-darkgray font-semibold uppercase">Last Active</th>
              <th className="text-center py-3 px-2 text-xs text-nerva-darkgray font-semibold uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => (
              <tr key={m.id} onClick={() => navigate(`/dosen/mahasiswa/${m.id}`)}
                className="border-b border-nerva-light/50 hover:bg-nerva-gray transition-colors cursor-pointer">
                <td className="py-4 px-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-nerva-royal to-nerva-teal 
                                    flex items-center justify-center text-white text-sm font-bold">
                      {m.nama.charAt(0)}
                    </div>
                    <span className="font-semibold text-nerva-navy text-sm">{m.nama}</span>
                  </div>
                </td>
                <td className="py-4 px-2 text-center text-sm text-nerva-darkgray">{m.nim}</td>
                <td className="py-4 px-2 text-center">
                  <span className={`font-bold ${m.akurasi >= 80 ? 'text-nerva-green' : m.akurasi >= 60 ? 'text-nerva-yellow' : 'text-nerva-red'}`}>
                    {m.akurasi}%
                  </span>
                </td>
                <td className="py-4 px-2 text-center">
                  <span className={`font-bold ${m.patientSafety >= 80 ? 'text-nerva-green' : m.patientSafety >= 60 ? 'text-nerva-yellow' : 'text-nerva-red'}`}>
                    {m.patientSafety}%
                  </span>
                </td>
                <td className="py-4 px-2 text-center">
                  <div className="flex items-center justify-center gap-1">
                    {trendIcons[m.trend]}
                    <span className="text-xs text-nerva-darkgray capitalize">{m.trend}</span>
                  </div>
                </td>
                <td className="py-4 px-2 text-center text-xs text-nerva-darkgray">{m.lastActive}</td>
                <td className="py-4 px-2 text-center">
                  <Badge tipe={m.status === 'aktif' ? 'hijau' : 'merah'} 
                    teks={m.status === 'aktif' ? 'Aktif' : 'Perlu Perhatian'} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-nerva-darkgray">Tidak ada mahasiswa ditemukan</p>
          </div>
        )}
      </motion.div>

      {/* Summary */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card text-center">
          <p className="text-nerva-darkgray text-sm mb-1">Rata-rata Akurasi Kelas</p>
          <p className="text-3xl font-bold text-nerva-royal">{rataAkurasi}%</p>
        </div>
        <div className="card text-center">
          <p className="text-nerva-darkgray text-sm mb-1">Mahasiswa Trend Naik</p>
          <p className="text-3xl font-bold text-nerva-green">{dynamicStudents.filter(m => m.trend === 'naik').length}</p>
        </div>
        <div className="card text-center">
          <p className="text-nerva-darkgray text-sm mb-1">Mahasiswa Trend Turun</p>
          <p className="text-3xl font-bold text-nerva-red">{dynamicStudents.filter(m => m.trend === 'turun').length}</p>
        </div>
      </div>
    </div>
  );
};

export default NTrackDosen;
