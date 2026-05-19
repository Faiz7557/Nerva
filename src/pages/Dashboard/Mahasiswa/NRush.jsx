import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiLockClosed, HiArrowRight } from 'react-icons/hi';

const levels = [
  { level: 1, color: 'nerva-green', emoji: '🟢', pasien: 2, waktu: '10 menit', desc: 'Kondisi stabil, 2 pasien dengan prioritas berbeda', locked: false },
  { level: 2, color: 'nerva-yellow', emoji: '🟡', pasien: 4, waktu: '8 menit', desc: 'Mixed emergency, 4 pasien dengan kondisi bervariasi', locked: false },
  { level: 3, color: 'nerva-red', emoji: '🔴', pasien: 6, waktu: '6 menit', desc: 'Mass casualty, 6 pasien kritis simultan', locked: true },
];

const NRush = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="section-title">🔥 N-Rush — Emergency Game Simulation</h1>
        <p className="section-subtitle">Kelola IGD dengan multi-pasien simultan — uji kemampuan triase dan prioritas</p>
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-r from-nerva-royal/10 to-nerva-teal/10 rounded-nerva p-6 border border-nerva-light">
        <h3 className="font-bold text-nerva-navy mb-2">💡 Tips Bermain</h3>
        <ul className="text-sm text-nerva-darkgray space-y-1">
          <li>• Prioritaskan pasien berdasarkan tingkat kegawatan (triase)</li>
          <li>• Perhatikan health timer — pasien yang tidak ditangani akan memburuk</li>
          <li>• Kelola sumber daya (O2, IV, obat) dengan bijak</li>
          <li>• Kecepatan dan ketepatan keputusan menentukan skor akhir</li>
        </ul>
      </div>

      {/* Level Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {levels.map((lvl, i) => (
          <motion.div key={lvl.level}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className={`card relative overflow-hidden ${lvl.locked ? 'opacity-70' : 'hover:shadow-nerva-lg hover:-translate-y-1 transition-all cursor-pointer'}`}
            onClick={() => !lvl.locked && navigate('/dashboard/nrush/game', { state: { level: lvl.level } })}>
            {lvl.locked && (
              <div className="absolute inset-0 bg-nerva-navy/10 flex items-center justify-center z-10 rounded-nerva">
                <div className="bg-nerva-navy/80 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                  <HiLockClosed /> Selesaikan Level 2 dulu
                </div>
              </div>
            )}

            <div className="text-center">
              <span className="text-5xl block mb-3">{lvl.emoji}</span>
              <h3 className="text-2xl font-bold text-nerva-navy mb-1">Level {lvl.level}</h3>
              
              <div className="space-y-2 mt-4 text-sm">
                <div className="flex justify-between bg-nerva-gray rounded-nerva-sm px-4 py-2">
                  <span className="text-nerva-darkgray">Pasien</span>
                  <span className="font-bold text-nerva-navy">{lvl.pasien}</span>
                </div>
                <div className="flex justify-between bg-nerva-gray rounded-nerva-sm px-4 py-2">
                  <span className="text-nerva-darkgray">Waktu</span>
                  <span className="font-bold text-nerva-navy">{lvl.waktu}</span>
                </div>
              </div>

              <p className="text-sm text-nerva-darkgray mt-4">{lvl.desc}</p>

              {!lvl.locked && (
                <button className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
                  Mulai <HiArrowRight />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NRush;
