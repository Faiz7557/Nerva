import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPaperAirplane, HiX, HiChat } from 'react-icons/hi';

/**
 * AI Tutor Chat — Floating chat widget for clinical Q&A
 * Uses rule-based responses (no API needed for prototype)
 */

const knowledgeBase = [
  { keywords: ['triase', 'triage', 'prioritas'], response: 'Triase adalah proses pengkategorian pasien berdasarkan tingkat kegawatan:\n\n🔴 **MERAH** (Immediate): Kondisi mengancam jiwa, butuh penanganan segera (henti jantung, syok, obstruksi airway)\n🟡 **KUNING** (Urgent): Kondisi serius tapi stabil sementara (fraktur, luka bakar sedang)\n🟢 **HIJAU** (Delayed): Cedera ringan, bisa menunggu (laserasi superfisial)\n⚫ **HITAM** (Deceased/Expectant): Tidak bisa diselamatkan\n\nGunakan metode START (Simple Triage and Rapid Treatment) untuk mass casualty.' },
  { keywords: ['sbar', 'komunikasi', 'handover', 'serah terima'], response: 'SBAR adalah kerangka komunikasi terstruktur:\n\n**S — Situation**: Identitas pasien + keluhan saat ini\n**B — Background**: Riwayat penyakit, terapi yang sudah berjalan\n**A — Assessment**: Data objektif (vital signs, lab) + analisis klinis\n**R — Recommendation**: Permintaan spesifik + tindakan yang sudah dilakukan\n\n💡 Tips: Selalu siapkan data sebelum menelepon dokter. Gunakan SBAR juga saat handover shift.' },
  { keywords: ['cpr', 'rjp', 'resusitasi', 'henti jantung', 'cardiac arrest'], response: 'Algoritma CPR dewasa (AHA 2020):\n\n1. **Cek respon** — tepuk bahu, panggil keras\n2. **Panggil bantuan** — aktifkan Code Blue/emergency\n3. **Cek nadi** — karotis, maks 10 detik\n4. **Mulai CPR** — 30:2 (kompresi:ventilasi)\n   - Kedalaman: 5-6 cm\n   - Kecepatan: 100-120x/menit\n   - Allow full recoil\n5. **Pasang AED** — ikuti instruksi\n6. **Lanjutkan** — 2 menit per siklus, cek ritme\n\n⚡ Ingat: Push hard, push fast, minimize interruptions!' },
  { keywords: ['obat', 'medication', '5 benar', 'five rights'], response: 'Prinsip 5 Benar Pemberian Obat:\n\n1. ✅ **Benar Pasien** — Verifikasi identitas (nama + tanggal lahir/no. RM)\n2. ✅ **Benar Obat** — Cek nama obat, kadaluarsa, keutuhan kemasan\n3. ✅ **Benar Dosis** — Hitung dosis, verifikasi dengan resep\n4. ✅ **Benar Waktu** — Tepat waktu sesuai jadwal\n5. ✅ **Benar Rute** — Oral, IV, IM, SC, dll sesuai instruksi\n\n⚠️ Tambahan: Benar Dokumentasi, Benar Alasan, Benar Respon' },
  { keywords: ['sepsis', 'infeksi', 'bundle'], response: 'Surviving Sepsis Hour-1 Bundle:\n\n1. 🧪 **Ukur laktat** serum\n2. 🦠 **Ambil kultur darah** (2 set) SEBELUM antibiotik\n3. 💊 **Berikan antibiotik** broad-spectrum IV dalam 1 jam\n4. 💧 **Resusitasi cairan** kristaloid 30ml/kgBB jika hipotensi atau laktat ≥ 4\n5. 💉 **Vasopressor** jika MAP <65 setelah resusitasi cairan\n\n🎯 Target: MAP ≥ 65 mmHg, urine output ≥ 0.5 ml/kgBB/jam' },
  { keywords: ['airway', 'jalan napas', 'napas', 'breathing'], response: 'Manajemen Airway — Pendekatan ABCDE:\n\n**A — Airway**:\n- Look-Listen-Feel\n- Head tilt-chin lift (non-trauma) / Jaw thrust (trauma)\n- Suction jika ada sekret\n- OPA/NPA jika perlu\n\n**B — Breathing**:\n- RR, kedalaman, pola napas\n- SpO2 monitoring\n- Auskultasi bilateral\n- O2 supplementation sesuai kebutuhan\n\n💡 Jangan lupa C-spine protection pada trauma!' },
  { keywords: ['syok', 'shock', 'hipotensi'], response: 'Klasifikasi Syok dan Tatalaksana:\n\n🩸 **Hipovolemik**: Perdarahan/dehidrasi → Resusitasi cairan\n❤️ **Kardiogenik**: Gagal jantung → Inotropik, diuretik\n🦠 **Septik**: Infeksi → Antibiotik + cairan + vasopressor\n🫁 **Obstruktif**: Tension pneumothorax/tamponade → Dekompresi\n🌡️ **Distributif**: Anafilaksis → Epinefrin IM\n\nTanda umum: Takikardi, hipotensi, CRT >3 detik, akral dingin, oliguria' },
  { keywords: ['patient safety', 'keselamatan pasien'], response: '6 Sasaran Keselamatan Pasien (SKP):\n\n1. 🏷️ **Identifikasi Pasien** — gelang identitas, 2 identifier\n2. 📞 **Komunikasi Efektif** — SBAR, TBaK\n3. 💊 **Keamanan Obat** — High alert medication, LASA\n4. ✅ **Kepastian Tepat** — lokasi, prosedur, pasien operasi\n5. 🧴 **Pencegahan Infeksi** — Hand hygiene 5 momen\n6. 🛏️ **Risiko Jatuh** — Assessment Morse/Humpty Dumpty' },
];

const getAIResponse = (message) => {
  const lowerMsg = message.toLowerCase();
  
  for (const kb of knowledgeBase) {
    if (kb.keywords.some(kw => lowerMsg.includes(kw))) {
      return kb.response;
    }
  }
  
  if (lowerMsg.includes('halo') || lowerMsg.includes('hai') || lowerMsg.includes('hi')) {
    return 'Halo! 👋 Saya AI Tutor NERVA. Saya bisa membantu Anda memahami konsep-konsep keperawatan klinis. Coba tanyakan tentang:\n\n• Triase & prioritas pasien\n• Komunikasi SBAR\n• CPR / Resusitasi\n• Prinsip 5 Benar Obat\n• Manajemen Sepsis\n• Manajemen Airway\n• Syok & Tatalaksana\n• Patient Safety';
  }
  
  return 'Terima kasih atas pertanyaannya! 🤔 Untuk mendapatkan jawaban yang lebih akurat, coba tanyakan topik spesifik seperti:\n\n• "Bagaimana cara melakukan triase?"\n• "Jelaskan komunikasi SBAR"\n• "Apa langkah CPR dewasa?"\n• "Jelaskan prinsip 5 Benar Obat"\n• "Apa itu Sepsis Bundle?"\n\nSaya dirancang untuk membantu konsep klinis keperawatan. Untuk pertanyaan di luar itu, konsultasikan dengan dosen pembimbing Anda.';
};

const AITutorChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Halo! 👋 Saya AI Tutor NERVA. Tanyakan apa saja tentang keperawatan klinis — triase, SBAR, CPR, farmakologi, dan lainnya!' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    // Simulate AI typing delay
    setTimeout(() => {
      const response = getAIResponse(userMsg);
      setMessages(prev => [...prev, { role: 'ai', text: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all ${
          isOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-gradient-to-br from-nerva-teal to-nerva-cyan hover:shadow-nerva-teal/30'
        }`}
      >
        {isOpen ? <HiX className="text-white text-xl" /> : <HiChat className="text-white text-xl" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96 max-h-[70vh] bg-nerva-navy border border-nerva-blue/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-nerva-teal/20 to-nerva-cyan/20 border-b border-nerva-blue/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nerva-teal to-nerva-cyan flex items-center justify-center text-sm">🤖</div>
                <div>
                  <h4 className="text-sm font-bold text-white">AI Tutor NERVA</h4>
                  <p className="text-[10px] text-nerva-darkgray">Clinical Knowledge Assistant</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[50vh]">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-nerva-teal/20 text-white border border-nerva-teal/30'
                      : 'bg-nerva-blue/10 text-gray-300 border border-nerva-blue/20'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-nerva-blue/10 border border-nerva-blue/20 rounded-xl px-4 py-2">
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      className="text-xs text-nerva-darkgray"
                    >
                      Mengetik...
                    </motion.span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-nerva-blue/20">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Tanya tentang keperawatan..."
                  className="flex-1 bg-nerva-blue/10 border border-nerva-blue/30 rounded-xl px-3 py-2 text-xs text-white placeholder-nerva-darkgray/50 outline-none focus:border-nerva-teal/50"
                />
                <button type="submit" disabled={!input.trim()}
                  className="w-9 h-9 rounded-xl bg-gradient-to-r from-nerva-teal to-nerva-cyan flex items-center justify-center text-white disabled:opacity-30 transition-all">
                  <HiPaperAirplane className="text-sm rotate-90" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AITutorChat;
