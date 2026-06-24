export const materiList = [
  {
    id: "m001",
    judul: "Penanganan Sesak Napas Akut",
    kategori: "Kedaruratan",
    icon: "🫁",
    validasi: "dr. Siti Rahayu, M.Kep",
    sumber: ["SDKI 2017", "WHO Guideline 2023"],
    evidenceLevel: "Level Ia",
    evidenceDesc: "Systematic Review of Randomized Controlled Trials (AHA Guidelines 2023)",
    ringkasan: "Sesak napas akut memerlukan penanganan cepat dan sistematis.",
    algoritma: [
      { kondisi: "SpO2 < 90%", tindakan: "Berikan O2, atur posisi semi-fowler" },
      { kondisi: "SpO2 90-94%", tindakan: "Monitor ketat, siapkan O2" },
      { kondisi: "SpO2 ≥ 95%", tindakan: "Observasi, dokumentasi" }
    ],
    poinPenting: [
      "Airway selalu menjadi prioritas utama",
      "Dokumentasi setiap 15 menit",
      "Libatkan dokter jika kondisi memburuk",
      "Posisi semi-fowler membantu ekspansi paru"
    ],
    bookmark: false
  },
  {
    id: "m002",
    judul: "Henti Jantung - Algoritma BLS",
    kategori: "Kedaruratan",
    icon: "❤️",
    validasi: "dr. Ahmad Fauzi, Sp.EM",
    sumber: ["AHA Guidelines 2020", "ACLS Protocol"],
    evidenceLevel: "Level Ia",
    evidenceDesc: "High-Quality Systematic Review of Cohort & Practice Guidelines (AHA 2020)",
    ringkasan: "Basic Life Support untuk henti jantung dewasa.",
    algoritma: [
      { kondisi: "Tidak ada respons + tidak bernapas", tindakan: "Aktifkan emergency response, mulai CPR" },
      { kondisi: "CPR dimulai", tindakan: "30 kompresi : 2 ventilasi, kedalaman 5-6cm" },
      { kondisi: "AED tersedia", tindakan: "Pasang AED, ikuti instruksi mesin" }
    ],
    poinPenting: [
      "Push hard, push fast — minimal 100x/menit",
      "Minimisasi interupsi kompresi",
      "Rotasi petugas CPR setiap 2 menit",
      "Dokumentasi waktu mulai CPR"
    ],
    bookmark: false
  },
  {
    id: "m003",
    judul: "Syok Hipovolemik",
    kategori: "Kedaruratan",
    icon: "🩸",
    validasi: "dr. Maya Sari, M.Kep",
    sumber: ["ATLS Protocol", "SDKI 2017"],
    evidenceLevel: "Level Ib",
    evidenceDesc: "Randomized Controlled Trial (ATLS Guidelines 10th Edition)",
    ringkasan: "Penanganan syok akibat kehilangan volume cairan.",
    algoritma: [
      { kondisi: "TD < 90 mmHg + takikardia", tindakan: "Pasang IV line 2 jalur, bolus NaCl 0.9%" },
      { kondisi: "Perdarahan aktif", tindakan: "Hentikan perdarahan, elevasikan area" },
      { kondisi: "Respon buruk setelah 1L cairan", tindakan: "Segera hubungi dokter" }
    ],
    poinPenting: [
      "Monitor urine output minimal 0.5 ml/kgBB/jam",
      "Posisi Trendelenburg untuk syok",
      "Catat semua input dan output cairan",
      "Siapkan transfusi jika Hb < 7"
    ],
    bookmark: true
  },
  {
    id: "m004",
    judul: "Triase START",
    kategori: "Kedaruratan",
    icon: "🏥",
    validasi: "dr. Budi Santoso, Sp.EM",
    sumber: ["START Triage Protocol", "Pedoman IGD Indonesia"],
    evidenceLevel: "Level IIa",
    evidenceDesc: "Well-designed Controlled Study without Randomization (START Protocol)",
    ringkasan: "Simple Triage and Rapid Treatment untuk korban massal.",
    algoritma: [
      { kondisi: "Tidak bernapas setelah reposisi airway", tindakan: "HITAM — meninggal/tidak dapat diselamatkan" },
      { kondisi: "RR > 30, CRT > 2 detik, atau tidak mengikuti perintah", tindakan: "MERAH — segera/immediate" },
      { kondisi: "RR 10-30, CRT < 2 detik, mengikuti perintah", tindakan: "KUNING — tertunda/delayed" },
      { kondisi: "Bisa berjalan sendiri", tindakan: "HIJAU — ringan/minor" }
    ],
    poinPenting: [
      "Setiap pasien dinilai maksimal 30 detik",
      "Tidak melakukan tindakan saat triase kecuali buka airway",
      "Gunakan tag triase berwarna",
      "Reassess secara berkala"
    ],
    bookmark: false
  },
  {
    id: "m005",
    judul: "Pemasangan Infus IV",
    kategori: "Tindakan Klinis",
    icon: "💉",
    validasi: "Ns. Dewi Rahayu, M.Kep",
    sumber: ["SOP RSUP 2023", "SDKI 2017"],
    evidenceLevel: "Level Ib",
    evidenceDesc: "Individual Randomized Controlled Trial with Narrow Confidence Interval",
    ringkasan: "Prosedur pemasangan akses intravena perifer.",
    algoritma: [
      { kondisi: "Vena tidak terlihat", tindakan: "Hangatkan area, minta pasien pump tangan" },
      { kondisi: "Vena terlihat", tindakan: "Desinfeksi, tusuk 15-30 derajat" },
      { kondisi: "Darah flashback muncul", tindakan: "Advance kateter, cabut jarum, sambungkan infus" }
    ],
    poinPenting: [
      "Gunakan APD lengkap",
      "Cek tanggal kadaluarsa alat",
      "Fiksasi dengan baik menggunakan plester",
      "Dokumentasi tanggal pemasangan"
    ],
    bookmark: false
  },
  {
    id: "m006",
    judul: "Penanganan Nyeri Dada",
    kategori: "Medikal",
    icon: "💔",
    validasi: "dr. Rini Kartika, Sp.JP",
    sumber: ["ESC Guidelines 2023", "SDKI 2017"],
    evidenceLevel: "Level Ia",
    evidenceDesc: "Systematic Review of RCTs with Meta-Analysis (ESC Guidelines 2023)",
    ringkasan: "Assessment dan penanganan awal nyeri dada akut.",
    algoritma: [
      { kondisi: "Nyeri dada + EKG ST elevasi", tindakan: "Aktivasi code STEMI, aspirinase, O2" },
      { kondisi: "Nyeri dada tanpa perubahan EKG", tindakan: "Monitor, EKG serial, troponin" },
      { kondisi: "Nyeri dada + syok", tindakan: "Resusitasi segera, STEMI protocol" }
    ],
    poinPenting: [
      "Door-to-balloon time < 90 menit",
      "MONA protocol: Morphine, O2, Nitrat, Aspirin",
      "Pasang monitor EKG segera",
      "IV line 2 jalur"
    ],
    bookmark: false
  },
  {
    id: "m007",
    judul: "Syok Anafilaksis",
    kategori: "Kedaruratan",
    icon: "⚠️",
    validasi: "dr. Ahmad Fauzi, Sp.EM",
    sumber: ["EAACI Anaphylaxis Guidelines 2021", "SDKI 2017"],
    evidenceLevel: "Level Ia",
    evidenceDesc: "Guideline based on Systematic Reviews of RCTs (EAACI 2021)",
    ringkasan: "Reaksi alergi berat yang mengancam jiwa — membutuhkan penanganan segera dengan epinefrin.",
    algoritma: [
      { kondisi: "Gejala anafilaksis teridentifikasi", tindakan: "Berikan epinefrin IM 0.3-0.5mg di paha anterolateral" },
      { kondisi: "Tidak ada respons dalam 5 menit", tindakan: "Ulangi dosis epinefrin, pasang IV line" },
      { kondisi: "Hipotensi persisten", tindakan: "Resusitasi cairan NaCl 0.9% 20ml/kgBB" }
    ],
    poinPenting: [
      "Epinefrin IM adalah lini pertama — JANGAN ditunda",
      "Posisi supine dengan kaki elevasi (kecuali ada distress napas)",
      "Hentikan paparan alergen segera",
      "Observasi minimal 6-8 jam setelah pemberian epinefrin"
    ],
    bookmark: false
  },
  {
    id: "m008",
    judul: "Manajemen Nyeri Akut",
    kategori: "Medikal",
    icon: "😣",
    validasi: "dr. Maya Sari, M.Kep",
    sumber: ["WHO Pain Ladder", "SDKI 2017"],
    evidenceLevel: "Level Ib",
    evidenceDesc: "Clinical Practice Guideline based on RCT Evidence (WHO Pain Ladder)",
    ringkasan: "Pendekatan sistematis dalam menilai dan mengelola nyeri pasien menggunakan WHO pain ladder.",
    algoritma: [
      { kondisi: "Nyeri ringan (skala 1-3)", tindakan: "Non-opioid: Parasetamol atau NSAID + teknik non-farmako" },
      { kondisi: "Nyeri sedang (skala 4-6)", tindakan: "Opioid lemah: Tramadol atau Codein + non-opioid" },
      { kondisi: "Nyeri berat (skala 7-10)", tindakan: "Opioid kuat: Morfin atau Fentanyl + monitoring ketat" }
    ],
    poinPenting: [
      "Assessment nyeri menggunakan skala NRS or Wong-Baker FACES",
      "Evaluasi ulang 30 menit setelah intervensi farmakologis",
      "Teknik non-farmako: distraksi, relaksasi napas dalam, kompres",
      "Dokumentasikan respons pasien terhadap intervensi nyeri"
    ],
    bookmark: false
  },
  {
    id: "m009",
    judul: "Perawatan Luka Diabetes",
    kategori: "Bedah",
    icon: "🦶",
    validasi: "Ns. Dewi Rahayu, M.Kep",
    sumber: ["IWGDF Guidelines 2023", "Pedoman Perawatan Luka Indonesia"],
    evidenceLevel: "Level IIa",
    evidenceDesc: "Well-designed Systematic Review of Cohort Studies (IWGDF 2023)",
    ringkasan: "Perawatan luka kaki diabetik memerlukan pendekatan multidisiplin dan assessment komprehensif.",
    algoritma: [
      { kondisi: "Luka grade 1 (superfisial)", tindakan: "Debridement ringan, balut moist wound healing" },
      { kondisi: "Luka grade 2-3 (dalam/abses)", tindakan: "Debridement tajam, kultur luka, antibiotik sesuai kultur" },
      { kondisi: "Luka grade 4-5 (gangren)", tindakan: "Konsultasi bedah vaskular, evaluasi amputasi" }
    ],
    poinPenting: [
      "Klasifikasi Wagner untuk grading luka diabetik",
      "Offloading pressure dari area luka",
      "Kontrol gula darah — target HbA1c < 7%",
      "Evaluasi vaskularisasi dengan ABI (Ankle Brachial Index)"
    ],
    bookmark: false
  },
  {
    id: "m010",
    judul: "Pencegahan Infeksi Nosokomial",
    kategori: "Medikal",
    icon: "🦠",
    validasi: "dr. Rini Kartika, Sp.PD",
    sumber: ["WHO Hand Hygiene Guidelines", "PPI KEMENKES 2022"],
    evidenceLevel: "Level Ia",
    evidenceDesc: "Systematic Reviews of Controlled Trials and CDC Guidelines (WHO Hand Hygiene)",
    ringkasan: "Infeksi terkait pelayanan kesehatan (HAIs) dapat dicegah melalui penerapan PPI yang konsisten.",
    algoritma: [
      { kondisi: "Sebelum kontak pasien", tindakan: "Cuci tangan dengan sabun/handrub — 5 moments hand hygiene" },
      { kondisi: "Tindakan invasif", tindakan: "APD lengkap, teknik aseptik, bundle prevention" },
      { kondisi: "Outbreak terdeteksi", tindakan: "Isolasi, surveillance, decontaminasi lingkungan" }
    ],
    poinPenting: [
      "5 Moments Hand Hygiene WHO harus dipatuhi 100%",
      "Bundle VAP, CLABSI, CAUTI untuk pencegahan infeksi device-related",
      "Standar penggunaan APD berdasarkan level risiko",
      "Dekontaminasi permukaan high-touch setiap 2 jam"
    ],
    bookmark: false
  },
  {
    id: "m011",
    judul: "Resusitasi Neonatus",
    kategori: "Anak",
    icon: "👶",
    validasi: "dr. Budi Santoso, Sp.A",
    sumber: ["NRP Guidelines 2020", "IDAI Panduan 2023"],
    evidenceLevel: "Level Ia",
    evidenceDesc: "Clinical Practice Guideline based on multi-center RCTs (NRP 2020)",
    ringkasan: "Algoritma resusitasi pada bayi baru lahir yang tidak bernapas atau bernapas inadekuat.",
    algoritma: [
      { kondisi: "Bayi lahir tidak menangis/bernapas", tindakan: "Keringkan, stimulasi, bersihkan jalan napas" },
      { kondisi: "Napas tidak adekuat setelah 30 detik", tindakan: "VTP (Ventilasi Tekanan Positif) 40-60x/menit" },
      { kondisi: "HR < 60 setelah VTP 30 detik", tindakan: "Kompresi dada 3:1, pertimbangkan epinefrin" }
    ],
    poinPenting: [
      "Golden minute — 60 detik pertama sangat kritis",
      "Suhu bayi harus dijaga 36.5-37.5°C",
      "Rasio kompresi:ventilasi 3:1 (bukan 30:2 seperti dewasa)",
      "Konsentrasi O2 awal 21% untuk bayi cukup bulan"
    ],
    bookmark: false
  }
];

export const kategoriMateri = [
  "Semua",
  "Kedaruratan",
  "Medikal",
  "Bedah",
  "Tindakan Klinis",
  "Anak",
  "Maternitas"
];
