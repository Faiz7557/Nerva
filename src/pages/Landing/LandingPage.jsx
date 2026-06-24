import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight, HiAcademicCap, HiClock, HiBookOpen } from 'react-icons/hi';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } })
};

const fiturNerva = [
  { icon: '📚', nama: 'N-Labs', desc: 'Perpustakaan Klinis Cerdas — Akses materi keperawatan tervalidasi kapan saja', color: 'from-blue-500 to-blue-700' },
  { icon: '🗺️', nama: 'N-Path', desc: 'Panduan Tindakan Step-by-Step — Pelajari SOP klinis dengan checklist interaktif', color: 'from-teal-500 to-teal-700' },
  { icon: '⚡', nama: 'N-Smart', desc: 'Simulasi Keterampilan Virtual — Latih skill klinik tanpa risiko pasien nyata', color: 'from-yellow-500 to-orange-600' },
  { icon: '🔗', nama: 'N-Sync', desc: 'Hybrid Simulation System — Integrasikan manekin fisik dengan aplikasi digital', color: 'from-purple-500 to-purple-700' },
  { icon: '🏥', nama: 'N-Case', desc: 'Simulasi Kasus Klinis — Hadapi kasus pasien realistis dan buat keputusan klinik', color: 'from-red-500 to-red-700' },
  { icon: '🔥', nama: 'N-Rush', desc: 'Emergency Game Simulation — Kelola IGD dengan multi-pasien simultan', color: 'from-orange-500 to-red-600' },
  { icon: '🧠', nama: 'N-Sense', desc: 'Intelligent Feedback — Dapatkan analisis performa otomatis dan rekomendasi', color: 'from-indigo-500 to-indigo-700' },
  { icon: '📊', nama: 'N-Track', desc: 'Performance Analytics — Pantau perkembangan kompetensi secara real-time', color: 'from-green-500 to-green-700' },
];

const alurBelajar = [
  { no: 1, icon: '📚', label: 'Baca Materi', desc: 'N-Labs' },
  { no: 2, icon: '🗺️', label: 'Pelajari SOP', desc: 'N-Path' },
  { no: 3, icon: '⚡', label: 'Simulasi Skill', desc: 'N-Smart' },
  { no: 4, icon: '🔗', label: 'Praktik Hybrid', desc: 'N-Sync' },
  { no: 5, icon: '🏥', label: 'Kasus Klinis', desc: 'N-Case' },
  { no: 6, icon: '🔥', label: 'Emergency Game', desc: 'N-Rush' },
  { no: 7, icon: '🧠', label: 'Analisis Feedback', desc: 'N-Sense' },
  { no: 8, icon: '📊', label: 'Pantau Performa', desc: 'N-Track' },
];

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-nerva-navy via-nerva-blue to-nerva-royal overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-nerva-teal/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-nerva-cyan/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-10 right-1/4 w-72 h-72 bg-nerva-royal/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            {/* Logo */}
            <div className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-nerva-teal to-nerva-cyan 
                            flex items-center justify-center shadow-2xl">
              <span className="text-white text-5xl font-extrabold">N</span>
            </div>
          </motion.div>

          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1}
            className="text-6xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            NERVA
          </motion.h1>

          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2}
            className="text-xl md:text-2xl text-nerva-teal font-medium mb-4">
            Belajar Klinis. Simulasi Nyata. Siap Menghadapi IGD.
          </motion.p>

          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={3}
            className="text-nerva-darkgray text-lg max-w-2xl mx-auto mb-10">
            Platform pembelajaran klinis terintegrasi untuk mahasiswa keperawatan Indonesia
          </motion.p>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/register')} 
              className="btn-teal text-lg px-8 py-4 flex items-center justify-center gap-2">
              Mulai Belajar Gratis <HiArrowRight />
            </button>
            <button onClick={() => {
              document.getElementById('fitur')?.scrollIntoView({ behavior: 'smooth' });
            }} className="btn-secondary border-white text-white hover:bg-white/10 text-lg px-8 py-4">
              Pelajari Lebih
            </button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-3 bg-white/50 rounded-full animate-bounce" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* MASALAH SECTION */}
      <section className="py-24 px-6 bg-nerva-light">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16">
            <h2 className="text-4xl font-bold text-nerva-navy mb-4">
              Masalah yang Dihadapi Mahasiswa Keperawatan
            </h2>
            <p className="text-nerva-darkgray text-lg max-w-2xl mx-auto">
              Tiga tantangan utama yang menghambat kesiapan klinis mahasiswa
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <HiAcademicCap className="text-4xl" />, emoji: '🏥', title: 'Kurang Latihan Nyata', desc: 'Praktik lab terbatas, mahasiswa tidak mendapat cukup pengulangan untuk membangun muscle memory' },
              { icon: <HiClock className="text-4xl" />, emoji: '⏰', title: 'Feedback Lambat', desc: 'Menunggu dosen untuk koreksi membuat pembelajaran tidak efisien dan menghambat perkembangan' },
              { icon: <HiBookOpen className="text-4xl" />, emoji: '📚', title: 'Teori Tidak Aplikatif', desc: 'Gap besar antara teori di kelas dan kondisi klinis nyata yang dihadapi di lapangan' },
            ].map((item, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
                className="bg-white rounded-nerva p-8 shadow-nerva border border-nerva-light text-center hover:shadow-nerva-lg transition-all">
                <div className="text-5xl mb-6">{item.emoji}</div>
                <h3 className="text-xl font-bold text-nerva-navy mb-3">{item.title}</h3>
                <p className="text-nerva-darkgray">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FITUR SECTION */}
      <section id="fitur" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16">
            <h2 className="text-4xl font-bold text-nerva-navy mb-4">
              Solusi Terintegrasi — 8 Fitur NERVA
            </h2>
            <p className="text-nerva-darkgray text-lg max-w-2xl mx-auto">
              Ekosistem pembelajaran klinis yang dirancang khusus untuk mempersiapkan perawat masa depan
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
            {fiturNerva.map((fitur, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.5}
                className="group bg-white rounded-nerva p-6 shadow-nerva border border-nerva-light 
                           hover:shadow-nerva-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${fitur.color} 
                                flex items-center justify-center text-2xl mb-4 shadow-md 
                                group-hover:scale-110 transition-transform duration-300`}>
                  {fitur.icon}
                </div>
                <h3 className="font-bold text-nerva-navy text-lg mb-2">{fitur.nama}</h3>
                <p className="text-nerva-darkgray text-sm leading-relaxed">{fitur.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ALUR BELAJAR SECTION */}
      <section className="py-24 px-6 bg-nerva-gray">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16">
            <h2 className="text-4xl font-bold text-nerva-navy mb-4">
              Alur Pembelajaran Terstruktur
            </h2>
            <p className="text-nerva-darkgray text-lg">
              Delapan langkah sistematis menuju kompetensi klinis
            </p>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-nerva-royal via-nerva-teal to-nerva-royal" />
            
            <div className="grid md:grid-cols-8 sm:grid-cols-4 grid-cols-2 gap-4">
              {alurBelajar.map((step, i) => (
                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.5}
                  className="flex flex-col items-center text-center relative">
                  <div className="w-24 h-24 rounded-2xl bg-white shadow-nerva border-2 border-nerva-light 
                                  flex flex-col items-center justify-center mb-3 hover:border-nerva-royal 
                                  hover:shadow-nerva-lg transition-all cursor-pointer relative z-10">
                    <span className="text-2xl mb-1">{step.icon}</span>
                    <span className="text-xs font-bold text-nerva-royal">#{step.no}</span>
                  </div>
                  <p className="text-sm font-semibold text-nerva-navy">{step.label}</p>
                  <p className="text-xs text-nerva-darkgray">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MASKOT SECTION */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16">
            <h2 className="text-4xl font-bold text-nerva-navy mb-4">
              Temui Sahabat Belajarmu
            </h2>
            <p className="text-nerva-darkgray text-lg">
              Dua maskot yang akan menemanimu sepanjang perjalanan klinis
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
              className="bg-gradient-to-br from-nerva-royal/5 to-nerva-teal/5 rounded-nerva p-8 border border-nerva-light text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-nerva-royal to-nerva-blue 
                              flex items-center justify-center text-5xl shadow-lg">
                🐬
              </div>
              <h3 className="text-2xl font-bold text-nerva-navy mb-2">Nerix</h3>
              <p className="text-nerva-royal font-medium mb-3">Sang Pemandu Klinis</p>
              <p className="text-nerva-darkgray">
                Nerix adalah lumba-lumba cerdas yang akan membimbing kamu mempelajari materi klinis, 
                memberikan tips, dan memastikan kamu memahami setiap konsep dengan baik.
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="bg-gradient-to-br from-nerva-teal/5 to-nerva-cyan/5 rounded-nerva p-8 border border-nerva-light text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-nerva-teal to-nerva-cyan 
                              flex items-center justify-center text-5xl shadow-lg">
                🦈
              </div>
              <h3 className="text-2xl font-bold text-nerva-navy mb-2">Vayra</h3>
              <p className="text-nerva-teal font-medium mb-3">Sang Penguji Tangguh</p>
              <p className="text-nerva-darkgray">
                Vayra adalah hiu pemberani yang akan menantang kamu dengan kasus-kasus klinis sulit, 
                menguji kemampuan clinical reasoning, dan mendorong kamu keluar dari zona nyaman.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS COUNTER SECTION */}
      <section className="py-20 px-6 bg-gradient-to-r from-nerva-navy via-nerva-blue to-nerva-navy relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-nerva-teal/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-72 h-72 bg-nerva-royal/10 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Dipercaya oleh Mahasiswa dan Dosen
            </h2>
            <p className="text-nerva-darkgray text-lg">Dampak nyata NERVA dalam pendidikan keperawatan</p>
          </motion.div>

          <div className="grid md:grid-cols-4 grid-cols-2 gap-6">
            {[
              { value: '500+', label: 'Mahasiswa Aktif', icon: '👨‍🎓', suffix: '' },
              { value: '10+', label: 'Institusi Partner', icon: '🏥', suffix: '' },
              { value: '1,200+', label: 'Sesi Simulasi', icon: '⚡', suffix: '' },
              { value: '94%', label: 'Tingkat Kepuasan', icon: '⭐', suffix: '' },
            ].map((stat, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.5}
                className="text-center p-6">
                <span className="text-4xl block mb-3">{stat.icon}</span>
                <p className="text-4xl md:text-5xl font-extrabold text-white mb-1">{stat.value}</p>
                <p className="text-nerva-darkgray text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-24 px-6 bg-nerva-light">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-16">
            <h2 className="text-4xl font-bold text-nerva-navy mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-nerva-darkgray text-lg max-w-2xl mx-auto">
              Pengalaman nyata mahasiswa dan dosen yang telah menggunakan NERVA
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                nama: 'Siti Nurhaliza',
                role: 'Mahasiswa Keperawatan',
                institusi: 'Universitas Airlangga',
                foto: '👩‍🎓',
                teks: 'N-Rush benar-benar mengubah cara saya belajar triase. Sebelumnya saya hanya membaca teori, sekarang saya bisa latihan langsung menangani multi-pasien. Skor saya di ujian praktik naik 30%!',
                rating: 5,
              },
              {
                nama: 'dr. Agus Setiawan, M.Kep',
                role: 'Dosen Keperawatan Darurat',
                institusi: 'Universitas Indonesia',
                foto: '👨‍⚕️',
                teks: 'Sebagai dosen, N-Track sangat membantu saya memantau progress mahasiswa secara real-time. Saya bisa mengidentifikasi mahasiswa yang butuh bimbingan tambahan tanpa menunggu ujian akhir.',
                rating: 5,
              },
              {
                nama: 'Rina Amelia',
                role: 'Mahasiswa Profesi Ners',
                institusi: 'Universitas Padjadjaran',
                foto: '👩‍⚕️',
                teks: 'N-Smart dengan simulasi injeksi IM dan pemasangan infus sangat realistis! Saya jadi lebih percaya diri saat praktik di RS. Feedback dari N-Sense juga sangat membantu perbaikan diri.',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
                className="bg-white rounded-nerva p-8 shadow-nerva border border-nerva-light relative">
                {/* Quote mark */}
                <div className="absolute -top-4 left-6 w-10 h-10 rounded-full bg-gradient-to-br from-nerva-royal to-nerva-teal
                                flex items-center justify-center text-white text-xl font-serif shadow-md">
                  "
                </div>
                
                <p className="text-nerva-darkgray leading-relaxed mb-6 mt-2 italic">
                  "{testimonial.teks}"
                </p>

                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }, (_, j) => (
                    <span key={j} className="text-nerva-yellow text-sm">⭐</span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-nerva-light">
                  <span className="text-3xl">{testimonial.foto}</span>
                  <div>
                    <p className="font-bold text-nerva-navy text-sm">{testimonial.nama}</p>
                    <p className="text-xs text-nerva-royal">{testimonial.role}</p>
                    <p className="text-xs text-nerva-darkgray">{testimonial.institusi}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6 bg-gradient-to-r from-nerva-royal to-nerva-teal relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Siap Memulai Perjalanan Klinis Kamu?
            </h2>
            <p className="text-white/80 text-lg mb-10">
              Bergabung dengan ribuan mahasiswa keperawatan Indonesia yang sudah menggunakan NERVA
            </p>
            <button onClick={() => navigate('/register')}
              className="bg-white text-nerva-royal px-10 py-4 rounded-nerva-sm font-bold text-lg 
                         hover:bg-nerva-light transition-all duration-200 shadow-lg hover:shadow-xl 
                         active:scale-95 inline-flex items-center gap-2">
              Daftar Sekarang — Gratis <HiArrowRight />
            </button>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-nerva-navy py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nerva-teal to-nerva-cyan 
                            flex items-center justify-center text-white font-bold text-lg">
              N
            </div>
            <span className="text-white text-xl font-bold">NERVA</span>
          </div>
          <p className="text-nerva-darkgray text-sm mb-2">
            Nursing Education & Responsive Virtual Application
          </p>
          <p className="text-nerva-darkgray text-xs">
            © 2025 Tim NERVA — Universitas Airlangga. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
