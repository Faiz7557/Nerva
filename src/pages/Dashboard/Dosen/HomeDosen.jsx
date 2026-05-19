import { useAuthStore } from '../../../store/authStore';
import { dataMahasiswaDosen } from '../../../data/mockPerforma';
import { getGreeting } from '../../../utils/helpers';
import StatCard from '../../../components/shared/StatCard';
import Badge from '../../../components/shared/Badge';
import { motion } from 'framer-motion';
import { HiUsers, HiStatusOnline, HiAcademicCap, HiExclamation, HiArrowRight } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';

const HomeDosen = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const totalMahasiswa = dataMahasiswaDosen.length;
  const aktifHariIni = dataMahasiswaDosen.filter(m => m.status === 'aktif').length;
  const rataAkurasi = Math.round(dataMahasiswaDosen.reduce((a, m) => a + m.akurasi, 0) / totalMahasiswa);
  const perluPerhatian = dataMahasiswaDosen.filter(m => m.status === 'perlu_perhatian');

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-nerva-navy to-nerva-blue rounded-nerva p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">{getGreeting()}, {user?.nama?.split(' ')[0]}! 👋</h1>
        <p className="text-white/80 text-lg">Pantau perkembangan mahasiswa Anda hari ini</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Mahasiswa" nilai={totalMahasiswa} icon={HiUsers} color="nerva-royal" />
        <StatCard label="Aktif Hari Ini" nilai={aktifHariIni} icon={HiStatusOnline} color="nerva-green" />
        <StatCard label="Rata-rata Akurasi" nilai={`${rataAkurasi}%`} icon={HiAcademicCap} color="nerva-teal" />
        <StatCard label="Perlu Perhatian" nilai={perluPerhatian.length} icon={HiExclamation} color="nerva-red" />
      </div>

      {/* Perlu Perhatian */}
      {perluPerhatian.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="card border-l-4 border-nerva-red">
          <h2 className="text-lg font-bold text-nerva-navy mb-4 flex items-center gap-2">
            <HiExclamation className="text-nerva-red" /> Mahasiswa Perlu Perhatian
          </h2>
          <div className="space-y-3">
            {perluPerhatian.map((m) => (
              <div key={m.id} className="flex items-center justify-between p-4 bg-red-50 rounded-nerva-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-nerva-red/20 flex items-center justify-center text-nerva-red font-bold">
                    {m.nama.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-nerva-navy">{m.nama}</p>
                    <p className="text-xs text-nerva-darkgray">NIM: {m.nim} • Akurasi: {m.akurasi}%</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tipe="merah" teks="Perlu Perhatian" />
                  <button onClick={() => navigate(`/dosen/mahasiswa/${m.id}`)}
                    className="text-nerva-royal hover:underline text-sm font-medium flex items-center gap-1">
                    Detail <HiArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Aktivitas Terkini */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
        <h2 className="text-lg font-bold text-nerva-navy mb-4">📋 Aktivitas Mahasiswa Terkini</h2>
        <div className="space-y-3">
          {[
            { nama: dataMahasiswaDosen[0]?.nama || 'Dian Pratama', aksi: 'Menyelesaikan N-Case: Henti Jantung', waktu: '30 menit lalu', skor: 91 },
            { nama: dataMahasiswaDosen[1]?.nama || 'Alya Ramadhani', aksi: 'Membaca materi N-Labs: Triase START', waktu: '1 jam lalu', skor: null },
            { nama: dataMahasiswaDosen[2]?.nama || 'Budi Santoso', aksi: 'Bermain N-Rush Level 1', waktu: '3 jam lalu', skor: 75 },
            { nama: dataMahasiswaDosen[3]?.nama || 'Citra Dewi', aksi: 'Menyelesaikan N-Path: Injeksi IM', waktu: '1 hari lalu', skor: 68 },
            { nama: dataMahasiswaDosen[4]?.nama || 'Fajar Hidayat', aksi: 'Menyelesaikan N-Smart: Pemasangan Infus', waktu: '2 hari lalu', skor: 82 },
            { nama: dataMahasiswaDosen[5]?.nama || 'Gita Puspita', aksi: 'Membaca N-Labs: Syok Anafilaksis', waktu: '2 hari lalu', skor: null },
          ].map((aktivitas, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-nerva-light/50 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-nerva-light flex items-center justify-center text-nerva-royal font-bold text-xs">
                  {aktivitas.nama.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-nerva-navy">
                    <span className="font-bold">{aktivitas.nama}</span> — {aktivitas.aksi}
                  </p>
                  <p className="text-xs text-nerva-darkgray">{aktivitas.waktu}</p>
                </div>
              </div>
              {aktivitas.skor && (
                <span className={`font-bold text-sm ${aktivitas.skor >= 80 ? 'text-nerva-green' : 'text-nerva-yellow'}`}>
                  {aktivitas.skor}%
                </span>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default HomeDosen;
