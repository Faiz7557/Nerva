import jsPDF from 'jspdf';
import 'jspdf-autotable';

const NERVA_COLORS = {
  navy: [15, 23, 42],
  royal: [37, 99, 235],
  teal: [13, 148, 136],
  darkgray: [100, 116, 139],
  light: [241, 245, 249],
};

const addHeader = (doc, title) => {
  // Header bar
  doc.setFillColor(...NERVA_COLORS.navy);
  doc.rect(0, 0, 210, 25, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('NERVA', 14, 12);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Nursing Emergency & Reasoning Virtual Academy', 14, 18);

  doc.setFontSize(10);
  doc.text(title, 196, 12, { align: 'right' });
  doc.text(new Date().toLocaleDateString('id-ID', { dateStyle: 'long' }), 196, 18, { align: 'right' });

  return 30; // startY after header
};

const addFooter = (doc) => {
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(...NERVA_COLORS.darkgray);
    doc.text(
      `NERVA Platform — Halaman ${i} dari ${pageCount}`,
      105, 290, { align: 'center' }
    );
  }
};

// Export student performance report
export const exportPerformaPDF = (user, performa) => {
  const doc = new jsPDF();
  let y = addHeader(doc, 'Laporan Performa Mahasiswa');

  // Student info
  doc.setTextColor(...NERVA_COLORS.navy);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(`Laporan Performa: ${user?.nama || 'Mahasiswa'}`, 14, y);
  y += 8;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...NERVA_COLORS.darkgray);
  doc.text(`Institusi: ${user?.institusi || '-'}`, 14, y);
  y += 5;
  doc.text(`Digenerate: ${new Date().toLocaleString('id-ID')}`, 14, y);
  y += 10;

  // Radar scores
  if (performa?.radar) {
    doc.setTextColor(...NERVA_COLORS.navy);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Kompetensi', 14, y);
    y += 6;

    const radarData = [
      ['Akurasi', `${performa.radar.akurasi}%`],
      ['Kecepatan', `${performa.radar.kecepatan}%`],
      ['Patient Safety', `${performa.radar.patientSafety}%`],
      ['Clinical Reasoning', `${performa.radar.clinicalReasoning}%`],
      ['Komunikasi', `${performa.radar.komunikasi}%`],
    ];

    doc.autoTable({
      startY: y,
      head: [['Kompetensi', 'Skor']],
      body: radarData,
      theme: 'grid',
      headStyles: { fillColor: NERVA_COLORS.royal, textColor: [255, 255, 255] },
      styles: { fontSize: 10 },
      margin: { left: 14 },
    });
    y = doc.lastAutoTable.finalY + 10;
  }

  // Feature progress
  if (performa?.progressFitur) {
    doc.setTextColor(...NERVA_COLORS.navy);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Progress per Fitur', 14, y);
    y += 6;

    const progressData = performa.progressFitur.map(f => [
      f.nama, `${f.selesai}/${f.total}`, `${f.progress}%`
    ]);

    doc.autoTable({
      startY: y,
      head: [['Fitur', 'Selesai', 'Progress']],
      body: progressData,
      theme: 'grid',
      headStyles: { fillColor: NERVA_COLORS.teal, textColor: [255, 255, 255] },
      styles: { fontSize: 10 },
      margin: { left: 14 },
    });
    y = doc.lastAutoTable.finalY + 10;
  }

  // Session history
  if (performa?.riwayatSesi) {
    doc.setTextColor(...NERVA_COLORS.navy);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Riwayat Sesi Terakhir', 14, y);
    y += 6;

    const sesiData = performa.riwayatSesi.map(s => [
      s.fitur, s.judul, s.skor ? `${s.skor}%` : '-', s.waktu
    ]);

    doc.autoTable({
      startY: y,
      head: [['Fitur', 'Judul', 'Skor', 'Waktu']],
      body: sesiData,
      theme: 'grid',
      headStyles: { fillColor: NERVA_COLORS.navy, textColor: [255, 255, 255] },
      styles: { fontSize: 9 },
      margin: { left: 14 },
    });
  }

  addFooter(doc);
  doc.save(`NERVA_Performa_${user?.nama?.replace(/\s/g, '_') || 'mahasiswa'}.pdf`);
};

// Export class report for dosen
export const exportKelasLaporanPDF = (dosenName, mahasiswaList) => {
  const doc = new jsPDF();
  let y = addHeader(doc, 'Laporan Kelas');

  doc.setTextColor(...NERVA_COLORS.navy);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(`Laporan Monitoring Kelas`, 14, y);
  y += 8;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...NERVA_COLORS.darkgray);
  doc.text(`Dosen: ${dosenName}`, 14, y);
  y += 5;
  doc.text(`Jumlah Mahasiswa: ${mahasiswaList.length}`, 14, y);
  y += 5;
  const rataAkurasi = Math.round(mahasiswaList.reduce((a, m) => a + m.akurasi, 0) / mahasiswaList.length);
  doc.text(`Rata-rata Akurasi Kelas: ${rataAkurasi}%`, 14, y);
  y += 10;

  // Student table
  const data = mahasiswaList.map(m => [
    m.nama, m.nim, `${m.akurasi}%`, `${m.patientSafety}%`,
    m.trend.charAt(0).toUpperCase() + m.trend.slice(1),
    m.status === 'aktif' ? 'Aktif' : 'Perlu Perhatian',
  ]);

  doc.autoTable({
    startY: y,
    head: [['Nama', 'NIM', 'Akurasi', 'Patient Safety', 'Trend', 'Status']],
    body: data,
    theme: 'grid',
    headStyles: { fillColor: NERVA_COLORS.royal, textColor: [255, 255, 255] },
    styles: { fontSize: 9 },
    margin: { left: 14 },
    columnStyles: {
      2: { halign: 'center' },
      3: { halign: 'center' },
      4: { halign: 'center' },
      5: { halign: 'center' },
    },
  });

  addFooter(doc);
  doc.save(`NERVA_Laporan_Kelas_${new Date().toISOString().split('T')[0]}.pdf`);
};

// Export N-Case result
export const exportNCaseResultPDF = (kasusJudul, pasien, answers, skor) => {
  const doc = new jsPDF();
  let y = addHeader(doc, 'Hasil Simulasi Kasus');

  doc.setTextColor(...NERVA_COLORS.navy);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(`Hasil: ${kasusJudul}`, 14, y);
  y += 8;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...NERVA_COLORS.darkgray);
  doc.text(`Pasien: ${pasien.nama}, ${pasien.usia} tahun`, 14, y);
  y += 5;
  doc.text(`Keluhan: ${pasien.keluhan}`, 14, y);
  y += 5;

  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...(skor >= 80 ? [22, 163, 74] : skor >= 60 ? [202, 138, 4] : [220, 38, 38]));
  doc.text(`Skor: ${skor}%`, 14, y);
  y += 10;

  // Answers
  const data = answers.map((a, i) => [
    `${i + 1}`, a.teks, a.benar ? 'Benar' : 'Salah', a.feedback || '-'
  ]);

  doc.autoTable({
    startY: y,
    head: [['#', 'Jawaban', 'Hasil', 'Feedback']],
    body: data,
    theme: 'grid',
    headStyles: { fillColor: NERVA_COLORS.navy, textColor: [255, 255, 255] },
    styles: { fontSize: 8, cellWidth: 'wrap' },
    columnStyles: {
      0: { cellWidth: 10 },
      1: { cellWidth: 50 },
      2: { cellWidth: 20, halign: 'center' },
      3: { cellWidth: 95 },
    },
    margin: { left: 14 },
  });

  addFooter(doc);
  doc.save(`NERVA_Kasus_${kasusJudul.replace(/\s/g, '_')}.pdf`);
};
