/**
 * N-GRADE Assessment Data
 * Bank soal kompetensi keperawatan — 7 area, 21+ pertanyaan
 */

export const competencyAreas = [
  { id: 'clinicalReasoning', nama: 'Clinical Reasoning & Assessment', icon: '🧠', color: 'from-blue-500 to-indigo-500', deskripsi: 'Kemampuan menganalisis data pasien dan menentukan diagnosis keperawatan' },
  { id: 'emergencyDecision', nama: 'Emergency Decision Making', icon: '⚡', color: 'from-red-500 to-orange-500', deskripsi: 'Ketepatan dan kecepatan pengambilan keputusan dalam situasi darurat' },
  { id: 'patientSafety', nama: 'Patient Safety & Infection Control', icon: '🛡️', color: 'from-green-500 to-emerald-500', deskripsi: 'Kepatuhan terhadap protokol keselamatan pasien dan pencegahan infeksi' },
  { id: 'communication', nama: 'Therapeutic Communication', icon: '💬', color: 'from-yellow-500 to-amber-500', deskripsi: 'Kemampuan komunikasi terapeutik dan SBAR dengan tim kesehatan' },
  { id: 'proceduralSkills', nama: 'Procedural Skills', icon: '💉', color: 'from-purple-500 to-violet-500', deskripsi: 'Ketepatan dalam melakukan prosedur keperawatan sesuai SOP' },
  { id: 'digitalLiteracy', nama: 'Digital Health Literacy', icon: '💻', color: 'from-cyan-500 to-blue-500', deskripsi: 'Literasi digital dalam konteks kesehatan dan keperawatan' },
  { id: 'ethics', nama: 'Professional Ethics', icon: '⚖️', color: 'from-pink-500 to-rose-500', deskripsi: 'Pemahaman etika profesi dan tanggung jawab profesional perawat' },
];

export const questionBank = [
  // === CLINICAL REASONING (3 soal) ===
  {
    id: 'cr-01', area: 'clinicalReasoning', type: 'case', difficulty: 'menengah', points: 15,
    question: 'Seorang pasien laki-laki 65 tahun datang ke IGD dengan keluhan sesak napas yang memberat sejak 2 hari. TD 150/90, Nadi 110x/mnt, RR 28x/mnt, SpO2 88%, suhu 37.5°C. Terdengar ronki basah di kedua lapang paru bawah. Riwayat CHF dan DM tipe 2. Apa prioritas assessment keperawatan yang paling tepat?',
    options: [
      { id: 'a', text: 'Lakukan EKG 12 lead dan cek enzim jantung' },
      { id: 'b', text: 'Kaji pola napas, auskultasi paru, evaluasi edema, cek produksi urin' },
      { id: 'c', text: 'Periksa gula darah sewaktu dan berikan insulin' },
      { id: 'd', text: 'Pasang NGT dan evaluasi intake nutrisi' },
    ],
    correctAnswer: 'b',
    explanation: 'Pada pasien CHF eksaserbasi akut, prioritas assessment adalah evaluasi status respirasi (pola napas, auskultasi untuk ronki/wheezing), status cairan (edema, JVP, produksi urin), dan perfusi jaringan. Assessment ini menentukan intervensi selanjutnya.',
  },
  {
    id: 'cr-02', area: 'clinicalReasoning', type: 'mcq', difficulty: 'mudah', points: 10,
    question: 'Pasien post-operasi appendektomi 6 jam yang lalu mengeluh nyeri pada area operasi dengan skala VAS 7/10, TD 130/85, Nadi 95x/mnt. Tindakan keperawatan yang paling tepat adalah:',
    options: [
      { id: 'a', text: 'Berikan analgesik sesuai protocol post-operasi dan evaluasi respon dalam 30 menit' },
      { id: 'b', text: 'Ajarkan teknik relaksasi napas dalam saja' },
      { id: 'c', text: 'Laporkan ke dokter untuk mendapat instruksi baru' },
      { id: 'd', text: 'Berikan kompres hangat di area operasi' },
    ],
    correctAnswer: 'a',
    explanation: 'VAS 7/10 termasuk nyeri berat yang memerlukan intervensi farmakologis. Pemberian analgesik sesuai protocol post-op (PRN order) adalah tindakan keperawatan mandiri yang tepat, diikuti evaluasi efektivitas.',
  },
  {
    id: 'cr-03', area: 'clinicalReasoning', type: 'mcq', difficulty: 'sulit', points: 15,
    question: 'Pasien wanita 30 tahun dengan riwayat epilepsi datang dengan kejang tonik-klonik yang berlangsung >5 menit. GCS E2V2M4, SpO2 89%, Nadi 140x/mnt. Setelah memposisikan pasien dan memproteksi jalan napas, prioritas selanjutnya adalah:',
    options: [
      { id: 'a', text: 'Memasang IV line dan memberikan loading cairan NaCl 0.9%' },
      { id: 'b', text: 'Memberikan antikonvulsan (diazepam/midazolam) sesuai protokol status epileptikus' },
      { id: 'c', text: 'Melakukan EEG monitoring segera' },
      { id: 'd', text: 'Memasang restrain untuk mencegah cedera' },
    ],
    correctAnswer: 'b',
    explanation: 'Kejang >5 menit adalah status epileptikus yang memerlukan antikonvulsan segera. Diazepam IV/rektal atau midazolam IM adalah first-line therapy. Restrain saat kejang justru kontraindikasi.',
  },

  // === EMERGENCY DECISION (3 soal) ===
  {
    id: 'ed-01', area: 'emergencyDecision', type: 'case', difficulty: 'sulit', points: 15,
    question: 'Di IGD datang 4 pasien bersamaan dari kecelakaan bus. Sebagai perawat triase, tentukan urutan prioritas penanganan:\n\nA) Laki-laki 40th, fraktur terbuka tibia, perdarahan aktif, sadar penuh\nB) Wanita 25th, penurunan kesadaran GCS 8, memar di kepala, pupil anisokor\nC) Anak 12th, laserasi superfisial di lengan, menangis, vital stabil\nD) Laki-laki 55th, nyeri dada, sesak, SpO2 82%, sianosis',
    options: [
      { id: 'a', text: 'B → D → A → C' },
      { id: 'b', text: 'D → B → A → C' },
      { id: 'c', text: 'A → B → D → C' },
      { id: 'd', text: 'B → A → D → C' },
    ],
    correctAnswer: 'a',
    explanation: 'B (GCS 8, pupil anisokor = herniasi otak iminen = MERAH), D (SpO2 82% = gangguan pernapasan kritis = MERAH tapi B lebih kritis karena mengancam otak), A (fraktur terbuka perdarahan = KUNING), C (laserasi superfisial = HIJAU).',
  },
  {
    id: 'ed-02', area: 'emergencyDecision', type: 'mcq', difficulty: 'menengah', points: 10,
    question: 'Seorang pasien tiba-tiba mengalami henti jantung di ruang rawat. Anda adalah perawat pertama yang menyadari. Urutan tindakan yang benar adalah:',
    options: [
      { id: 'a', text: 'Aktifkan Code Blue → Mulai CPR → Pasang AED saat tersedia → Lanjutkan CPR' },
      { id: 'b', text: 'Berikan nafas buatan → Cek nadi → Panggil bantuan → Mulai CPR' },
      { id: 'c', text: 'Cek respon → Panggil bantuan/Code Blue → Cek nadi → Mulai CPR → AED' },
      { id: 'd', text: 'Hubungi dokter → Persiapkan defibrilator → Posisikan pasien → Mulai CPR' },
    ],
    correctAnswer: 'c',
    explanation: 'Sesuai algoritma BHD AHA 2020: (1) Cek respon, (2) Panggil bantuan/aktifkan emergency response, (3) Cek nadi (maks 10 detik), (4) Mulai CPR 30:2, (5) Gunakan AED secepatnya.',
  },
  {
    id: 'ed-03', area: 'emergencyDecision', type: 'mcq', difficulty: 'menengah', points: 10,
    question: 'Pasien dengan riwayat alergi penisilin tiba-tiba mengalami gatal seluruh tubuh, bengkak di wajah, dan sesak napas 5 menit setelah injeksi antibiotik. TD 70/40. Tindakan pertama yang harus dilakukan:',
    options: [
      { id: 'a', text: 'Berikan antihistamin IV (difenhidramin)' },
      { id: 'b', text: 'Hentikan antibiotik, berikan Epinefrin IM 0.3-0.5 mg di paha lateral' },
      { id: 'c', text: 'Pasang IV line dan loading cairan kristaloid 1000ml' },
      { id: 'd', text: 'Berikan kortikosteroid IV dan observasi' },
    ],
    correctAnswer: 'b',
    explanation: 'Anafilaksis memerlukan: (1) Hentikan agen penyebab, (2) Epinefrin IM 0.3-0.5 mg di anterolateral paha — ini adalah FIRST-LINE dan life-saving. Antihistamin dan steroid adalah adjunct, bukan terapi utama.',
  },

  // === PATIENT SAFETY (3 soal) ===
  {
    id: 'ps-01', area: 'patientSafety', type: 'mcq', difficulty: 'mudah', points: 10,
    question: 'Dalam prinsip pemberian obat "5 Benar" (Five Rights), yang TIDAK termasuk adalah:',
    options: [
      { id: 'a', text: 'Benar Pasien, Benar Obat, Benar Dosis' },
      { id: 'b', text: 'Benar Waktu, Benar Rute' },
      { id: 'c', text: 'Benar Diagnosa' },
      { id: 'd', text: 'Semua di atas termasuk dalam 5 Benar' },
    ],
    correctAnswer: 'c',
    explanation: '5 Benar pemberian obat: Benar Pasien, Benar Obat, Benar Dosis, Benar Waktu, Benar Rute. "Benar Diagnosa" bukan bagian dari 5 Benar — itu domain medis.',
  },
  {
    id: 'ps-02', area: 'patientSafety', type: 'case', difficulty: 'menengah', points: 15,
    question: 'Seorang perawat akan memberikan transfusi darah pada pasien. Saat verifikasi, ditemukan golongan darah kantong adalah A+ sedangkan pasien bergolongan darah B+. Apa tindakan yang paling tepat?',
    options: [
      { id: 'a', text: 'Tetap berikan karena rhesus sama-sama positif' },
      { id: 'b', text: 'Hentikan prosedur, laporkan ke bank darah, minta kantong yang sesuai' },
      { id: 'c', text: 'Berikan dengan tetesan lambat sambil observasi reaksi' },
      { id: 'd', text: 'Konsultasikan ke dokter apakah boleh diberikan' },
    ],
    correctAnswer: 'b',
    explanation: 'Ketidakcocokan golongan darah ABO adalah potensi FATAL. Prosedur HARUS dihentikan segera, dilaporkan sebagai near-miss incident, dan kantong diganti yang sesuai. Tidak ada kompromi dalam keselamatan transfusi.',
  },
  {
    id: 'ps-03', area: 'patientSafety', type: 'mcq', difficulty: 'menengah', points: 10,
    question: 'Saat melakukan prosedur pemasangan kateter urine, langkah yang paling penting untuk pencegahan infeksi adalah:',
    options: [
      { id: 'a', text: 'Menggunakan kateter dengan ukuran terbesar yang tersedia' },
      { id: 'b', text: 'Teknik aseptik/steril sepanjang prosedur, termasuk hand hygiene dan area persiapan steril' },
      { id: 'c', text: 'Memberikan antibiotik profilaksis sebelum pemasangan' },
      { id: 'd', text: 'Mengganti kateter setiap 24 jam' },
    ],
    correctAnswer: 'b',
    explanation: 'Teknik aseptik adalah kunci pencegahan CAUTI (Catheter-Associated UTI). Hand hygiene, sarung tangan steril, drape steril, dan non-touch technique wajib dilakukan.',
  },

  // === COMMUNICATION (3 soal) ===
  {
    id: 'cm-01', area: 'communication', type: 'case', difficulty: 'menengah', points: 15,
    question: 'Pasien Tn. Ahmad post-operasi mengeluh nyeri dada dan sesak. SpO2 turun dari 96% menjadi 89%, Nadi 120x/mnt. Anda perlu melapor ke dokter via telepon. Menggunakan format SBAR, mana yang paling tepat?',
    options: [
      { id: 'a', text: 'S: "Dokter, pasien Tn. Ahmad sesak." B: "Dia habis operasi." A: "Sepertinya ada masalah." R: "Mohon datang."' },
      { id: 'b', text: 'S: "Saya melapor tentang Tn. Ahmad di Ruang Bedah bed 3, post-op hari ke-1, saat ini mengeluh nyeri dada dan sesak napas." B: "Pasien post-appendektomi 12 jam lalu, riwayat hipertensi." A: "SpO2 turun dari 96% ke 89%, Nadi 120x/mnt. Saya curigai kemungkinan emboli paru." R: "Mohon evaluasi segera, saya sudah berikan O2 nasal kanula 4 LPM dan siapkan EKG."' },
      { id: 'c', text: '"Dokter, tolong ke sini sekarang, pasien sesak berat dan saya tidak tahu harus bagaimana."' },
      { id: 'd', text: 'S: "Tn. Ahmad sesak." B: "Post-op." A: "SpO2 rendah." R: "Butuh bantuan."' },
    ],
    correctAnswer: 'b',
    explanation: 'SBAR yang efektif: Situation (identitas + keluhan spesifik), Background (riwayat relevan), Assessment (data objektif + analisis klinis), Recommendation (permintaan spesifik + tindakan yang sudah dilakukan).',
  },
  {
    id: 'cm-02', area: 'communication', type: 'mcq', difficulty: 'mudah', points: 10,
    question: 'Dalam komunikasi terapeutik dengan pasien yang cemas sebelum operasi, teknik yang paling tepat adalah:',
    options: [
      { id: 'a', text: '"Tidak usah takut, operasi ini mudah kok"' },
      { id: 'b', text: '"Saya memahami perasaan cemas Anda. Bisa ceritakan apa yang menjadi kekhawatiran Anda?"' },
      { id: 'c', text: '"Tenang saja, yang lain juga operasi dan baik-baik saja"' },
      { id: 'd', text: '"Kalau takut, mau tidak jadi operasi saja?"' },
    ],
    correctAnswer: 'b',
    explanation: 'Teknik komunikasi terapeutik yang tepat: (1) Validasi perasaan pasien, (2) Explorasi kekhawatiran spesifik, (3) Tunjukkan empati. Minimalisasi perasaan ("tidak usah takut") justru kontraproduktif.',
  },
  {
    id: 'cm-03', area: 'communication', type: 'mcq', difficulty: 'menengah', points: 10,
    question: 'Saat handover shift (serah terima pasien), informasi esensial yang harus disampaikan meliputi:',
    options: [
      { id: 'a', text: 'Nama pasien dan diagnosis saja sudah cukup' },
      { id: 'b', text: 'Identitas, diagnosis, rencana terapi, tindakan yang sudah dilakukan, masalah aktif, dan rencana tindak lanjut' },
      { id: 'c', text: 'Hanya masalah yang belum terselesaikan' },
      { id: 'd', text: 'Catatan lengkap dalam rekam medis tanpa penjelasan verbal' },
    ],
    correctAnswer: 'b',
    explanation: 'Handover yang efektif menggunakan structured format (I-SBAR-R) mencakup semua informasi kritis. Komunikasi verbal melengkapi dokumentasi tertulis untuk mencegah informasi terlewat.',
  },

  // === PROCEDURAL SKILLS (3 soal) ===
  {
    id: 'pk-01', area: 'proceduralSkills', type: 'mcq', difficulty: 'mudah', points: 10,
    question: 'Dalam prosedur pemasangan infus IV, sudut insersi jarum yang benar ke dalam vena adalah:',
    options: [
      { id: 'a', text: '45-60 derajat' },
      { id: 'b', text: '15-30 derajat' },
      { id: 'c', text: '90 derajat (tegak lurus)' },
      { id: 'd', text: '5-10 derajat' },
    ],
    correctAnswer: 'b',
    explanation: 'Sudut insersi IV yang benar adalah 15-30 derajat dengan bevel menghadap ke atas. Sudut terlalu besar berisiko menembus dinding posterior vena.',
  },
  {
    id: 'pk-02', area: 'proceduralSkills', type: 'mcq', difficulty: 'menengah', points: 10,
    question: 'Saat melakukan injeksi intramuskular di area deltoid, landmark anatomis yang benar adalah:',
    options: [
      { id: 'a', text: '2-3 jari di bawah acromion process, di tengah otot deltoid' },
      { id: 'b', text: 'Di bagian atas bahu, tepat di atas acromion' },
      { id: 'c', text: 'Di bagian bawah lengan atas, dekat siku' },
      { id: 'd', text: 'Di area mana saja pada lengan atas' },
    ],
    correctAnswer: 'a',
    explanation: 'Area injeksi IM deltoid: 2-3 jari (sekitar 5cm) di bawah acromion process, di bagian tengah/lateral otot deltoid. Terlalu tinggi berisiko cedera saraf/bursa, terlalu rendah berisiko cedera saraf radialis.',
  },
  {
    id: 'pk-03', area: 'proceduralSkills', type: 'mcq', difficulty: 'menengah', points: 10,
    question: 'Pada resusitasi jantung paru (CPR) dewasa, kedalaman dan kecepatan kompresi yang benar adalah:',
    options: [
      { id: 'a', text: '3-4 cm, 60-80 kali/menit' },
      { id: 'b', text: '5-6 cm, 100-120 kali/menit' },
      { id: 'c', text: '7-8 cm, 120-140 kali/menit' },
      { id: 'd', text: '4-5 cm, 80-100 kali/menit' },
    ],
    correctAnswer: 'b',
    explanation: 'Sesuai guideline AHA 2020: kedalaman 5-6 cm (2-2.4 inci) dengan kecepatan 100-120 kali/menit. Push hard, push fast, allow full recoil.',
  },

  // === DIGITAL LITERACY (3 soal) ===
  {
    id: 'dl-01', area: 'digitalLiteracy', type: 'case', difficulty: 'menengah', points: 10,
    question: 'Seorang pasien bertanya kepada Anda: "Suster, saya baca di Facebook kalau minum air kelapa 3 gelas sehari bisa menyembuhkan diabetes. Benar tidak?" Respons yang paling tepat adalah:',
    options: [
      { id: 'a', text: '"Iya, coba saja tidak ada salahnya"' },
      { id: 'b', text: '"Itu hoax, jangan percaya informasi dari internet"' },
      { id: 'c', text: '"Informasi itu belum terbukti secara ilmiah. Diabetes memerlukan pengobatan yang sudah divalidasi. Saya sarankan berkonsultasi dengan dokter dan merujuk pada sumber terpercaya seperti PERKENI atau WHO."' },
      { id: 'd', text: '"Saya tidak tahu, tanya dokter saja"' },
    ],
    correctAnswer: 'c',
    explanation: 'Perawat memiliki peran edukasi: (1) Tidak memvalidasi klaim tanpa evidence, (2) Memberikan informasi berbasis bukti, (3) Merujuk ke sumber terpercaya, (4) Menjaga hubungan terapeutik.',
  },
  {
    id: 'dl-02', area: 'digitalLiteracy', type: 'mcq', difficulty: 'mudah', points: 10,
    question: 'Dalam penggunaan Rekam Medis Elektronik (RME/EHR), prinsip keamanan data yang HARUS dipatuhi perawat adalah:',
    options: [
      { id: 'a', text: 'Boleh berbagi password dengan rekan satu tim untuk efisiensi' },
      { id: 'b', text: 'Log out setelah selesai, gunakan password unik, jangan akses data pasien yang bukan tanggungan, laporkan jika ada akses tidak sah' },
      { id: 'c', text: 'Screenshot data pasien untuk dokumentasi pribadi boleh dilakukan' },
      { id: 'd', text: 'Diskusikan data pasien di grup WhatsApp tim untuk koordinasi' },
    ],
    correctAnswer: 'b',
    explanation: 'Keamanan data pasien (sesuai UU PDP Indonesia dan standar internasional): password pribadi, log out wajib, prinsip need-to-know, dan pelaporan insiden keamanan. Sharing password dan screenshot data pasien adalah pelanggaran.',
  },
  {
    id: 'dl-03', area: 'digitalLiteracy', type: 'mcq', difficulty: 'menengah', points: 10,
    question: 'Penggunaan Artificial Intelligence (AI) dalam keperawatan yang TEPAT dan ETIS adalah:',
    options: [
      { id: 'a', text: 'Menggantikan clinical judgment perawat sepenuhnya' },
      { id: 'b', text: 'Sebagai alat bantu clinical decision support untuk analisis data, prediksi risiko, dan rekomendasi — dengan validasi oleh tenaga kesehatan' },
      { id: 'c', text: 'Membiarkan AI menentukan diagnosis dan pengobatan pasien' },
      { id: 'd', text: 'Menggunakan ChatGPT untuk menulis catatan keperawatan tanpa review' },
    ],
    correctAnswer: 'b',
    explanation: 'AI adalah ALAT BANTU, bukan pengganti. Prinsipnya: AI-assisted, human-validated. Perawat tetap bertanggung jawab atas clinical judgment dan harus memvalidasi semua output AI.',
  },

  // === ETHICS (3 soal) ===
  {
    id: 'et-01', area: 'ethics', type: 'case', difficulty: 'menengah', points: 15,
    question: 'Seorang pasien terminal kanker stadium 4 menolak kemoterapi lanjutan dan memilih perawatan paliatif. Keluarga pasien meminta Anda untuk "membujuk" pasien agar mau kemo. Tindakan yang paling etis adalah:',
    options: [
      { id: 'a', text: 'Membujuk pasien sesuai permintaan keluarga karena kemo bisa memperpanjang hidup' },
      { id: 'b', text: 'Menghormati otonomi pasien, memberikan informasi lengkap tentang semua opsi, fasilitasi komunikasi antara pasien dan keluarga' },
      { id: 'c', text: 'Meminta dokter memutuskan dan mengikuti saja' },
      { id: 'd', text: 'Diam saja, bukan urusan perawat' },
    ],
    correctAnswer: 'b',
    explanation: 'Prinsip etika: Autonomy (hak pasien menentukan sendiri), Beneficence, dan Non-maleficence. Perawat menghormati keputusan pasien yang kompeten, memberikan informed consent, dan memfasilitasi family conference.',
  },
  {
    id: 'et-02', area: 'ethics', type: 'mcq', difficulty: 'mudah', points: 10,
    question: 'Prinsip etika keperawatan yang menyatakan "Tidak melakukan tindakan yang merugikan pasien" adalah:',
    options: [
      { id: 'a', text: 'Autonomy (Otonomi)' },
      { id: 'b', text: 'Beneficence (Berbuat Baik)' },
      { id: 'c', text: 'Non-maleficence (Tidak Merugikan)' },
      { id: 'd', text: 'Justice (Keadilan)' },
    ],
    correctAnswer: 'c',
    explanation: 'Non-maleficence (primum non nocere — "pertama, jangan merugikan") adalah prinsip dasar etika kesehatan. Setiap tindakan harus mempertimbangkan risiko versus manfaat.',
  },
  {
    id: 'et-03', area: 'ethics', type: 'mcq', difficulty: 'menengah', points: 10,
    question: 'Anda mendapati rekan perawat melakukan kesalahan pemberian obat yang belum diketahui pasien atau dokter. Tindakan yang paling profesional dan etis adalah:',
    options: [
      { id: 'a', text: 'Diam saja karena tidak mau menyulitkan rekan' },
      { id: 'b', text: 'Langsung melaporkan ke kepala ruangan tanpa berbicara dengan rekan' },
      { id: 'c', text: 'Diskusikan dengan rekan, dorong untuk melaporkan, pastikan pasien mendapat penanganan yang tepat, dan dukung pelaporan insiden' },
      { id: 'd', text: 'Ceritakan ke perawat lain agar berhati-hati' },
    ],
    correctAnswer: 'c',
    explanation: 'Kultur patient safety mendorong pelaporan insiden (just culture, bukan blame culture). Langkah: (1) Pastikan keselamatan pasien, (2) Diskusi profesional dengan rekan, (3) Dukung pelaporan insiden untuk pembelajaran sistem.',
  },
];

export const benchmarks = {
  nasional: 65,
  institusi: 72,
};

// Mock assessment history
export const assessmentHistory = [
  {
    id: 'ah-01',
    tanggal: '2026-05-10',
    skorTotal: 68,
    durasi: 22, // minutes
    skorPerArea: {
      clinicalReasoning: 72, emergencyDecision: 65, patientSafety: 75,
      communication: 60, proceduralSkills: 70, digitalLiteracy: 58, ethics: 78,
    },
  },
  {
    id: 'ah-02',
    tanggal: '2026-05-20',
    skorTotal: 74,
    durasi: 18,
    skorPerArea: {
      clinicalReasoning: 78, emergencyDecision: 72, patientSafety: 80,
      communication: 68, proceduralSkills: 75, digitalLiteracy: 65, ethics: 80,
    },
  },
];
