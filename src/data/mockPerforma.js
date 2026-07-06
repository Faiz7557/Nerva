export const performaMahasiswa = {
  radar: {
    akurasi: 78,
    kecepatan: 65,
    patientSafety: 85,
    clinicalReasoning: 71,
    komunikasi: 80
  },
  progressFitur: [
    { nama: "N-DC", progress: 100, selesai: 4, total: 4 },
    { nama: "N-Labs", progress: 65, selesai: 12, total: 16 },
    { nama: "N-Rush", progress: 0, selesai: 0, total: 3 },
    { nama: "N-Sync", progress: 50, selesai: 1, total: 2 },
    { nama: "N-Smart", progress: 30, selesai: 1, total: 3 },
    { nama: "N-Track", progress: 100, selesai: 1, total: 1 }
  ],
  riwayatSesi: [
    { id: "s001", fitur: "N-Smart", judul: "Pasien Sesak Napas", skor: 85, waktu: "2 jam lalu", status: "selesai" },
    { id: "s002", fitur: "N-Labs", judul: "Simulasi Injeksi IM", skor: 72, waktu: "5 jam lalu", status: "selesai" },
    { id: "s003", fitur: "N-Labs", judul: "Triase START", skor: null, waktu: "Kemarin", status: "dibaca" },
    { id: "s004", fitur: "N-Labs", judul: "Pemasangan Infus", skor: 90, waktu: "2 hari lalu", status: "selesai" }
  ]
};

export const dataMahasiswaDosen = [
  {
    id: "m001", nama: "Alya Ramadhani", nim: "2021001",
    email: "alya.ramadhani@unair.ac.id", institusi: "Universitas Airlangga",
    akurasi: 85, patientSafety: 90, trend: "naik", lastActive: "1 jam lalu", status: "aktif",
    radar: { akurasi: 85, kecepatan: 72, patientSafety: 90, clinicalReasoning: 78, komunikasi: 88 },
    progressFitur: [
      { nama: "N-DC", progress: 100, selesai: 4, total: 4 },
      { nama: "N-Labs", progress: 88, selesai: 14, total: 16 },
      { nama: "N-Rush", progress: 33, selesai: 1, total: 3 },
      { nama: "N-Sync", progress: 100, selesai: 2, total: 2 },
      { nama: "N-Smart", progress: 67, selesai: 2, total: 3 },
    ],
    riwayatSesi: [
      { fitur: "N-Smart", judul: "Sesak Napas Akut", skor: 85, waktu: "1 jam lalu", status: "selesai" },
      { fitur: "N-Labs", judul: "Injeksi IM", skor: 90, waktu: "3 jam lalu", status: "selesai" },
      { fitur: "N-Rush", judul: "Level 1 IGD", skor: 72, waktu: "Kemarin", status: "selesai" },
      { fitur: "N-Labs", judul: "Triase START", skor: null, waktu: "2 hari lalu", status: "dibaca" },
    ],
    catatan: "Mahasiswa berprestasi. Aktif mengulang materi dan konsisten menunjukkan peningkatan.",
  },
  {
    id: "m002", nama: "Budi Santoso", nim: "2021002",
    email: "budi.santoso@unair.ac.id", institusi: "Universitas Airlangga",
    akurasi: 62, patientSafety: 70, trend: "stabil", lastActive: "3 jam lalu", status: "aktif",
    radar: { akurasi: 62, kecepatan: 55, patientSafety: 70, clinicalReasoning: 58, komunikasi: 65 },
    progressFitur: [
      { nama: "N-DC", progress: 100, selesai: 4, total: 4 },
      { nama: "N-Labs", progress: 55, selesai: 9, total: 16 },
      { nama: "N-Rush", progress: 0, selesai: 0, total: 3 },
      { nama: "N-Sync", progress: 50, selesai: 1, total: 2 },
      { nama: "N-Smart", progress: 33, selesai: 1, total: 3 },
    ],
    riwayatSesi: [
      { fitur: "N-Smart", judul: "Nyeri Dada Akut", skor: 62, waktu: "3 jam lalu", status: "selesai" },
      { fitur: "N-Labs", judul: "CPR Dewasa", skor: 70, waktu: "Kemarin", status: "selesai" },
      { fitur: "N-Labs", judul: "EKG Dasar", skor: null, waktu: "3 hari lalu", status: "dibaca" },
    ],
    catatan: "Perlu bimbingan tambahan pada clinical reasoning. Disarankan mengulang N-LABS Prosedur.",
  },
  {
    id: "m003", nama: "Citra Dewi", nim: "2021003",
    email: "citra.dewi@unair.ac.id", institusi: "Universitas Airlangga",
    akurasi: 58, patientSafety: 65, trend: "turun", lastActive: "1 hari lalu", status: "perlu_perhatian",
    radar: { akurasi: 58, kecepatan: 45, patientSafety: 65, clinicalReasoning: 50, komunikasi: 55 },
    progressFitur: [
      { nama: "N-DC", progress: 100, selesai: 4, total: 4 },
      { nama: "N-Labs", progress: 25, selesai: 4, total: 16 },
      { nama: "N-Rush", progress: 0, selesai: 0, total: 3 },
      { nama: "N-Sync", progress: 0, selesai: 0, total: 2 },
      { nama: "N-Smart", progress: 0, selesai: 0, total: 3 },
    ],
    riwayatSesi: [
      { fitur: "N-Labs", judul: "Triase START", skor: null, waktu: "1 hari lalu", status: "dibaca" },
      { fitur: "N-Labs", judul: "Pemasangan NGT", skor: 55, waktu: "3 hari lalu", status: "selesai" },
    ],
    catatan: "PERHATIAN: Trend menurun dan aktivitas berkurang. Perlu komunikasi langsung.",
  },
  {
    id: "m004", nama: "Dian Pratama", nim: "2021004",
    email: "dian.pratama@unair.ac.id", institusi: "Universitas Airlangga",
    akurasi: 91, patientSafety: 95, trend: "naik", lastActive: "30 menit lalu", status: "aktif",
    radar: { akurasi: 91, kecepatan: 88, patientSafety: 95, clinicalReasoning: 85, komunikasi: 90 },
    progressFitur: [
      { nama: "N-DC", progress: 100, selesai: 4, total: 4 },
      { nama: "N-Labs", progress: 100, selesai: 16, total: 16 },
      { nama: "N-Rush", progress: 67, selesai: 2, total: 3 },
      { nama: "N-Sync", progress: 100, selesai: 2, total: 2 },
      { nama: "N-Smart", progress: 100, selesai: 3, total: 3 },
    ],
    riwayatSesi: [
      { fitur: "N-Rush", judul: "Level 2 IGD", skor: 88, waktu: "30 menit lalu", status: "selesai" },
      { fitur: "N-Smart", judul: "Syok Hipovolemik", skor: 95, waktu: "2 jam lalu", status: "selesai" },
      { fitur: "N-Labs", judul: "Pemasangan Infus", skor: 100, waktu: "Kemarin", status: "selesai" },
      { fitur: "N-Rush", judul: "Level 1 IGD", skor: 92, waktu: "Kemarin", status: "selesai" },
    ],
    catatan: "Mahasiswa terbaik di kelas. Siap untuk level challenge berikutnya.",
  },
  {
    id: "m005", nama: "Eka Putri", nim: "2021005",
    email: "eka.putri@unair.ac.id", institusi: "Universitas Airlangga",
    akurasi: 55, patientSafety: 60, trend: "turun", lastActive: "2 hari lalu", status: "perlu_perhatian",
    radar: { akurasi: 55, kecepatan: 40, patientSafety: 60, clinicalReasoning: 45, komunikasi: 50 },
    progressFitur: [
      { nama: "N-DC", progress: 100, selesai: 4, total: 4 },
      { nama: "N-Labs", progress: 18, selesai: 3, total: 16 },
      { nama: "N-Rush", progress: 0, selesai: 0, total: 3 },
      { nama: "N-Sync", progress: 0, selesai: 0, total: 2 },
      { nama: "N-Smart", progress: 33, selesai: 1, total: 3 },
    ],
    riwayatSesi: [
      { fitur: "N-Smart", judul: "Pasien Sesak Napas", skor: 55, waktu: "2 hari lalu", status: "selesai" },
      { fitur: "N-Labs", judul: "Penanganan Luka Bakar", skor: null, waktu: "4 hari lalu", status: "dibaca" },
    ],
    catatan: "PERHATIAN: Mahasiswa kurang aktif. Tidak login selama 2 hari. Perlu intervensi.",
  },
];
