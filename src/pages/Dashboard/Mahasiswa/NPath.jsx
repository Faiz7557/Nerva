import { useNavigate } from 'react-router-dom';
import { sopList } from '../../../data/mockSOP';
import { motion } from 'framer-motion';
import { HiStar, HiClock, HiArrowRight } from 'react-icons/hi';

const NPath = () => {
  const navigate = useNavigate();

  const getTingkatColor = (tingkat) => {
    const map = {
      'Dasar': 'bg-green-100 text-nerva-green',
      'Menengah': 'bg-yellow-100 text-nerva-yellow',
      'Kritis': 'bg-red-100 text-nerva-red',
    };
    return map[tingkat] || 'bg-blue-100 text-nerva-royal';
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="section-title">🗺️ N-Path — Panduan Tindakan Step-by-Step</h1>
        <p className="section-subtitle">Pelajari prosedur klinis dengan panduan interaktif langkah demi langkah</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {sopList.map((sop, i) => (
          <motion.div key={sop.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="card-hover group" onClick={() => navigate(`/dashboard/npath/${sop.id}`)}>
            <div className="flex items-start gap-4">
              <div className="text-5xl flex-shrink-0">{sop.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${getTingkatColor(sop.tingkat)}`}>
                    {sop.tingkat}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-nerva-navy mb-1">{sop.judul}</h3>
                
                <div className="flex items-center gap-4 text-sm text-nerva-darkgray mb-3">
                  <span className="flex items-center gap-1">
                    <HiClock /> {sop.estimasiWaktu}
                  </span>
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }, (_, j) => (
                      <HiStar key={j} className={j < sop.bintang ? 'text-nerva-yellow' : 'text-gray-300'} />
                    ))}
                  </span>
                </div>

                <p className="text-sm text-nerva-darkgray mb-3">
                  {sop.langkah.length} langkah prosedur
                </p>

                <button className="text-nerva-royal text-sm font-semibold flex items-center gap-1 
                                   group-hover:gap-2 transition-all">
                  Mulai Panduan <HiArrowRight />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NPath;
