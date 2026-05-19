import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiStar, HiArrowRight } from 'react-icons/hi';
import ProgressBar from '../../../components/shared/ProgressBar';

const simulasiList = [
  { id: 'sim001', icon: '💉', nama: 'Injeksi Intramuskular', bintang: 3, desc: 'Latih teknik injeksi IM pada area deltoid, vastus lateralis, dan ventrogluteal', progress: 72 },
  { id: 'sim002', icon: '🩸', nama: 'Pemasangan Infus', bintang: 4, desc: 'Simulasi pemasangan akses intravena perifer dengan identifikasi vena', progress: 0 },
];

const NSmart = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="section-title">⚡ N-Smart — Simulasi Keterampilan Virtual</h1>
        <p className="section-subtitle">Latih keterampilan klinis melalui simulasi interaktif tanpa risiko</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {simulasiList.map((sim, i) => (
          <motion.div key={sim.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="card-hover group" onClick={() => navigate(`/dashboard/nsmart/${sim.id}`)}>
            <div className="text-5xl mb-4">{sim.icon}</div>
            <h3 className="text-xl font-bold text-nerva-navy mb-2">{sim.nama}</h3>
            
            <div className="flex items-center gap-0.5 mb-3">
              {Array.from({ length: 5 }, (_, j) => (
                <HiStar key={j} className={j < sim.bintang ? 'text-nerva-yellow' : 'text-gray-300'} />
              ))}
              <span className="text-xs text-nerva-darkgray ml-2">Kesulitan</span>
            </div>

            <p className="text-sm text-nerva-darkgray mb-4">{sim.desc}</p>

            {sim.progress > 0 && (
              <div className="mb-4">
                <ProgressBar progress={sim.progress} label="Skor Terakhir" size="sm" />
              </div>
            )}

            <button className="btn-primary w-full flex items-center justify-center gap-2 group-hover:gap-3 transition-all">
              Mulai Simulasi <HiArrowRight />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NSmart;
