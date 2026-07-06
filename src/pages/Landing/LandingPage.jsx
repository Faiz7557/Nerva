import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiArrowRight, HiAcademicCap, HiClock, HiBookOpen, 
  HiX, HiLightningBolt, HiCheckCircle, HiStar, HiMenu,
  HiChevronDown, HiChevronUp, HiTrendingUp, HiSparkles, HiFingerPrint,
  HiTerminal, HiRefresh, HiCheck, HiExclamation
} from 'react-icons/hi';
import { useState, useEffect, useRef } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } })
};

const fiturNerva = [
  { icon: '📚', nama: 'N-Labs', desc: 'Integrated Simulation Learning — Akses N-Labs Library, SOP interaktif, dan simulasi keterampilan virtual.', color: 'from-blue-500 to-blue-700' },
  { icon: '🔥', nama: 'N-Rush', desc: 'Immersive Emergency Reality — Kelola IGD yang sibuk dengan triase multi-pasien darurat simultan.', color: 'from-orange-500 to-red-600' },
  { icon: '🔗', nama: 'N-Sync', desc: 'Low-Cost Hybrid Simulation — Integrasikan manekin fisik hemat biaya dengan sensor dan aplikasi digital.', color: 'from-teal-500 to-teal-700' },
  { icon: '⚡', nama: 'N-Smart', desc: 'Adaptive Clinical Case Training — Uji asuhan keperawatan kognitif dengan feedback asisten AI Tutor cerdas.', color: 'from-yellow-500 to-orange-600' },
  { icon: '💡', nama: 'N-DC', desc: 'NERVA Digital Center — Latih kompetensi literasi digital, validasi informasi, dan etika SIMRS.', color: 'from-indigo-500 to-indigo-700' },
  { icon: '📊', nama: 'N-Track', desc: 'Competency Analytics — Pelacakan analitik peta kekuatan kompetensi kelas secara real-time.', color: 'from-green-500 to-green-700' },
  { icon: '🎓', nama: 'N-Grade', desc: 'Competency Recognition — Dapatkan pengakuan kompetensi dengan sertifikat digital tervalidasi blockchain.', color: 'from-purple-500 to-purple-700' },
];

const alurBelajar = [
  { no: 1, icon: '📚', label: 'Edukasi Klinis & SOP', desc: 'N-Labs' },
  { no: 2, icon: '💡', label: 'Literasi Digital', desc: 'N-DC' },
  { no: 3, icon: '⚡', label: 'Latihan Kasus AI', desc: 'N-Smart' },
  { no: 4, icon: '🔥', label: 'Triase IGD Cepat', desc: 'N-Rush' },
  { no: 5, icon: '🔗', label: 'Simulasi Hibrida', desc: 'N-Sync' },
  { no: 6, icon: '📊', label: 'Analisis Kompetensi', desc: 'N-Track' },
  { no: 7, icon: '🎓', label: 'Sertifikat Blockchain', desc: 'N-Grade' },
];

// Mock Triage scenarios for N-Rush Simulator
const patientScenarios = [
  { 
    name: "Tn. A, 35th (Trauma Dada)", 
    trauma: "Mengeluh nyeri dada kiri menjalar ke bahu kiri pasca benturan kemudi mobil, sesak napas berat.", 
    hr: "135 x/menit", 
    rr: "32 x/menit", 
    gcs: "12 (Apatis)", 
    triage: "Merah", 
    desc: "Prioritas 1 (Gawat Darurat) — Pasien sesak napas berat (RR >30) dan takikardia hebat, membutuhkan resusitasi segera." 
  },
  { 
    name: "Ny. B, 28th (Fraktur Lengan)", 
    trauma: "Terjatuh dari tangga, mengalami fraktur tertutup radius ulna kanan, deformitas (+), perdarahan terkontrol.", 
    hr: "92 x/menit", 
    rr: "20 x/menit", 
    gcs: "15 (Compos Mentis)", 
    triage: "Kuning", 
    desc: "Prioritas 2 (Darurat Tidak Gawat) — Butuh pembidaian segera namun kondisi hemodinamik stabil." 
  },
  { 
    name: "An. C, 8th (Vulnus Laceratum)", 
    trauma: "Luka lecet di lutut kiri akibat terjatuh saat bersepeda, menangis ketakutan, mampu berjalan mandiri.", 
    hr: "98 x/menit", 
    rr: "18 x/menit", 
    gcs: "15 (Compos Mentis)", 
    triage: "Hijau", 
    desc: "Prioritas 3 (Tidak Gawat Tidak Darurat) — Pasien luka ringan (minor) dan masih mobile/mampu berjalan sendiri." 
  },
  { 
    name: "Tn. D, 50th (Cedera Kepala Berat)", 
    trauma: "Pengendara motor tanpa helm tabrakan, terdapat deformitas cranium masif, apnea persisten meski airway dibersihkan.", 
    hr: "0 x/menit (Asistol)", 
    rr: "0 x/menit (Apnea)", 
    gcs: "3 (Koma)", 
    triage: "Hitam", 
    desc: "Prioritas 0 (Meninggal) — Pasien tidak bernapas setelah dicoba manuver pembukaan jalan napas sederhana." 
  }
];

// Mock Dialogue for N-Smart Chat Simulator
const chatDialogue = [
  { 
    question: "Apa langkah awal setelah mencuci tangan & memakai sarung tangan bersih?", 
    options: [
      { 
        text: "A. Pasang tourniquet 10-15 cm di atas lokasi penusukan, palpasi vena, lalu desinfeksi.", 
        correct: true, 
        response: "Tepat sekali! Pemasangan tourniquet membantu pembendungan vena (distensi) dan tindakan desinfeksi mencegah terjadinya phlebitis." 
      },
      { 
        text: "B. Tusukkan langsung jarum abocath ke lokasi vena tanpa memasang pembendungan.", 
        correct: false, 
        response: "Kurang tepat. Tanpa tourniquet, vena tidak akan terbendung, sehingga risiko kegagalan penusukan sangat tinggi." 
      }
    ]
  },
  {
    question: "Berapa sudut insersi jarum abocath ke kulit saat penusukan vena?",
    options: [
      { 
        text: "A. Sudut landai sekitar 15-30 derajat dengan bevel jarum menghadap ke atas.", 
        correct: true, 
        response: "Luar biasa! Sudut ini ideal untuk meluncurkan jarum ke dalam lumen pembuluh vena tanpa menembus dinding belakang vena." 
      },
      { 
        text: "B. Sudut tegak lurus 90 derajat langsung menembus dermis.", 
        correct: false, 
        response: "Kurang tepat. Sudut 90 derajat digunakan untuk suntikan intramuskular (IM). Sudut IV yang tepat adalah 15-30 derajat." 
      }
    ]
  }
];

const LandingPage = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Advanced showcase tabs and accordions
  const [activeShowcaseTab, setActiveShowcaseTab] = useState('nrush');
  const [faqOpen, setFaqOpen] = useState(null);

  // N-Rush Triage Simulator States
  const [nrushIndex, setNrushIndex] = useState(0);
  const [nrushFeedback, setNrushFeedback] = useState("");
  const [triageCorrectCount, setTriageCorrectCount] = useState(0);
  const [triageTotalCount, setTriageTotalCount] = useState(0);

  // N-Smart Chat Simulator States
  const [chatStep, setChatStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [chatLog, setChatLog] = useState([
    { sender: 'nerix', text: "Halo! Saya Nerix AI Tutor. Mari diskusikan kasus pemasangan infus. Apa langkah awal setelah mencuci tangan & memakai sarung tangan bersih?" }
  ]);

  // N-Grade Blockchain Verification States
  const [ngradeStatus, setNgradeStatus] = useState("Idle"); // Idle, Verifying, Verified
  const [terminalLogs, setTerminalLogs] = useState([]);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to bottom of terminal when logs update
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // N-Rush Mini-game Handler
  const handleTriageSelection = (color) => {
    const currentPatient = patientScenarios[nrushIndex];
    setTriageTotalCount(prev => prev + 1);
    if (currentPatient.triage === color) {
      setTriageCorrectCount(prev => prev + 1);
      setNrushFeedback(`🎉 TEPAT! ${currentPatient.name} dikategorikan ${color}. ${currentPatient.desc}`);
    } else {
      setNrushFeedback(`❌ KURANG TEPAT. ${currentPatient.name} seharusnya ${currentPatient.triage}. ${currentPatient.desc}`);
    }
    setTimeout(() => {
      setNrushIndex((prev) => (prev + 1) % patientScenarios.length);
      setNrushFeedback("");
    }, 4500);
  };

  // N-Smart Mini-chat Handler
  const handleChatOption = (option) => {
    setChatLog(prev => [...prev, { sender: 'user', text: option.text }]);
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      setChatLog(prev => [...prev, { sender: 'nerix', text: option.response }]);
      
      if (chatStep < chatDialogue.length - 1) {
        const nextStep = chatStep + 1;
        setChatStep(nextStep);
        // Wait another 1.5s to show next question
        setTimeout(() => {
          setIsTyping(true);
          setTimeout(() => {
            setIsTyping(false);
            setChatLog(prev => [...prev, { sender: 'nerix', text: chatDialogue[nextStep].question }]);
          }, 1200);
        }, 1500);
      } else {
        // Complete dialogue simulation
        setTimeout(() => {
          setIsTyping(true);
          setTimeout(() => {
            setIsTyping(false);
            setChatLog(prev => [...prev, { sender: 'nerix', text: "Luar biasa! Simulasi kognitif asuhan infus telah selesai. Klik tombol reset di kanan atas chat untuk mengulang kembali." }]);
          }, 1200);
        }, 1500);
      }
    }, 1500);
  };

  const handleResetChat = () => {
    setChatStep(0);
    setIsTyping(false);
    setChatLog([
      { sender: 'nerix', text: "Halo! Saya Nerix AI Tutor. Mari diskusikan kasus pemasangan infus. Apa langkah awal setelah mencuci tangan & memakai sarung tangan bersih?" }
    ]);
  };

  // N-Grade Hash verification log printer
  const handleBlockchainVerification = () => {
    setNgradeStatus("Verifying");
    setTerminalLogs([]);
    
    const logs = [
      "> [SYSTEM] Inisialisasi RPC provider di blockchain Node #1...",
      "> [SYSTEM] Menghubungkan ke Node Ledger Terdesentralisasi NERVA...",
      "> [LEDGER] Query data hash: 0x3f5b8a92c10d7e4f9b2d887a0a6d7c94e77218b0e...",
      "> [LEDGER] Record ditemukan pada Block #4,821,093. Gas used: 21,382...",
      "> [CRYPTO] Mengunduh Merkle Proof root signatures...",
      "> [CRYPTO] Menghitung SHA-256 hash kredensial mahasiswa...",
      "> [VALID] Hasil validasi: Tanda tangan digital dosen terotentikasi sah.",
      "> [SUCCESS] Block #4,821,093 terverifikasi 100% aman. Kredensial Asli & Sah."
    ];
    
    logs.forEach((log, index) => {
      setTimeout(() => {
        setTerminalLogs(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setNgradeStatus("Verified");
        }
      }, (index + 1) * 600);
    });
  };

  const handleResetNgrade = () => {
    setNgradeStatus("Idle");
    setTerminalLogs([]);
  };

  const faqData = [
    { q: "Apakah platform NERVA dapat diakses di HP / Smartphone?", a: "Sangat bisa! Seluruh modul simulasi kognitif kami seperti N-Labs, N-Smart, dan N-DC dirancang responsif agar dapat diakses dengan mulus dari peramban HP Android maupun iOS Anda kapan saja." },
    { q: "Bagaimana cara sensor manekin terhubung dengan N-Sync?", a: "N-Sync menggunakan modul mikrokontroler sensor hemat biaya yang dipasang pada manekin lab universitas Anda. Sensor ini mengirimkan akurasi koordinat penusukan jarum atau tekanan pijatan RJP secara nirkabel ke aplikasi NERVA." },
    { q: "Apakah sertifikat kompetensi N-Grade diakui resmi?", a: "Ya! Sertifikat N-Grade diangkur langsung ke smart contract blockchain terdesentralisasi, memastikan keaslian rekam jejak KKM dan tanda tangan digital dosen Anda tidak bisa dimanipulasi untuk portofolio melamar kerja di rumah sakit partner." },
    { q: "Apakah modul Dosen mendukung pemantauan langsung?", a: "Tentu saja. Melalui N-Track Dosen, pendidik dapat memantau analitik peta kekuatan kompetensi kelas, meninjau waktu pengerjaan sesi simulasi secara real-time, serta memicu pengiriman intervensi tugas remedial instan." }
  ];

  return (
    <div className="min-h-screen bg-nerva-gray overflow-x-hidden font-sans text-nerva-navy">
      {/* SCROLL PROGRESS INDICATOR */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-nerva-teal via-nerva-cyan to-nerva-royal z-[100] shadow-[0_0_8px_rgba(10,191,188,0.6)] transition-all duration-700" 
        style={{ width: `${scrollProgress}%` }}
      />

      {/* FLOATING NAVBAR */}
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-11/12 max-w-6xl z-50 transition-all duration-300 rounded-2xl px-6 py-3.5 flex items-center justify-between border shadow-nerva 
        ${isScrolled 
          ? 'backdrop-blur-lg bg-white/90 border-white/40 shadow-nerva-lg' 
          : 'backdrop-blur-md bg-white/80 border-nerva-light/40'}`}
      >
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-nerva-royal to-nerva-teal flex items-center justify-center text-white font-extrabold text-base shadow-sm">
            N
          </div>
          <span className="text-nerva-navy font-bold text-xl tracking-wide">NERVA</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          <button onClick={() => scrollToSection('fitur')} className="text-sm font-medium text-nerva-darkgray hover:text-nerva-royal transition-colors">Fitur</button>
          <button onClick={() => scrollToSection('showcase')} className="text-sm font-medium text-nerva-darkgray hover:text-nerva-royal transition-colors">Showcase</button>
          <button onClick={() => scrollToSection('alur')} className="text-sm font-medium text-nerva-darkgray hover:text-nerva-royal transition-colors">Alur</button>
          <button onClick={() => scrollToSection('maskot')} className="text-sm font-medium text-nerva-darkgray hover:text-nerva-royal transition-colors">Maskot</button>
          <button onClick={() => scrollToSection('testimoni')} className="text-sm font-medium text-nerva-darkgray hover:text-nerva-royal transition-colors">Testimoni</button>
          <button onClick={() => scrollToSection('faq')} className="text-sm font-medium text-nerva-darkgray hover:text-nerva-royal transition-colors">FAQ</button>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => navigate('/login')} className="text-sm font-semibold text-nerva-royal hover:text-nerva-blue px-4 py-2 transition-colors">
            Masuk
          </button>
          <button onClick={() => navigate('/register')} className="bg-nerva-royal hover:bg-nerva-blue text-white font-semibold text-xs px-4.5 py-2.5 rounded-xl transition-all shadow-nerva hover:shadow-nerva-lg active:scale-95">
            Daftar Sekarang
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1.5 hover:bg-nerva-light rounded-lg text-nerva-navy">
          <HiMenu className="text-2xl" />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-11/12 bg-white rounded-2xl border border-nerva-light p-5 shadow-nerva-lg z-40 flex flex-col gap-4 md:hidden"
          >
            <button onClick={() => scrollToSection('fitur')} className="text-left font-medium text-nerva-navy p-2 hover:bg-nerva-light rounded-lg transition-colors">Fitur</button>
            <button onClick={() => scrollToSection('showcase')} className="text-left font-medium text-nerva-navy p-2 hover:bg-nerva-light rounded-lg transition-colors">Showcase</button>
            <button onClick={() => scrollToSection('alur')} className="text-left font-medium text-nerva-navy p-2 hover:bg-nerva-light rounded-lg transition-colors">Alur</button>
            <button onClick={() => scrollToSection('maskot')} className="text-left font-medium text-nerva-navy p-2 hover:bg-nerva-light rounded-lg transition-colors">Maskot</button>
            <button onClick={() => scrollToSection('testimoni')} className="text-left font-medium text-nerva-navy p-2 hover:bg-nerva-light rounded-lg transition-colors">Testimoni</button>
            <button onClick={() => scrollToSection('faq')} className="text-left font-medium text-nerva-navy p-2 hover:bg-nerva-light rounded-lg transition-colors">FAQ</button>
            <hr className="border-nerva-light" />
            <div className="flex gap-3">
              <button onClick={() => navigate('/login')} className="flex-1 py-3 text-center font-bold text-nerva-royal border border-nerva-light rounded-xl hover:bg-nerva-light transition-all">
                Masuk
              </button>
              <button onClick={() => navigate('/register')} className="flex-1 py-3 text-center font-bold text-white bg-nerva-royal rounded-xl hover:bg-nerva-blue transition-all shadow-nerva">
                Daftar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative min-h-screen pt-36 pb-20 flex items-center justify-center bg-gradient-to-b from-[#040A14] via-[#0A1628] to-[#12233F] overflow-hidden">
        {/* Ambient Glowing Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
          <motion.div animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/3 w-3 h-3 bg-nerva-teal rounded-full blur-sm" />
          <motion.div animate={{ y: [0, -40, 0], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-2/3 right-1/4 w-4 h-4 bg-nerva-cyan rounded-full blur-[2px]" />
          <motion.div animate={{ y: [0, -25, 0], opacity: [0.4, 0.7, 0.4] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-1/4 left-10 w-2.5 h-2.5 bg-nerva-royal rounded-full blur-[1px]" />
        </div>

        {/* Glow Spheres */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-nerva-teal/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-nerva-cyan/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-20 right-1/4 w-80 h-80 bg-nerva-royal/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
          {/* Left Text Block */}
          <div className="md:col-span-7 text-left space-y-6">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <HiLightningBolt className="text-emerald-400 text-xs animate-bounce" /> AI-Powered Clinical Simulator v2.0
            </motion.div>

            <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight"
            >
              Belajar Klinis.<br />
              Simulasi Nyata.<br />
              <span className="bg-gradient-to-r from-nerva-teal via-nerva-cyan to-white bg-clip-text text-transparent">Siap Menghadapi IGD.</span>
            </motion.h1>

            <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              Platform pembelajaran klinis interaktif terintegrasi tervalidasi blockchain untuk melatih kesiapan asuhan keperawatan darurat mahasiswa Indonesia secara real-time.
            </motion.p>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button onClick={() => navigate('/register')} 
                className="btn-teal text-base px-8 py-4 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(10,191,188,0.25)] hover:shadow-[0_4px_30px_rgba(10,191,188,0.4)]">
                Mulai Belajar Gratis <HiArrowRight />
              </button>
              <button 
                onClick={() => scrollToSection('showcase')} 
                className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-nerva-sm hover:bg-white/10 hover:border-white transition-all text-base"
              >
                Coba Simulator
              </button>
            </motion.div>
          </div>

          {/* Right Clinical Dashboard Preview */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-5 relative"
          >
            {/* Monitor Mockup */}
            <div className="relative w-full max-w-md mx-auto aspect-[4/3] rounded-2xl border border-white/10 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-md overflow-hidden group">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">ECG MONITOR — LIVE SIMULATION</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">80 BPM</span>
              </div>

              {/* Heartbeat Grid Background */}
              <div className="relative h-24 w-full bg-slate-900/40 border border-white/5 rounded-xl overflow-hidden mb-4">
                {/* SVG Heartbeat Wave */}
                <svg className="absolute inset-0 w-full h-full text-nerva-teal" viewBox="0 0 300 100" preserveAspectRatio="none">
                  <path 
                    d="M0,50 L50,50 L60,30 L70,80 L80,50 L110,50 L120,20 L130,90 L140,50 L180,50 L190,40 L195,65 L200,50 L250,50 L260,30 L270,80 L280,50 L300,50" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5"
                    strokeDasharray="500"
                    strokeDashoffset="0"
                    style={{
                      animation: 'dash 3s linear infinite',
                      strokeShadow: '0 0 8px rgba(10,191,188,0.8)'
                    }}
                  />
                </svg>
                {/* Grid Overlay */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                  backgroundSize: '8px 8px'
                }} />
              </div>

              {/* Mini widgets */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-left">
                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">KOMPETENSI KELAS</p>
                  <p className="text-base font-bold text-white mt-1">78% Rata-rata</p>
                  <div className="w-full bg-white/10 rounded-full h-1 mt-2">
                    <div className="bg-nerva-teal h-1 rounded-full" style={{ width: '78%' }} />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-nerva-royal/10 to-transparent border border-nerva-teal/20 rounded-xl p-3 text-left">
                  <p className="text-[8px] font-bold text-nerva-teal uppercase tracking-wider">🎯 NERIX TUTOR AI</p>
                  <p className="text-[10px] text-slate-300 mt-1 leading-normal">"Ulangi materi N-Labs Triase START untuk menaikkan akurasi klinis."</p>
                </div>
              </div>

              {/* Backdrop glow */}
              <div className="absolute -inset-10 bg-nerva-royal/10 rounded-full blur-3xl -z-10 group-hover:bg-nerva-teal/20 transition-all duration-500" />
            </div>

            {/* Float Element decorations */}
            <div className="absolute -top-6 -right-6 bg-[#1A3A6E]/80 border border-white/10 backdrop-blur-md rounded-2xl p-3.5 shadow-lg hidden lg:block text-left animate-bounce" style={{ animationDuration: '4s' }}>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Blockchain Validated</p>
              <div className="flex items-center gap-1 mt-1 text-emerald-400 text-xs font-semibold">
                <HiCheckCircle className="text-sm" /> Ledger Anchored
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MASALAH SECTION */}
      <section className="relative py-24 px-6 bg-white overflow-hidden">
        {/* Dot pattern background */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(#0A1628 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px'
        }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16 space-y-3"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-nerva-navy via-nerva-royal to-nerva-teal bg-clip-text text-transparent">
              Tantangan Pendidikan Keperawatan
            </h2>
            <p className="text-nerva-darkgray text-base md:text-lg max-w-2xl mx-auto">
              NERVA hadir untuk memotong kesenjangan asuhan klinis yang dihadapi oleh institusi pendidikan keperawatan di Indonesia.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { emoji: '🏥', title: 'Lab Praktik Terbatas', desc: 'Kuota alat lab minim dan antrean besar membuat mahasiswa jarang mendapat kesempatan pengulangan yang cukup.' },
              { emoji: '⏰', title: 'Umpan Balik Terhambat', desc: 'Menunggu penilaian instruktur secara manual memakan waktu berminggu-minggu, menghambat evaluasi mandiri.' },
              { emoji: '📚', title: 'Gap Teori vs Praktik', desc: 'Buku teks sulit menggambarkan dinamika IGD darurat. Mahasiswa sering panik saat menghadapi pasien riil pertama kali.' },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={fadeUp} 
                custom={i}
                className="bg-white rounded-2xl p-8 border border-nerva-light shadow-nerva hover:shadow-nerva-lg hover:-translate-y-1.5 transition-all duration-300 hover:border-nerva-royal/30 text-center"
              >
                <div className="w-16 h-16 mx-auto bg-nerva-light rounded-2xl flex items-center justify-center text-4xl mb-6 shadow-sm">
                  {item.emoji}
                </div>
                <h3 className="text-lg font-bold text-nerva-navy mb-3">{item.title}</h3>
                <p className="text-nerva-darkgray text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FITUR SECTION */}
      <section id="fitur" className="py-24 px-6 bg-nerva-gray">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16 space-y-3"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-nerva-navy via-nerva-royal to-nerva-teal bg-clip-text text-transparent">
              Solusi Terintegrasi — 7 Modul Utama NERVA
            </h2>
            <p className="text-nerva-darkgray text-base md:text-lg max-w-2xl mx-auto">
              Ekosistem pembelajaran klinis cerdas yang melatih asuhan, refleks kognitif, literasi digital, hingga pengakuan berbasis blockchain.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-6">
            {fiturNerva.map((fitur, i) => (
              <motion.div 
                key={i} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={fadeUp} 
                custom={i * 0.3}
                className="group bg-white rounded-2xl p-6 shadow-nerva border border-nerva-light hover:shadow-nerva-lg hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${fitur.color} flex items-center justify-center text-xl mb-5 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    {fitur.icon}
                  </div>
                  <h3 className="font-bold text-nerva-navy text-base mb-2 group-hover:text-nerva-royal transition-colors">{fitur.nama}</h3>
                  <p className="text-nerva-darkgray text-xs leading-relaxed">{fitur.desc}</p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-nerva-royal opacity-0 group-hover:opacity-100 transition-opacity">
                  Akses Modul <HiArrowRight />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE SHOWCASE MODUL (SIMULATOR) SECTION */}
      <section id="showcase" className="py-24 px-6 bg-white relative overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(#0A1628 1.5px, transparent 1.5px)',
          backgroundSize: '20px 20px'
        }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-12 space-y-3"
          >
            <span className="inline-flex items-center gap-1 bg-nerva-royal/10 text-nerva-royal text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              <HiSparkles /> Uji Coba Simulasi Langsung
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-nerva-navy via-nerva-royal to-nerva-teal bg-clip-text text-transparent">
              Showcase Modul Interaktif
            </h2>
            <p className="text-nerva-darkgray text-sm md:text-base max-w-xl mx-auto">
              Rasakan pengalaman nyata pengerjaan simulasi modul NERVA langsung dari peramban Anda di bawah ini.
            </p>
          </motion.div>

          {/* Styled Pill Tabs */}
          <div className="flex justify-center gap-2 md:gap-4 mb-8">
            {[
              { id: 'nrush', label: '🚨 N-Rush Triage' },
              { id: 'nsmart', label: '⚡ N-Smart AI Chat' },
              { id: 'ngrade', label: '🎓 N-Grade Ledger' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveShowcaseTab(tab.id);
                  if (tab.id === 'nsmart') handleResetChat();
                  if (tab.id === 'ngrade') handleResetNgrade();
                }}
                className={`px-4 py-2 text-xs md:text-sm font-bold rounded-full transition-all border ${
                  activeShowcaseTab === tab.id 
                    ? 'bg-nerva-navy border-nerva-navy text-white shadow-md' 
                    : 'bg-white border-nerva-light text-nerva-darkgray hover:text-nerva-navy hover:bg-nerva-light'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Interactive Screen Container */}
          <div className="bg-[#0A1628] rounded-3xl border border-slate-800 p-6 md:p-8 shadow-2xl relative overflow-hidden">
            {/* Screen lights glow effect */}
            <div className="absolute top-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-transparent via-nerva-teal/60 to-transparent" />
            
            <AnimatePresence mode="wait">
              {activeShowcaseTab === 'nrush' && (
                <motion.div 
                  key="nrush"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid md:grid-cols-12 gap-6"
                >
                  {/* Left Column: Patient Case & Vitals */}
                  <div className="md:col-span-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                        <h3 className="text-xs font-bold text-nerva-teal uppercase tracking-widest">N-RUSH: EMERGENCY MONITOR</h3>
                      </div>
                      <span className="text-[10px] bg-slate-800 text-slate-300 font-bold px-2.5 py-0.5 rounded">Pasien {nrushIndex + 1} dari {patientScenarios.length}</span>
                    </div>

                    {/* Vitals Screen Panel */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 text-left relative overflow-hidden">
                      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                        <h4 className="text-white font-extrabold text-base tracking-wide">{patientScenarios[nrushIndex].name}</h4>
                        <span className="text-[10px] font-mono text-slate-500">GCS Score: {patientScenarios[nrushIndex].gcs}</span>
                      </div>
                      
                      <p className="text-slate-300 text-xs leading-relaxed font-medium">
                        <span className="text-slate-500 block text-[9px] uppercase font-bold mb-1">Mekanisme Cedera / Gejala Utama:</span>
                        "{patientScenarios[nrushIndex].trauma}"
                      </p>

                      {/* Vital Signs Dials */}
                      <div className="grid grid-cols-3 gap-2.5 pt-2">
                        <div className="bg-slate-950 border border-slate-800/50 rounded-xl p-3 text-center">
                          <p className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Heart Rate</p>
                          <p className="text-sm font-extrabold text-emerald-400 font-mono mt-1">{patientScenarios[nrushIndex].hr}</p>
                        </div>
                        <div className="bg-slate-950 border border-slate-800/50 rounded-xl p-3 text-center">
                          <p className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Resp Rate</p>
                          <p className="text-sm font-extrabold text-cyan-400 font-mono mt-1">{patientScenarios[nrushIndex].rr}</p>
                        </div>
                        <div className="bg-slate-950 border border-slate-800/50 rounded-xl p-3 text-center">
                          <p className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">Keadaan Umum</p>
                          <p className="text-[10px] font-extrabold text-white mt-2 truncate">{patientScenarios[nrushIndex].gcs.split(' ')[1] || 'Sadar'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                      {[
                        { color: "Merah", bg: "bg-red-600 hover:bg-red-700 shadow-red-900/30", label: "Merah (P1)" },
                        { color: "Kuning", bg: "bg-amber-500 hover:bg-amber-600 shadow-amber-900/30", label: "Kuning (P2)" },
                        { color: "Hijau", bg: "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/30", label: "Hijau (P3)" },
                        { color: "Hitam", bg: "bg-slate-700 hover:bg-slate-800 shadow-slate-900/30", label: "Hitam (P0)" }
                      ].map(btn => (
                        <button
                          key={btn.color}
                          onClick={() => handleTriageSelection(btn.color)}
                          disabled={!!nrushFeedback}
                          className={`${btn.bg} text-white font-extrabold text-xs py-3.5 rounded-xl transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:scale-100`}
                        >
                          {btn.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Game Stats & Live Triage Output */}
                  <div className="md:col-span-4 flex flex-col justify-between space-y-4">
                    <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-5 flex-1 flex flex-col justify-between min-h-[220px]">
                      <div>
                        <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-3">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Statistik Sesi</span>
                          <HiTrendingUp className="text-nerva-teal" />
                        </div>
                        <div className="space-y-2.5">
                          <div className="flex justify-between">
                            <span className="text-slate-400 text-xs">Total Keputusan</span>
                            <span className="text-white font-bold text-xs">{triageTotalCount} Pasien</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 text-xs">Keputusan Tepat</span>
                            <span className="text-emerald-400 font-bold text-xs">{triageCorrectCount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 text-xs">Akurasi Rata-rata</span>
                            <span className="text-nerva-teal font-extrabold text-xs">
                              {triageTotalCount > 0 ? `${Math.round((triageCorrectCount / triageTotalCount) * 100)}%` : '0%'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Live feedback bubble */}
                      <div className="mt-4">
                        {nrushFeedback ? (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={`p-3 rounded-xl border text-[10px] leading-relaxed font-semibold text-left ${
                              nrushFeedback.includes("🎉") 
                                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                                : "bg-red-500/10 border-red-500/20 text-red-400"
                            }`}
                          >
                            {nrushFeedback}
                          </motion.div>
                        ) : (
                          <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-3 text-center text-[10px] text-slate-500 italic">
                            Klasifikasikan pasien di kiri untuk melihat validasi triase klinis.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeShowcaseTab === 'nsmart' && (
                <motion.div 
                  key="nsmart"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid md:grid-cols-12 gap-6"
                >
                  {/* Left Column: Chat dialog */}
                  <div className="md:col-span-8 flex flex-col h-[350px] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden relative">
                    {/* Chat Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nerva-royal to-nerva-teal flex items-center justify-center text-sm shadow-md">🐬</div>
                        <div className="text-left">
                          <h4 className="text-xs font-bold text-white leading-normal flex items-center gap-1">Nerix AI Tutor <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /></h4>
                          <p className="text-[8px] text-slate-400">Pembimbing Kasus Infus</p>
                        </div>
                      </div>
                      <button 
                        onClick={handleResetChat} 
                        className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-1 text-[10px] font-bold"
                      >
                        <HiRefresh /> Reset Chat
                      </button>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin text-left">
                      {chatLog.map((chat, idx) => (
                        <motion.div 
                          key={idx} 
                          initial={{ opacity: 0, y: 5 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          className={`flex ${chat.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs ${
                            chat.sender === 'user' 
                              ? 'bg-nerva-teal text-white rounded-br-none shadow-sm' 
                              : 'bg-slate-950 border border-slate-850 text-slate-300 rounded-bl-none'
                          }`}>
                            {chat.text}
                          </div>
                        </motion.div>
                      ))}

                      {/* Typing indicator bubble */}
                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="bg-slate-950 border border-slate-850 rounded-2xl rounded-bl-none px-4 py-3.5 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Interaction controller */}
                  <div className="md:col-span-4 flex flex-col justify-center text-left space-y-4">
                    <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-5 space-y-3.5">
                      <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
                        <span className="text-[10px] font-bold text-nerva-teal uppercase tracking-wider">Panel Interaksi</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        Pilih opsi tindakan keperawatan yang tepat untuk menanggapi asisten tutor AI Anda di sebelah kiri.
                      </p>

                      {/* Options rendering */}
                      <div className="space-y-2 pt-2">
                        {chatStep < chatDialogue.length && !isTyping && chatLog[chatLog.length - 1].sender === 'nerix' ? (
                          chatDialogue[chatStep].options.map((opt, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleChatOption(opt)}
                              className="w-full text-left bg-slate-900 hover:bg-slate-950 border border-slate-800 hover:border-nerva-teal/30 text-slate-300 hover:text-white px-4 py-3 rounded-xl transition-all text-xs leading-relaxed font-medium hover:translate-x-1"
                            >
                              {opt.text}
                            </button>
                          ))
                        ) : (
                          <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-4 text-center text-xs text-slate-500 italic">
                            {isTyping ? "Nerix sedang memproses asuhan Anda..." : "Menunggu tanggapan lanjut..."}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeShowcaseTab === 'ngrade' && (
                <motion.div 
                  key="ngrade"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid md:grid-cols-12 gap-6"
                >
                  {/* Left Column: Holographic Certificate */}
                  <div className="md:col-span-7 flex flex-col justify-center items-center">
                    <div className={`w-full max-w-sm rounded-2xl p-6 relative overflow-hidden transition-all duration-700 bg-white border ${
                      ngradeStatus === 'Verified' 
                        ? 'border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.25)]' 
                        : 'border-nerva-light shadow-md'
                    }`}>
                      {/* Decorative Gold Certificate Borders */}
                      <div className="absolute top-2 left-2 right-2 bottom-2 border border-amber-500/10 pointer-events-none rounded-xl" />
                      <div className="absolute top-3 left-3 right-3 bottom-3 border-2 border-amber-500/15 pointer-events-none rounded-lg" />
                      
                      {/* Header Credential */}
                      <div className="flex items-center justify-between border-b border-amber-500/20 pb-3.5 mb-4 relative z-10">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-[10px] font-bold text-white">N</div>
                          <span className="text-[9px] text-amber-600 font-extrabold tracking-widest uppercase">NERVA DEGREE SYSTEM</span>
                        </div>
                        <HiFingerPrint className={`${ngradeStatus === 'Verified' ? 'text-emerald-500' : 'text-slate-400'} text-xl transition-colors`} />
                      </div>

                      {/* Certificate Text info */}
                      <div className="space-y-2 text-left relative z-10">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">SURAT PERNYATAAN LULUS</p>
                        <h4 className="text-nerva-navy font-extrabold text-sm md:text-base leading-tight">Sertifikat Kompetensi Triase IGD</h4>
                        
                        <div className="space-y-1.5 pt-2">
                          <p className="text-slate-600 text-xs">Diberikan kepada:</p>
                          <p className="text-nerva-navy font-bold text-xs">Siti Nurhaliza (NIM: 120914023)</p>
                          <p className="text-slate-600 text-xs">Universitas Airlangga — Fakultas Keperawatan</p>
                        </div>

                        <div className="flex justify-between items-end pt-4 border-t border-slate-100 mt-2">
                          <div>
                            <p className="text-slate-400 text-[8px] uppercase tracking-wider">Blockchain Anchor Status</p>
                            <span className={`text-[10px] font-bold ${ngradeStatus === 'Verified' ? 'text-emerald-600' : 'text-amber-600'}`}>
                              {ngradeStatus === 'Verified' ? '● VERIFIED ON LEDGER' : '○ UNVERIFIED'}
                            </span>
                          </div>
                          <span className="text-[9px] bg-slate-100 text-nerva-royal font-bold px-2 py-0.5 rounded">KKM: 94%</span>
                        </div>
                      </div>

                      {/* Golden Watermark Seal stamp */}
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-7xl opacity-[0.02] pointer-events-none select-none">🎓</div>
                      {ngradeStatus === 'Verified' && (
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-4 border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center text-emerald-500 text-2xl font-bold select-none rotate-12 animate-[pulse_2s_infinite]">
                          ✓
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Console / Action Area */}
                  <div className="md:col-span-5 flex flex-col justify-between space-y-4 text-left">
                    {/* Scrolling terminal console */}
                    <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 flex flex-col h-[200px] font-mono">
                      <div className="flex items-center gap-1.5 border-b border-slate-900 pb-2 mb-2 text-slate-500">
                        <HiTerminal className="text-xs" />
                        <span className="text-[9px] font-bold uppercase tracking-wider">Ledger Console Logs</span>
                      </div>
                      
                      <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin text-[10px] text-slate-300">
                        {terminalLogs.length === 0 ? (
                          <p className="text-slate-600 italic">Console idle. Tekan tombol verifikasi di bawah untuk melacak hash sertifikat.</p>
                        ) : (
                          terminalLogs.map((log, idx) => (
                            <p 
                              key={idx} 
                              className={
                                log.includes("[SUCCESS]") ? "text-emerald-400 font-bold" :
                                log.includes("[VALID]") ? "text-cyan-400 font-bold" : "text-slate-300"
                              }
                            >
                              {log}
                            </p>
                          ))
                        )}
                        <div ref={terminalEndRef} />
                      </div>
                    </div>

                    {/* Verification Action Buttons */}
                    <div className="space-y-2">
                      {ngradeStatus === "Idle" && (
                        <button
                          onClick={handleBlockchainVerification}
                          className="w-full bg-nerva-teal hover:bg-nerva-cyan text-white text-xs font-bold py-3.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                        >
                          <HiFingerPrint className="text-sm" /> Verifikasi Keabsahan di Blockchain
                        </button>
                      )}

                      {ngradeStatus === "Verifying" && (
                        <div className="w-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold py-3.5 rounded-xl text-center flex items-center justify-center gap-2 animate-pulse">
                          <span className="w-3.5 h-3.5 border-2 border-nerva-cyan border-t-transparent rounded-full animate-spin" />
                          Memproses Merkle Cryptographic Proof...
                        </div>
                      )}

                      {ngradeStatus === "Verified" && (
                        <div className="flex gap-2">
                          <div className="flex-1 flex items-center justify-center gap-1.5 text-xs font-extrabold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 py-3.5 rounded-xl">
                            <HiCheckCircle className="text-sm" /> SERTIFIKAT SAH & TERANGKUR
                          </div>
                          <button
                            onClick={handleResetNgrade}
                            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 p-3.5 rounded-xl transition-colors flex items-center justify-center"
                            title="Reset"
                          >
                            <HiRefresh className="text-sm" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ALUR BELAJAR SECTION */}
      <section id="alur" className="py-24 px-6 bg-nerva-gray relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{
          backgroundImage: 'radial-gradient(#0A1628 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px'
        }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16 space-y-3"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-nerva-navy via-nerva-royal to-nerva-teal bg-clip-text text-transparent">
              Alur Pembelajaran Terstruktur
            </h2>
            <p className="text-nerva-darkgray text-base md:text-lg max-w-2xl mx-auto">
              Tujuh langkah sistematis untuk mengasah kompetensi kognitif dan motorik klinis Anda.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-nerva-royal via-nerva-teal to-nerva-royal opacity-40" />
            
            <div className="grid md:grid-cols-7 sm:grid-cols-4 grid-cols-2 gap-6">
              {alurBelajar.map((step, i) => (
                <motion.div 
                  key={i} 
                  initial="hidden" 
                  whileInView="visible" 
                  viewport={{ once: true }} 
                  variants={fadeUp} 
                  custom={i * 0.4}
                  className="flex flex-col items-center text-center relative group"
                >
                  <div className="w-20 h-20 rounded-2xl bg-white shadow-nerva border-2 border-nerva-light flex flex-col items-center justify-center mb-4 group-hover:border-nerva-royal group-hover:shadow-nerva-lg transition-all cursor-pointer relative z-10">
                    <span className="text-2xl mb-0.5">{step.icon}</span>
                    <span className="text-[10px] font-bold text-nerva-royal uppercase tracking-wider">#{step.no}</span>
                  </div>
                  <h4 className="text-xs font-bold text-nerva-navy px-1">{step.label}</h4>
                  <p className="text-[10px] text-nerva-darkgray mt-1 font-semibold bg-nerva-light px-2 py-0.5 rounded-full">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MASKOT SECTION */}
      <section id="maskot" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16 space-y-3"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-nerva-navy via-nerva-royal to-nerva-teal bg-clip-text text-transparent">
              Temui Sahabat Belajarmu
            </h2>
            <p className="text-nerva-darkgray text-base md:text-lg">
              Dua maskot interaktif yang akan membimbing dan menantang pemikiran klinismu.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Nerix */}
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp} 
              custom={0}
              className="bg-white rounded-2xl p-8 border border-nerva-light shadow-nerva hover:border-nerva-royal/20 transition-all text-center flex flex-col items-center relative overflow-hidden group"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-nerva-royal to-nerva-blue flex items-center justify-center text-5xl shadow-md mb-6 group-hover:scale-105 transition-transform duration-300">
                🐬
              </div>
              <h3 className="text-xl font-bold text-nerva-navy">Nerix</h3>
              <p className="text-xs font-semibold text-nerva-royal bg-nerva-light px-3 py-1 rounded-full mt-2 mb-4">Sang Pemandu Klinis</p>
              <p className="text-nerva-darkgray text-xs leading-relaxed max-w-sm">
                Nerix adalah lumba-lumba pintar yang membantumu memahami teori, standar prosedur klinis keperawatan, serta memberikan navigasi materi terstruktur.
              </p>
              {/* Card Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-nerva-royal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>

            {/* Vayra */}
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp} 
              custom={1}
              className="bg-white rounded-2xl p-8 border border-nerva-light shadow-nerva hover:border-nerva-teal/20 transition-all text-center flex flex-col items-center relative overflow-hidden group"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-nerva-teal to-nerva-cyan flex items-center justify-center text-5xl shadow-md mb-6 group-hover:scale-105 transition-transform duration-300">
                🦈
              </div>
              <h3 className="text-xl font-bold text-nerva-navy">Vayra</h3>
              <p className="text-xs font-semibold text-nerva-teal bg-[#E2FBFB] px-3 py-1 rounded-full mt-2 mb-4">Sang Penguji Tangguh</p>
              <p className="text-nerva-darkgray text-xs leading-relaxed max-w-sm">
                Vayra adalah hiu berani yang menantang pemikiran klinismu dengan studi kasus gawat darurat yang rumit, melatih asuhan darurat di bawah tekanan waktu.
              </p>
              {/* Card Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-nerva-teal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS COUNTER */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#0A1628] to-[#12233F] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-nerva-teal rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-nerva-royal rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Dipercaya Oleh Institusi Keperawatan Nasional
            </h2>
            <p className="text-nerva-darkgray text-sm mt-2">Dampak nyata NERVA dalam memajukan kompetensi digital keperawatan</p>
          </motion.div>

          <div className="grid md:grid-cols-4 grid-cols-2 gap-8">
            {[
              { value: '500+', label: 'Mahasiswa Aktif', icon: '👨‍🎓' },
              { value: '10+', label: 'Institusi Partner', icon: '🏥' },
              { value: '1,200+', label: 'Sesi Simulasi Selesai', icon: '⚡' },
              { value: '94%', label: 'Tingkat Kelulusan KKM', icon: '⭐' },
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={fadeUp} 
                custom={i}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
              >
                <span className="text-3xl block mb-2">{stat.icon}</span>
                <p className="text-3xl md:text-4xl font-extrabold text-white">{stat.value}</p>
                <p className="text-slate-400 text-xs mt-1 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimoni" className="py-24 px-6 bg-white relative">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16 space-y-3"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-nerva-navy via-nerva-royal to-nerva-teal bg-clip-text text-transparent">
              Testimoni Pengguna
            </h2>
            <p className="text-nerva-darkgray text-base md:text-lg max-w-2xl mx-auto">
              Apa kata mereka yang telah bertransformasi dengan platform edukasi interaktif NERVA.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                nama: 'Siti Nurhaliza',
                role: 'Mahasiswa Keperawatan',
                institusi: 'Universitas Airlangga',
                foto: '👩‍🎓',
                teks: 'N-Rush benar-benar mengubah refleks saya dalam belajar triase IGD. Simulasi kasus multi-pasien sangat dinamis dan memacu adrenalin. Skor praktikum asuhan keperawatan saya naik pesat!',
                rating: 5,
              },
              {
                nama: 'dr. Siti Rahayu, M.Kep',
                role: 'Dosen Keperawatan Kritis',
                institusi: 'Universitas Airlangga',
                foto: '👩‍🏫',
                teks: 'Dasbor analitik N-Track Dosen memudahkan pemantauan 7 area kompetensi asuhan kelas secara real-time. Deteksi dini mahasiswa yang membutuhkan remedial jadi sangat presisi.',
                rating: 5,
              },
              {
                nama: 'Rina Amelia',
                role: 'Mahasiswa Profesi Ners',
                institusi: 'Universitas Padjadjaran',
                foto: '👩‍⚕️',
                teks: 'Simulasi motorik di N-Smart dan feedback cerdas N-Sense membuat pemahaman saya tentang pemasangan infus sangat matang sebelum mempraktikkannya langsung pada pasien nyata di RS.',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <motion.div 
                key={i} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={fadeUp} 
                custom={i}
                className="bg-white rounded-2xl p-8 border border-nerva-light shadow-nerva hover:shadow-nerva-lg transition-all relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }, (_, j) => (
                      <HiStar key={j} className="text-nerva-yellow text-sm" />
                    ))}
                  </div>
                  
                  <p className="text-nerva-darkgray text-xs leading-relaxed italic mb-6">
                    "{testimonial.teks}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-nerva-light">
                  <span className="text-3xl">{testimonial.foto}</span>
                  <div>
                    <p className="font-bold text-nerva-navy text-xs">{testimonial.nama}</p>
                    <p className="text-[10px] text-nerva-royal font-semibold">{testimonial.role}</p>
                    <p className="text-[9px] text-nerva-darkgray mt-0.5">{testimonial.institusi}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 px-6 bg-nerva-gray relative overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-12 space-y-3"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-nerva-navy via-nerva-royal to-nerva-teal bg-clip-text text-transparent">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-nerva-darkgray text-sm md:text-base">
              Menjawab pertanyaan umum seputar teknis integrasi, keabsahan data, dan aksesibilitas aplikasi.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqData.map((item, idx) => (
              <motion.div 
                key={idx}
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={fadeUp} 
                custom={idx}
                className="bg-white border border-nerva-light rounded-2xl p-5 shadow-nerva cursor-pointer hover:border-nerva-royal/30 transition-all"
                onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
              >
                <div className="flex justify-between items-center gap-4">
                  <h3 className="font-bold text-nerva-navy text-xs md:text-sm">{item.q}</h3>
                  {faqOpen === idx ? (
                    <HiChevronUp className="text-nerva-royal text-lg flex-shrink-0" />
                  ) : (
                    <HiChevronDown className="text-nerva-darkgray text-lg flex-shrink-0" />
                  )}
                </div>
                
                <AnimatePresence>
                  {faqOpen === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-nerva-darkgray text-[11px] md:text-xs leading-relaxed pt-2 border-t border-nerva-light">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6 bg-gradient-to-r from-nerva-royal to-nerva-teal relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute top-0 left-1/4 w-80 h-80 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Siap Memulai Perjalanan Belajar Klinis?
            </h2>
            <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto">
              Bergabung sekarang dengan ribuan mahasiswa keperawatan di Indonesia dan rasakan kemudahan belajar klinis.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
            <button onClick={() => navigate('/register')}
              className="bg-white text-nerva-royal px-10 py-4 rounded-nerva-sm font-extrabold text-base hover:bg-nerva-light transition-all duration-200 shadow-xl hover:shadow-2xl active:scale-95 inline-flex items-center gap-2"
            >
              Daftar Sekarang — Gratis <HiArrowRight />
            </button>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050B14] py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-nerva-teal to-nerva-cyan flex items-center justify-center text-white font-bold text-base shadow-sm">
              N
            </div>
            <span className="text-white text-lg font-bold">NERVA</span>
          </div>
          <div className="text-center md:text-right">
            <p className="text-slate-400 text-xs">
              Nursing Education & Responsive Virtual Application
            </p>
            <p className="text-slate-500 text-[10px] mt-1">
              © 2026 Tim NERVA — Universitas Airlangga. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
