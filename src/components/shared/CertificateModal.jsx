import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX as IconX, HiDownload as IconDownload, HiShieldCheck as IconShield, HiDatabase as IconDatabase, HiClipboardCopy as IconCopy } from 'react-icons/hi';
import jsPDF from 'jspdf';
import toast from 'react-hot-toast';

const drawMockQRCode = (canvas) => {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  
  const modules = 25;
  const cellSize = size / modules;
  
  const drawSquare = (col, row, color = '#0f172a') => {
    ctx.fillStyle = color;
    ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
  };

  const drawFinder = (cx, cy) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        if (isBorder || isCenter) {
          drawSquare(cx + c, cy + r);
        }
      }
    }
  };

  // Draw 3 Finders
  drawFinder(0, 0);
  drawFinder(18, 0);
  drawFinder(0, 18);

  // Draw random modules (excluding finder areas)
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      const inFinder1 = r < 8 && c < 8;
      const inFinder2 = r < 8 && c >= 17;
      const inFinder3 = r >= 17 && c < 8;
      if (!inFinder1 && !inFinder2 && !inFinder3) {
        const hash = (r * 12345 + c * 67890) % 100;
        if (hash > 45) {
          drawSquare(c, r);
        }
      }
    }
  }

  // Draw small alignment pattern at (18, 18)
  for (let r = 16; r <= 20; r++) {
    for (let c = 16; c <= 20; c++) {
      const isBorder = r === 16 || r === 20 || c === 16 || c === 20;
      const isCenter = r === 18 && c === 18;
      if (isBorder || isCenter) {
        drawSquare(c, r);
      }
    }
  }
};

const CertificateModal = ({ isOpen, onClose, studentData, avgScore }) => {
  const [activeTab, setActiveTab] = useState('cert');
  const qrCanvasRef = useRef(null);
  const txHash = '0x7a83d2bf9ea2d9f8c1054ee4b81c2057d29486c91a0c4f83b2e56920f269a8b1';

  useEffect(() => {
    if (isOpen && activeTab === 'cert') {
      const timer = setTimeout(() => {
        drawMockQRCode(qrCanvasRef.current);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, activeTab]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Hash berhasil disalin ke clipboard!');
  };

  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const qrDataUrl = qrCanvasRef.current ? qrCanvasRef.current.toDataURL('image/png') : null;

      // Dark Blue Background
      doc.setFillColor(10, 22, 40);
      doc.rect(0, 0, 297, 210, 'F');

      // Golden Border Line
      doc.setDrawColor(218, 165, 32);
      doc.setLineWidth(1.5);
      doc.rect(10, 10, 277, 190);

      // Inner Gold Border Line
      doc.setDrawColor(184, 134, 11);
      doc.setLineWidth(0.5);
      doc.rect(12, 12, 273, 186);

      // Header Brand
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(28);
      doc.text('N E R V A', 148.5, 35, { align: 'center' });

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(138, 155, 176);
      doc.text('NURSING EDUCATION & RESPONSIVE VIRTUAL APPLICATION', 148.5, 42, { align: 'center' });

      // Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(20);
      doc.setTextColor(218, 165, 32);
      doc.text('SERTIFIKAT KOMPETENSI KEPERAWATAN VIRTUAL', 148.5, 60, { align: 'center' });

      // Given To
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(12);
      doc.setTextColor(255, 255, 255);
      doc.text('Sertifikat ini dengan bangga diberikan kepada:', 148.5, 78, { align: 'center' });

      // Student Name
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(24);
      doc.setTextColor(255, 255, 255);
      doc.text(studentData?.nama || 'Alya Ramadhani', 148.5, 93, { align: 'center' });

      // NIM & Institusi
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(138, 155, 176);
      doc.text(`NIM: ${studentData?.nim || '2021001'}  |  Institusi: ${studentData?.institusi || 'Universitas Airlangga'}`, 148.5, 101, { align: 'center' });

      // Body Text
      doc.setFontSize(10);
      doc.setTextColor(255, 255, 255);
      const textLine1 = 'Dinyatakan KOMPETEN dalam Evaluasi Kesiapan Praktik Klinis dan Ujian Kompetensi Berbasis Simulasi Virtual';
      const textLine2 = `dengan rata-rata skor kelulusan ${avgScore || 85}% di 7 area kompetensi keperawatan nasional.`;
      doc.text(textLine1, 148.5, 118, { align: 'center' });
      doc.text(textLine2, 148.5, 124, { align: 'center' });

      // Signatures
      doc.setFontSize(9);
      doc.setTextColor(138, 155, 176);
      doc.text('Ketua Dewan Penguji', 60, 160, { align: 'center' });
      doc.text('Direktur Teknologi NERVA', 237, 160, { align: 'center' });

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.text('Ns. Handoko Wibowo, M.Kep', 60, 175, { align: 'center' });
      doc.text('Dr. Faiz Iqbal, M.T', 237, 175, { align: 'center' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(138, 155, 176);
      doc.text('NIDN. 0423088201', 60, 180, { align: 'center' });
      doc.text('Blockchain Verification Network', 237, 180, { align: 'center' });

      // Stamp / QR code
      if (qrDataUrl) {
        doc.addImage(qrDataUrl, 'PNG', 133.5, 145, 30, 30);
      }

      // Add small hash text at the very bottom
      doc.setFont('courier', 'normal');
      doc.setFontSize(6);
      doc.setTextColor(80, 100, 120);
      doc.text(`Ledger Hash: ${txHash}`, 148.5, 192, { align: 'center' });

      doc.save(`Sertifikat_${studentData?.nama?.replace(/\s+/g, '_') || 'Mahasiswa'}.pdf`);
      toast.success('Sertifikat berhasil diunduh dalam format PDF!');
    } catch (error) {
      console.error(error);
      toast.error('Gagal mengunduh PDF.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-4xl bg-[#09111e] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#09111e]/50">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎓</span>
                <div className="text-left">
                  <h3 className="text-white font-bold text-base">Sertifikat Kelulusan N-Grade</h3>
                  <p className="text-xs text-slate-400">Verifikasi Kompetensi & Keaslian Terdesentralisasi</p>
                </div>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
                <IconX className="text-xl" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex px-6 border-b border-slate-800 bg-slate-950/20">
              <button
                onClick={() => setActiveTab('cert')}
                className={`py-3 px-4 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-all
                  ${activeTab === 'cert' 
                    ? 'border-nerva-teal text-nerva-teal' 
                    : 'border-transparent text-slate-400 hover:text-white'}`}
              >
                <span className="text-sm">📜</span> Sertifikat Resmi
              </button>
              <button
                onClick={() => setActiveTab('ledger')}
                className={`py-3 px-4 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-all
                  ${activeTab === 'ledger' 
                    ? 'border-nerva-teal text-nerva-teal' 
                    : 'border-transparent text-slate-400 hover:text-white'}`}
              >
                <IconDatabase className="text-sm" /> Blockchain Ledger
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-950/40">
              {activeTab === 'cert' ? (
                <div className="space-y-6">
                  {/* Certificate Frame */}
                  <div className="relative border-4 border-amber-500/30 p-6 sm:p-10 rounded-xl bg-gradient-to-b from-slate-900 to-slate-950 text-center shadow-inner overflow-hidden">
                    {/* Background glowing effect */}
                    <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
                    
                    {/* Inner gold border */}
                    <div className="absolute inset-2 border border-amber-500/10 pointer-events-none rounded-lg" />

                    {/* Brand */}
                    <h4 className="text-amber-500 font-bold tracking-widest text-lg sm:text-xl mb-1">N E R V A</h4>
                    <p className="text-[8px] sm:text-[10px] text-slate-500 font-semibold tracking-wider mb-6">
                      NURSING EDUCATION & RESPONSIVE VIRTUAL APPLICATION
                    </p>

                    {/* Certificate Title */}
                    <h2 className="text-sm sm:text-lg font-bold text-white tracking-wide border-b border-slate-800 pb-4 max-w-lg mx-auto">
                      SERTIFIKAT KOMPETENSI KEPERAWATAN VIRTUAL
                    </h2>

                    <p className="text-xs text-slate-400 mt-6 mb-2">Sertifikat ini dengan bangga diberikan kepada:</p>
                    <h1 className="text-xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 mb-1">
                      {studentData?.nama || 'Alya Ramadhani'}
                    </h1>
                    <p className="text-xs text-slate-400 mb-6 font-medium">
                      NIM: {studentData?.nim || '2021001'} &nbsp;&bull;&nbsp; Institusi: {studentData?.institusi || 'Universitas Airlangga'}
                    </p>

                    <div className="text-[11px] sm:text-xs text-slate-300 max-w-xl mx-auto leading-relaxed mb-8">
                      Dinyatakan <span className="text-emerald-400 font-bold">KOMPETEN</span> dalam Evaluasi Kesiapan Praktik Klinis dan Ujian Kompetensi Berbasis Simulasi Virtual dengan rata-rata skor kelulusan <span className="text-cyan-400 font-extrabold">{avgScore || 85}%</span> di 7 area kompetensi keperawatan nasional.
                    </div>

                    {/* Footer sign details */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-slate-900">
                      <div className="text-left">
                        <p className="text-[10px] text-slate-500">Ketua Dewan Penguji</p>
                        <p className="text-xs font-bold text-slate-300 mt-4">Ns. Handoko Wibowo, M.Kep</p>
                        <p className="text-[9px] text-slate-500">NIDN. 0423088201</p>
                      </div>

                      {/* QR Code Container */}
                      <div className="flex flex-col items-center">
                        <canvas ref={qrCanvasRef} width={80} height={80} className="border border-slate-800 bg-white p-1 rounded" />
                        <p className="text-[8px] text-slate-600 font-mono mt-1">Verified QR</p>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] text-slate-500">Direktur Teknologi NERVA</p>
                        <p className="text-xs font-bold text-slate-300 mt-4">Dr. Faiz Iqbal, M.T</p>
                        <p className="text-[9px] text-slate-500">Blockchain Validation Network</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-3">
                    <button onClick={handleDownloadPDF} className="btn-primary py-2.5 px-5 flex items-center gap-2 text-xs font-bold shadow-nerva">
                      <IconDownload className="text-sm" /> Unduh Sertifikat (PDF)
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Ledger Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="card p-4 bg-slate-900/50 border-slate-800 text-left">
                      <p className="text-[10px] text-slate-400">Blockchain Network</p>
                      <p className="text-sm font-bold text-white flex items-center gap-1.5 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        NERVA Trust Ledger
                      </p>
                    </div>
                    <div className="card p-4 bg-slate-900/50 border-slate-800 text-left">
                      <p className="text-[10px] text-slate-400">Status Validasi</p>
                      <p className="text-sm font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                        <IconShield className="text-base" /> VERIFIED (100% Consensus)
                      </p>
                    </div>
                    <div className="card p-4 bg-slate-900/50 border-slate-800 text-left">
                      <p className="text-[10px] text-slate-400">Block Anchor</p>
                      <p className="text-sm font-bold text-white mt-0.5">Block #19,482,901</p>
                    </div>
                  </div>

                  {/* Hash Details */}
                  <div className="card p-4 space-y-3 bg-slate-900/30 border-slate-800 text-left">
                    <div>
                      <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Transaction Hash</h4>
                      <div className="flex items-center justify-between gap-3 bg-slate-950 p-2 rounded-lg border border-slate-850 mt-1">
                        <span className="font-mono text-[11px] text-cyan-400 truncate flex-1">{txHash}</span>
                        <button onClick={() => copyToClipboard(txHash)} className="p-1.5 rounded hover:bg-slate-850 text-slate-400 hover:text-white transition-colors" title="Copy Hash">
                          <IconCopy className="text-sm" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Smart Contract Address</h4>
                        <p className="font-mono text-xs text-white mt-0.5">0xNer1aC0deCeRt1F1cAtE99ab12cd39485ab</p>
                      </div>
                      <div>
                        <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Timestamp Rekam</h4>
                        <p className="text-xs text-white mt-0.5">{new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'medium' })}</p>
                      </div>
                    </div>
                  </div>

                  {/* Block Explorer Simulator */}
                  <div className="card p-5 bg-slate-900/50 border-slate-800 text-left">
                    <h4 className="text-xs font-bold text-white mb-4 flex items-center gap-2">
                      <span>🔗</span> Consensus Nodes Signatures
                    </h4>
                    
                    <div className="relative border-l-2 border-cyan-500/20 ml-2.5 pl-6 space-y-4">
                      {[
                        { title: 'Universitas Airlangga Validator Node', desc: 'Validasi rekam data akademik dan kelayakan NIM 2021001.', status: 'SIGNED', time: '1 menit lalu' },
                        { title: 'AIPNI Central Authority Node', desc: 'Verifikasi keselarasan 7 area kompetensi keperawatan nasional.', status: 'SIGNED', time: '50 detik lalu' },
                        { title: 'NERVA Core Consensus Node', desc: 'Mining block #19,482,901 dan penyiaran hash ledger transdesentralisasi.', status: 'ANCHORED', time: 'Just now' }
                      ].map((log, i) => (
                        <div key={i} className="relative">
                          {/* Dot indicator */}
                          <span className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-4 border-slate-900 flex items-center justify-center
                            ${i === 2 ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 'bg-emerald-500'}`} 
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="text-xs font-semibold text-white">{log.title}</h5>
                              <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full
                                ${i === 2 ? 'bg-cyan-500/10 text-cyan-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                {log.status}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">{log.desc}</p>
                            <span className="text-[9px] text-slate-500 mt-1 block">{log.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CertificateModal;
