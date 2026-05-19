import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { kasusList } from '../../../data/mockKasus';
import { motion } from 'framer-motion';
import { HiStar, HiArrowRight, HiCheckCircle } from 'react-icons/hi';
import Badge from '../../../components/shared/Badge';

const NCase = () => {
  const [filter, setFilter] = useState('Semua');
  const navigate = useNavigate();

  const kategoriList = ['Semua', ...new Set(kasusList.map(k => k.kategori))];

  const filtered = kasusList.filter(k => 
    filter === 'Semua' || k.kategori === filter
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="section-title">🏥 N-Case — Simulasi Kasus Klinis</h1>
        <p className="section-subtitle">Hadapi kasus klinis realistis dan latih kemampuan clinical reasoning</p>
      </div>

      {/* Kategori Filter */}
      <div className="flex flex-wrap gap-2">
        {kategoriList.map((kat) => (
          <button key={kat} onClick={() => setFilter(kat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                       ${filter === kat
                        ? 'bg-nerva-royal text-white shadow-nerva'
                        : 'bg-white text-nerva-darkgray border border-nerva-light hover:border-nerva-royal'}`}>
            {kat}
          </button>
        ))}
      </div>

      {/* Kasus Grid */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {filtered.map((kasus, i) => (
          <motion.div key={kasus.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="card-hover relative" onClick={() => navigate(`/dashboard/ncase/${kasus.id}`)}>
            {kasus.selesai && (
              <div className="absolute top-4 right-4">
                <Badge tipe="hijau" teks="✅ Selesai" />
              </div>
            )}

            <div className="flex items-center gap-2 mb-3">
              <Badge tipe={kasus.tingkat === 'Sulit' ? 'merah' : kasus.tingkat === 'Menengah' ? 'kuning' : 'hijau'} teks={kasus.tingkat} />
              <span className="text-xs text-nerva-darkgray">{kasus.kategori}</span>
            </div>

            <h3 className="text-lg font-bold text-nerva-navy mb-2">{kasus.judul}</h3>
            
            <div className="bg-nerva-gray rounded-nerva-sm p-3 mb-3">
              <p className="text-sm text-nerva-navy font-medium">{kasus.pasien.nama}, {kasus.pasien.usia} tahun</p>
              <p className="text-xs text-nerva-darkgray mt-1">{kasus.pasien.keluhan}</p>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-0.5">
                {Array.from({ length: 5 }, (_, j) => (
                  <HiStar key={j} className={`text-sm ${j < kasus.bintang ? 'text-nerva-yellow' : 'text-gray-300'}`} />
                ))}
              </span>
              <span className="text-sm text-nerva-darkgray">{kasus.langkah.length} keputusan</span>
            </div>

            <button className="mt-4 w-full btn-primary flex items-center justify-center gap-2 text-sm">
              {kasus.selesai ? 'Ulangi Kasus' : 'Mulai Kasus'} <HiArrowRight />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NCase;
