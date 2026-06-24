import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import { useGamificationStore } from '../../../store/gamificationStore';
import { useNotificationStore } from '../../../store/notificationStore';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';

// ==========================================
// SIMULATION DATA
// ==========================================

const simulasiData = {
  sim001: {
    judul: 'Simulasi Injeksi Intramuskular',
    icon: '💉',
    instruksi: 'Klik lokasi yang tepat untuk injeksi IM',
    svgType: 'arm',
    areas: [
      { id: 'deltoid', label: 'Deltoid', x: '48%', y: '22%', benar: true, penjelasan: 'Tepat! Deltoid adalah lokasi utama injeksi IM untuk dosis ≤1ml. Lokasi 2-3 jari di bawah akromion.' },
      { id: 'bisep', label: 'Bisep', x: '52%', y: '40%', benar: false, penjelasan: 'Salah. Bisep bukan lokasi injeksi IM yang direkomendasikan karena dekat dengan pembuluh darah besar dan saraf.' },
      { id: 'trisep', label: 'Trisep', x: '35%', y: '40%', benar: false, penjelasan: 'Salah. Trisep jarang digunakan untuk injeksi IM. Lokasi yang tepat adalah deltoid untuk dosis kecil.' },
      { id: 'bahu', label: 'Bahu Atas', x: '43%', y: '8%', benar: false, penjelasan: 'Salah. Terlalu tinggi — risiko mengenai bursa subdeltoid. Lokasi yang tepat adalah 2-3 jari di bawah akromion.' },
    ],
  },
  sim002: {
    judul: 'Simulasi Pemasangan Infus IV',
    icon: '🩸',
    instruksi: 'Pilih urutan langkah pemasangan infus yang benar',
    svgType: 'iv_steps',
    steps: [
      {
        pertanyaan: 'Langkah pertama sebelum memasang infus?',
        pilihan: [
          { id: 'a', teks: 'Langsung tusuk vena', benar: false, penjelasan: 'Salah! Harus cuci tangan dan persiapan alat dulu.' },
          { id: 'b', teks: 'Cuci tangan & persiapan alat', benar: true, penjelasan: 'Benar! Hand hygiene dan persiapan alat (infus set, cairan, abocath, tourniquet, kapas alkohol) adalah langkah pertama.' },
          { id: 'c', teks: 'Pasang tourniquet', benar: false, penjelasan: 'Salah. Tourniquet dipasang setelah persiapan alat dan identifikasi pasien.' },
        ],
      },
      {
        pertanyaan: 'Setelah informed consent, apa yang dilakukan?',
        pilihan: [
          { id: 'a', teks: 'Pasang tourniquet 10-15cm di atas lokasi tusukan', benar: true, penjelasan: 'Benar! Tourniquet dipasang untuk membuat vena lebih menonjol dan mudah diidentifikasi.' },
          { id: 'b', teks: 'Langsung desinfeksi kulit', benar: false, penjelasan: 'Salah. Tourniquet harus dipasang dulu untuk identifikasi vena sebelum desinfeksi.' },
          { id: 'c', teks: 'Tusuk vena tanpa tourniquet', benar: false, penjelasan: 'Salah. Tanpa tourniquet, vena sulit ditemukan dan risiko gagal tusuk tinggi.' },
        ],
      },
      {
        pertanyaan: 'Vena mana yang paling ideal untuk IV perifer pada dewasa?',
        pilihan: [
          { id: 'a', teks: 'Vena jugularis (leher)', benar: false, penjelasan: 'Salah. Vena jugularis untuk akses sentral, bukan perifer. Berisiko tinggi jika dilakukan tanpa kompetensi.' },
          { id: 'b', teks: 'Vena dorsalis pedis (kaki)', benar: false, penjelasan: 'Kurang tepat. Kaki jarang digunakan kecuali vena tangan/lengan tidak tersedia — risiko DVT lebih tinggi.' },
          { id: 'c', teks: 'Vena sefalika / basilika (lengan bawah)', benar: true, penjelasan: 'Benar! Vena sefalika dan basilika di lengan bawah adalah lokasi ideal untuk IV perifer — mudah diakses, stabil, dan risiko komplikasi rendah.' },
        ],
      },
      {
        pertanyaan: 'Sudut tusukan abocath yang tepat?',
        pilihan: [
          { id: 'a', teks: '90 derajat tegak lurus', benar: false, penjelasan: 'Salah! Sudut 90° akan menembus vena melewati dinding belakang — risiko hematoma.' },
          { id: 'b', teks: '15-30 derajat', benar: true, penjelasan: 'Benar! Sudut 15-30° dengan bevel menghadap ke atas adalah teknik standar untuk penusukan IV perifer.' },
          { id: 'c', teks: '60-75 derajat', benar: false, penjelasan: 'Salah. Sudut terlalu besar — sulit menggeser kateter ke dalam vena setelah flashback.' },
        ],
      },
      {
        pertanyaan: 'Apa yang dilakukan setelah terlihat flashback darah?',
        pilihan: [
          { id: 'a', teks: 'Cabut seluruh abocath', benar: false, penjelasan: 'Salah! Flashback artinya jarum sudah masuk vena — jangan dicabut.' },
          { id: 'b', teks: 'Turunkan sudut, dorong kateter, tarik mandrin', benar: true, penjelasan: 'Benar! Turunkan sudut abocath, dorong kateter plastik masuk sepenuhnya, lalu tarik mandrin (jarum) sambil menekan vena di ujung kateter.' },
          { id: 'c', teks: 'Dorong jarum lebih dalam', benar: false, penjelasan: 'Salah. Mendorong jarum lebih dalam akan menembus dinding vena belakang.' },
        ],
      },
    ],
  },
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const NLabsSimulationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const simData = simulasiData[id];

  if (!simData) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">⚡</p>
        <p className="text-nerva-darkgray text-lg">Simulasi tidak ditemukan</p>
        <button onClick={() => navigate('/dashboard/nlabs?tab=simulation')} className="btn-primary mt-4">Kembali ke N-Labs</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button onClick={() => navigate('/dashboard/nlabs?tab=simulation')}
        className="flex items-center gap-2 text-nerva-darkgray hover:text-nerva-royal transition-colors font-medium">
        <HiArrowLeft /> Kembali ke N-Labs
      </button>

      {simData.svgType === 'arm' ? (
        <InjeksiIMSimulasi data={simData} navigate={navigate} />
      ) : (
        <InfusIVSimulasi data={simData} navigate={navigate} />
      )}
    </div>
  );
};

// ==========================================
// SIMULASI 1: INJEKSI IM (existing, refactored)
// ==========================================

const InjeksiIMSimulasi = ({ data, navigate }) => {
  const [selected, setSelected] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const { addXP, updateStat, checkBadges } = useGamificationStore();
  const { addNotification } = useNotificationStore();

  const benar = attempts.filter(a => a.benar).length;
  const total = attempts.length;

  const handleClick = (area) => {
    setSelected(area);
    setShowResult(true);
    if (!attempts.find(a => a.id === area.id)) {
      setAttempts([...attempts, area]);
      if (area.benar) {
        toast.success('Lokasi tepat! ✅');
      } else {
        toast.error('Lokasi kurang tepat ❌');
      }
    }
  };

  const reset = () => {
    setSelected(null);
    setShowResult(false);
    setAttempts([]);
  };

  return (
    <>
      {/* Header */}
      <div className="card flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-nerva-navy">{data.icon} {data.judul}</h1>
          <p className="text-sm text-nerva-darkgray">{data.instruksi}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-nerva-darkgray">Skor</p>
          <p className="text-2xl font-bold text-nerva-royal">{benar}/{total}</p>
        </div>
      </div>

      {/* SVG Area */}
      <div className="card">
        <div className="relative bg-nerva-gray rounded-nerva-sm p-4 flex justify-center" style={{ minHeight: '500px' }}>
          <svg viewBox="0 0 200 400" className="h-[460px]" style={{ maxWidth: '300px' }}>
            <defs>
              <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#F5D0A9' }} />
                <stop offset="100%" style={{ stopColor: '#E8B88A' }} />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy="40" rx="55" ry="35" fill="url(#skinGrad)" stroke="#D4A574" strokeWidth="1.5" />
            <rect x="55" y="35" width="90" height="180" rx="30" fill="url(#skinGrad)" stroke="#D4A574" strokeWidth="1.5" />
            <path d="M65 60 Q100 50 135 60 Q138 100 130 130 Q100 140 70 130 Q62 100 65 60"
                  fill="none" stroke="#C49A6C" strokeWidth="1" strokeDasharray="4,4" opacity="0.6" />
            <rect x="62" y="210" width="76" height="160" rx="25" fill="url(#skinGrad)" stroke="#D4A574" strokeWidth="1.5" />
            <path d="M62 215 Q100 225 138 215" fill="none" stroke="#C49A6C" strokeWidth="1" opacity="0.5" />
            <text x="100" y="95" textAnchor="middle" fontSize="8" fill="#8A6D50" fontWeight="500">Deltoid</text>
            <text x="100" y="165" textAnchor="middle" fontSize="7" fill="#8A6D50">Bisep / Trisep</text>
            <text x="100" y="30" textAnchor="middle" fontSize="7" fill="#8A6D50">Bahu</text>
          </svg>

          {data.areas.map((area) => {
            const wasClicked = attempts.find(a => a.id === area.id);
            return (
              <button key={area.id}
                onClick={() => handleClick(area)}
                style={{ left: area.x, top: area.y }}
                className={`absolute w-14 h-14 rounded-full border-3 transition-all duration-200
                           flex items-center justify-center text-xs font-bold
                           ${wasClicked
                            ? area.benar
                              ? 'bg-green-500/30 border-nerva-green text-nerva-green'
                              : 'bg-red-500/30 border-nerva-red text-nerva-red'
                            : 'bg-nerva-royal/10 border-nerva-royal/40 text-nerva-royal hover:bg-nerva-royal/20 hover:scale-110 cursor-pointer animate-pulse'
                           }`}>
                {wasClicked ? (area.benar ? '✅' : '❌') : '?'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {showResult && selected && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`card border-2 ${selected.benar ? 'border-nerva-green bg-green-50' : 'border-nerva-red bg-red-50'}`}>
            <div className="flex items-start gap-4">
              <span className="text-4xl">{selected.benar ? '✅' : '❌'}</span>
              <div>
                <h3 className={`text-lg font-bold ${selected.benar ? 'text-nerva-green' : 'text-nerva-red'}`}>
                  {selected.benar ? 'Lokasi Tepat!' : 'Lokasi Kurang Tepat'}
                </h3>
                <p className="text-sm text-nerva-navy mt-1">{selected.penjelasan}</p>
                <p className="text-xs text-nerva-darkgray mt-2">Area: {selected.label}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-4">
        <button onClick={reset} className="btn-secondary">🔄 Coba Lagi</button>
        <button onClick={() => {
          const totalAreas = data.areas.length;
          const benarCount = attempts.filter(a => a.benar).length;
          const skor = Math.round((benarCount / Math.max(totalAreas, 1)) * 100);
          const xpEarned = Math.round(30 * (skor / 100));
          addXP(xpEarned, `N-Labs: ${data.judul}`);
          updateStat('totalSesi', (v) => v + 1);
          if (skor > 0) updateStat('bestNSmart', (v) => Math.max(v, skor));
          if (skor === 100) updateStat('hasPerfect', true);
          const newBadges = checkBadges();
          if (newBadges.length > 0) {
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            addNotification({ tipe: 'badge', icon: '🏅', judul: 'Badge Baru!', pesan: 'Kamu mendapatkan badge baru dari N-Labs!' });
          }
          toast.success(`+${xpEarned} XP diperoleh!`, { icon: '⚡' });
          navigate('/dashboard/nlabs?tab=simulation');
        }} className="btn-primary">✅ Selesai</button>
      </div>
    </>
  );
};

// ==========================================
// SIMULASI 2: PEMASANGAN INFUS IV (new!)
// ==========================================

const InfusIVSimulasi = ({ data, navigate }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [results, setResults] = useState([]);
  const [completed, setCompleted] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(false);
  const { addXP, updateStat, checkBadges } = useGamificationStore();
  const { addNotification } = useNotificationStore();

  const step = data.steps[currentStep];
  const benar = results.filter(r => r.benar).length;
  const skor = completed ? Math.round((benar / data.steps.length) * 100) : null;

  const handleConfirm = () => {
    if (!selectedAnswer) return;
    const pilihan = step.pilihan.find(p => p.id === selectedAnswer);
    setResults([...results, pilihan]);
    setConfirmed(true);

    if (pilihan.benar) {
      toast.success('Langkah benar! ✅');
    } else {
      toast.error('Langkah kurang tepat ❌');
    }
  };

  const handleNext = () => {
    if (currentStep < data.steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedAnswer(null);
      setConfirmed(false);
    } else {
      setCompleted(true);
    }
  };

  const reset = () => {
    setCurrentStep(0);
    setSelectedAnswer(null);
    setConfirmed(false);
    setResults([]);
    setCompleted(false);
  };

  if (completed) {
    return (
      <>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          className="card text-center py-12">
          <span className="text-7xl block mb-4">{skor >= 70 ? '🎉' : '💪'}</span>
          <h1 className="text-3xl font-bold text-nerva-navy mb-2">
            {skor >= 80 ? 'Luar Biasa!' : skor >= 60 ? 'Cukup Baik!' : 'Perlu Latihan Lagi'}
          </h1>
          <p className={`text-5xl font-extrabold mb-2 ${skor >= 80 ? 'text-nerva-green' : skor >= 60 ? 'text-nerva-yellow' : 'text-nerva-red'}`}>
            {skor}%
          </p>
          <p className="text-nerva-darkgray">{benar} dari {data.steps.length} langkah benar</p>
          {!xpAwarded && skor !== null && (() => {
            // Award XP on first render of completed state
            const xpEarned = Math.round(30 * (skor / 100));
            setTimeout(() => {
              addXP(xpEarned, `N-Smart: ${data.judul}`);
              updateStat('totalSesi', (v) => v + 1);
              if (skor > 0) updateStat('bestNSmart', (v) => Math.max(v, skor));
              if (skor === 100) updateStat('hasPerfect', true);
              const newBadges = checkBadges();
              if (newBadges.length > 0) {
                confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
                addNotification({ tipe: 'badge', icon: '🏅', judul: 'Badge Baru!', pesan: 'Kamu mendapatkan badge baru dari N-Smart!' });
              }
              if (skor >= 80) confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
              toast.success(`+${xpEarned} XP diperoleh!`, { icon: '⚡' });
              setXpAwarded(true);
            }, 300);
            return null;
          })()}
        </motion.div>

        <div className="space-y-4">
          <h2 className="section-title">Ringkasan Langkah</h2>
          {results.map((res, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`card border-2 ${res.benar ? 'border-nerva-green' : 'border-nerva-red'}`}>
              <div className="flex items-start gap-4">
                <span className="text-3xl">{res.benar ? '✅' : '❌'}</span>
                <div>
                  <p className="text-xs text-nerva-darkgray mb-1">Langkah {i + 1}</p>
                  <p className="font-semibold text-nerva-navy mb-1">{res.teks}</p>
                  <p className={`text-sm ${res.benar ? 'text-nerva-green' : 'text-nerva-red'}`}>{res.penjelasan}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex gap-4">
          <button onClick={reset} className="btn-secondary">🔄 Coba Lagi</button>
          <button onClick={() => navigate('/dashboard/nlabs?tab=simulation')} className="btn-primary">✅ Kembali ke N-Labs</button>
          <button onClick={() => navigate('/dashboard/nsmart/feedback')} className="btn-teal">🧠 Lihat Feedback</button>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="card flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-nerva-navy">{data.icon} {data.judul}</h1>
          <p className="text-sm text-nerva-darkgray">Langkah {currentStep + 1} dari {data.steps.length}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-nerva-darkgray">Benar</p>
          <p className="text-2xl font-bold text-nerva-royal">{benar}/{results.length}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex gap-2">
        {data.steps.map((_, i) => (
          <div key={i} className={`flex-1 h-2 rounded-full transition-all ${
            i < currentStep
              ? results[i]?.benar ? 'bg-nerva-green' : 'bg-nerva-red'
              : i === currentStep
                ? 'bg-nerva-royal'
                : 'bg-nerva-light'
          }`} />
        ))}
      </div>

      {/* IV Procedure Illustration */}
      <div className="card">
        <div className="bg-nerva-gray rounded-nerva-sm p-6 flex justify-center">
          <svg viewBox="0 0 400 200" className="w-full max-w-lg" style={{ height: '180px' }}>
            <defs>
              <linearGradient id="armGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#F5D0A9' }} />
                <stop offset="100%" style={{ stopColor: '#E8B88A' }} />
              </linearGradient>
            </defs>
            {/* Forearm */}
            <rect x="30" y="50" width="340" height="100" rx="40" fill="url(#armGrad2)" stroke="#D4A574" strokeWidth="1.5" />
            {/* Veins */}
            <path d="M80 90 Q150 85 200 88 Q280 92 350 85" fill="none" stroke="#6FA8DC" strokeWidth="2.5" opacity="0.6" />
            <path d="M80 110 Q140 108 200 112 Q260 115 350 110" fill="none" stroke="#6FA8DC" strokeWidth="2" opacity="0.4" />
            {/* Vein Labels */}
            <text x="200" y="80" textAnchor="middle" fontSize="9" fill="#4A7FB5" fontWeight="600">V. Sefalika</text>
            <text x="200" y="128" textAnchor="middle" fontSize="8" fill="#4A7FB5" opacity="0.7">V. Basilika</text>
            {/* Tourniquet indicator */}
            {currentStep >= 1 && (
              <>
                <rect x="88" y="45" width="12" height="110" rx="4" fill="#E74C3C" opacity="0.7" />
                <text x="94" y="42" textAnchor="middle" fontSize="7" fill="#C0392B" fontWeight="600">Tourniquet</text>
              </>
            )}
            {/* IV needle indicator */}
            {currentStep >= 3 && (
              <>
                <line x1="220" y1="60" x2="205" y2="88" stroke="#7F8C8D" strokeWidth="2" />
                <circle cx="205" cy="88" r="3" fill="#E74C3C" />
                <text x="230" y="55" fontSize="7" fill="#7F8C8D">15-30°</text>
              </>
            )}
            {/* Step indicator */}
            <text x="200" y="170" textAnchor="middle" fontSize="10" fill="#8A6D50" fontWeight="500">
              Langkah {currentStep + 1}: {step.pertanyaan.substring(0, 50)}...
            </text>
          </svg>
        </div>
      </div>

      {/* Question */}
      <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card">
        <h2 className="font-bold text-nerva-navy mb-4 text-lg">❓ {step.pertanyaan}</h2>

        <div className="space-y-3">
          {step.pilihan.map((p) => (
            <button key={p.id}
              onClick={() => !confirmed && setSelectedAnswer(p.id)}
              disabled={confirmed}
              className={`w-full text-left p-4 rounded-nerva-sm border-2 transition-all
                         ${confirmed
                          ? p.benar
                            ? 'border-nerva-green bg-green-50'
                            : p.id === selectedAnswer
                              ? 'border-nerva-red bg-red-50'
                              : 'border-nerva-light opacity-50'
                          : selectedAnswer === p.id
                            ? 'border-nerva-royal bg-nerva-light'
                            : 'border-nerva-light hover:border-nerva-royal hover:bg-nerva-light/50 cursor-pointer'
                         }`}>
              <div className="flex items-start gap-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
                                 ${confirmed
                                  ? p.benar ? 'bg-nerva-green text-white' : p.id === selectedAnswer ? 'bg-nerva-red text-white' : 'bg-nerva-light text-nerva-darkgray'
                                  : selectedAnswer === p.id ? 'bg-nerva-royal text-white' : 'bg-nerva-light text-nerva-darkgray'
                                 }`}>
                  {confirmed ? (p.benar ? '✓' : p.id === selectedAnswer ? '✗' : p.id.toUpperCase()) : p.id.toUpperCase()}
                </span>
                <div>
                  <p className="font-medium text-nerva-navy">{p.teks}</p>
                  {confirmed && (selectedAnswer === p.id || p.benar) && (
                    <p className={`text-sm mt-2 ${p.benar ? 'text-nerva-green' : 'text-nerva-red'}`}>
                      {p.penjelasan}
                    </p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Actions */}
      <div className="flex justify-end gap-4">
        {!confirmed ? (
          <button onClick={handleConfirm} disabled={!selectedAnswer}
            className={`btn-primary ${!selectedAnswer ? 'opacity-50 cursor-not-allowed' : ''}`}>
            Konfirmasi Jawaban
          </button>
        ) : (
          <button onClick={handleNext} className="btn-teal flex items-center gap-2">
            {currentStep < data.steps.length - 1 ? 'Langkah Berikutnya →' : 'Lihat Hasil →'}
          </button>
        )}
      </div>
    </>
  );
};

export default NLabsSimulationDetail;
