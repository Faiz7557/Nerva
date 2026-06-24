/**
 * N-SYNC Collaborative Simulation Scenarios
 * Virtual collaborative simulation with AI-simulated team members
 */

const scenarios = [
  // ====== SCENARIO 1: CODE BLUE ======
  {
    id: 'sync-01',
    title: 'Code Blue Response',
    description: 'Pasien ditemukan tidak responsif di ruang rawat inap. Tim Code Blue harus segera merespons dengan koordinasi yang baik.',
    setting: 'Ruang Rawat Inap Lantai 3, RS Pendidikan NERVA',
    difficulty: 'Sulit',
    difficultyColor: 'text-red-400',
    estimatedTime: 15,
    patient: {
      nama: 'Tn. Harjo', usia: 62, kondisi: 'Post-op hari ke-2, riwayat CHF dan DM tipe 2. Ditemukan tidak responsif oleh perawat jaga.',
      vitalSigns: { hr: 0, spo2: 0, systolic: 0, diastolic: 0, rr: 0, temp: 36.2, gcs: 3 },
    },
    roles: [
      { id: 'leader', nama: 'Team Leader', deskripsi: 'Mengkoordinasi seluruh tim resusitasi, membuat keputusan klinis, dan memastikan alur ACLS berjalan sesuai protokol.', icon: '👑', color: 'from-yellow-500 to-amber-500' },
      { id: 'primary', nama: 'Primary Nurse (CPR)', deskripsi: 'Melakukan kompresi dada berkualitas tinggi (100-120x/mnt, 5-6cm), bergantian setiap 2 menit.', icon: '❤️', color: 'from-red-500 to-rose-500' },
      { id: 'secondary', nama: 'Secondary Nurse (Obat)', deskripsi: 'Menyiapkan dan memberikan obat resusitasi (epinefrin, amiodaron), memasang akses IV.', icon: '💊', color: 'from-purple-500 to-violet-500' },
      { id: 'recorder', nama: 'Recorder/Observer', deskripsi: 'Mendokumentasikan waktu, tindakan, dan ritme. Mengingatkan interval obat dan siklus CPR.', icon: '📋', color: 'from-blue-500 to-cyan-500' },
    ],
    steps: [
      {
        id: 'step-1', phase: 'Identifikasi', title: 'Identifikasi Henti Jantung',
        activeRole: 'leader',
        narration: 'Anda memasuki ruangan dan menemukan Tn. Harjo tidak responsif. Monitor menunjukkan flat line. Apa tindakan pertama Anda?',
        options: [
          { id: 'a', text: 'Cek respon pasien, panggil bantuan, dan aktifkan Code Blue', isCorrect: true, feedback: '✅ Tepat! Cek respon (tepuk bahu, panggil keras), panggil bantuan, aktifkan Code Blue. Sesuai algoritma BHD.' },
          { id: 'b', text: 'Langsung mulai CPR tanpa mengecek respon', isCorrect: false, feedback: '❌ Harus cek respon dan nadi terlebih dahulu (maks 10 detik). CPR pada pasien yang masih ada nadi bisa berbahaya.' },
          { id: 'c', text: 'Hubungi keluarga pasien terlebih dahulu', isCorrect: false, feedback: '❌ Prioritas adalah menyelamatkan nyawa. Komunikasi keluarga dilakukan setelah resusitasi dimulai.' },
        ],
        teamChat: [
          { role: 'primary', message: 'Siap di posisi untuk CPR! Alas keras sudah dipasang.', delay: 2 },
          { role: 'recorder', message: 'Timer siap. Saya catat waktu mulai: 14:32.', delay: 3 },
        ],
        vitalUpdate: { hr: 0, spo2: 0, systolic: 0, diastolic: 0 },
      },
      {
        id: 'step-2', phase: 'Resusitasi', title: 'Mulai CPR dan Pasang AED',
        activeRole: 'primary',
        narration: 'Code Blue telah diaktifkan. Tim sudah berkumpul. Anda sebagai Primary Nurse harus memulai kompresi dada. Bagaimana teknik CPR yang benar?',
        options: [
          { id: 'a', text: 'Kompresi 30:2, kedalaman 5-6 cm, kecepatan 100-120x/mnt, allow full recoil', isCorrect: true, feedback: '✅ Sempurna! Push hard, push fast, allow full recoil, minimize interruptions. Sesuai AHA 2020.' },
          { id: 'b', text: 'Kompresi 15:2, kedalaman 3-4 cm', isCorrect: false, feedback: '❌ Untuk dewasa: rasio 30:2, kedalaman 5-6 cm. Rasio 15:2 untuk anak dengan 2 penolong.' },
          { id: 'c', text: 'Mulai dengan ventilasi terlebih dahulu, baru kompresi', isCorrect: false, feedback: '❌ Pada dewasa, kompresi dimulai terlebih dahulu (C-A-B), bukan ventilasi (A-B-C lama).' },
        ],
        teamChat: [
          { role: 'leader', message: 'Bagus! Lanjutkan CPR berkualitas. AED sedang dipasang.', delay: 2 },
          { role: 'secondary', message: 'IV line sudah terpasang di antecubiti kanan. Epinefrin siap.', delay: 4 },
          { role: 'recorder', message: 'CPR dimulai 14:33. Saya hitung siklus 2 menit.', delay: 3 },
        ],
        vitalUpdate: { hr: 0, spo2: 15, systolic: 40, diastolic: 20 },
      },
      {
        id: 'step-3', phase: 'Resusitasi', title: 'Analisis Ritme — VF Terdeteksi',
        activeRole: 'leader',
        narration: 'AED menunjukkan Ventricular Fibrillation (VF). AED menyarankan "Shock Advised". Sebagai Team Leader, apa instruksi Anda?',
        options: [
          { id: 'a', text: '"Semua menjauh! Saya akan defibrilasi. Clear!" — pastikan semua personel tidak menyentuh pasien, lalu berikan shock', isCorrect: true, feedback: '✅ Benar! Prosedur keselamatan sebelum defibrilasi: pastikan semua clear, beri shock, lalu SEGERA lanjutkan CPR tanpa cek nadi.' },
          { id: 'b', text: 'Berikan epinefrin dulu sebelum defibrilasi', isCorrect: false, feedback: '❌ Pada VF/VT tanpa nadi, defibrilasi FIRST. Epinefrin diberikan setelah shock atau setelah ritme non-shockable.' },
          { id: 'c', text: 'Cek nadi dulu sebelum memberikan shock', isCorrect: false, feedback: '❌ AED sudah menganalisis ritme. Jangan tunda defibrilasi untuk cek nadi — setiap menit keterlambatan menurunkan survival 10%.' },
        ],
        teamChat: [
          { role: 'primary', message: 'Clear dari sisi saya!', delay: 1 },
          { role: 'secondary', message: 'Clear! Epinefrin 1mg siap untuk siklus berikutnya.', delay: 2 },
          { role: 'recorder', message: 'Shock pertama: 14:35. VF confirmed.', delay: 3 },
        ],
        vitalUpdate: { hr: 0, spo2: 20, systolic: 0, diastolic: 0 },
      },
      {
        id: 'step-4', phase: 'Resusitasi', title: 'Post-Shock — Lanjutkan CPR',
        activeRole: 'primary',
        narration: 'Shock telah diberikan. Apa yang harus dilakukan segera setelah defibrilasi?',
        options: [
          { id: 'a', text: 'Segera lanjutkan CPR selama 2 menit tanpa cek nadi, kemudian analisis ritme lagi', isCorrect: true, feedback: '✅ Benar! Setelah shock, LANGSUNG lanjutkan CPR 2 menit (5 siklus 30:2). Cek ritme setiap 2 menit.' },
          { id: 'b', text: 'Tunggu dan cek nadi untuk melihat apakah shock berhasil', isCorrect: false, feedback: '❌ Jangan tunda CPR untuk cek nadi. Lanjutkan CPR segera — cek ritme setelah 2 menit siklus penuh.' },
          { id: 'c', text: 'Berikan shock lagi segera', isCorrect: false, feedback: '❌ Jangan shock berulang tanpa siklus CPR. Protokol: Shock → CPR 2 menit → Analisis ritme → keputusan shock berikutnya.' },
        ],
        teamChat: [
          { role: 'leader', message: 'CPR dilanjutkan! Kualitas kompresi harus konsisten.', delay: 2 },
          { role: 'secondary', message: 'Epinefrin 1mg IV diberikan. Timer untuk dosis berikutnya: 3-5 menit.', delay: 3 },
          { role: 'recorder', message: 'Siklus CPR ke-2 dimulai: 14:35. Epinefrin pertama: 14:35.', delay: 4 },
        ],
        vitalUpdate: { hr: 0, spo2: 25, systolic: 45, diastolic: 25 },
      },
      {
        id: 'step-5', phase: 'Obat', title: 'Pemberian Obat Resusitasi',
        activeRole: 'secondary',
        narration: 'Setelah 2 siklus CPR + shock, ritme masih VF. Team Leader meminta pemberian obat. Obat apa yang diberikan?',
        options: [
          { id: 'a', text: 'Epinefrin 1mg IV (sudah diberikan) + Amiodaron 300mg IV bolus', isCorrect: true, feedback: '✅ Benar! Setelah shock ke-2, berikan Amiodaron 300mg IV bolus (antiaritmia). Epinefrin dilanjutkan setiap 3-5 menit.' },
          { id: 'b', text: 'Atropin 1mg IV', isCorrect: false, feedback: '❌ Atropin untuk bradikardia, bukan VF. Pada VF/VT, antiaritmia yang tepat adalah Amiodaron.' },
          { id: 'c', text: 'Lidocaine 100mg IV', isCorrect: false, feedback: '❌ Lidocaine adalah alternatif jika Amiodaron tidak tersedia. First-line untuk VF refrakter: Amiodaron 300mg.' },
        ],
        teamChat: [
          { role: 'leader', message: 'Amiodaron 300mg bolus sekarang. Epinefrin berikutnya dalam 2 menit.', delay: 2 },
          { role: 'primary', message: 'Saya ganti posisi kompresi. Kualitas kompresi menurun — perlu rotasi!', delay: 3 },
          { role: 'recorder', message: 'Amiodaron 300mg: 14:37. Catatan: rotasi kompresor.', delay: 4 },
        ],
        vitalUpdate: { hr: 0, spo2: 30, systolic: 50, diastolic: 30 },
      },
      {
        id: 'step-6', phase: 'Evaluasi', title: 'ROSC — Return of Spontaneous Circulation!',
        activeRole: 'leader',
        narration: 'Setelah siklus ke-3 dan shock ke-2, monitor menunjukkan sinus rhythm! Nadi teraba. Tim berhasil mencapai ROSC! Apa langkah selanjutnya?',
        options: [
          { id: 'a', text: 'Lakukan post-ROSC care: stabilkan airway, monitor vital ketat, target SpO2 94-98%, persiapkan transfer ke ICU, komunikasi SBAR ke dokter', isCorrect: true, feedback: '✅ Tepat! Post-ROSC care: (1) Stabilkan ABC, (2) Monitor vital ketat, (3) Hindari hiperoksia (target SpO2 94-98%), (4) Persiapan ICU, (5) SBAR ke DPJP.' },
          { id: 'b', text: 'Hentikan semua tindakan karena pasien sudah sadar', isCorrect: false, feedback: '❌ ROSC bukan berarti stabil. Post-cardiac arrest syndrome bisa menyebabkan re-arrest. Monitoring intensif dan stabilisasi tetap diperlukan.' },
          { id: 'c', text: 'Berikan semua obat yang tersedia untuk mencegah re-arrest', isCorrect: false, feedback: '❌ Pemberian obat harus sesuai indikasi dan instruksi dokter. Polypharmacy tanpa indikasi justru berbahaya.' },
        ],
        teamChat: [
          { role: 'primary', message: 'ROSC confirmed! Nadi karotis teraba. Saya monitor EtCO2.', delay: 2 },
          { role: 'secondary', message: 'Infus maintenance running. Epinefrin drip siap jika tekanan turun.', delay: 3 },
          { role: 'recorder', message: 'ROSC: 14:39. Total downtime: 7 menit. Dokumentasi lengkap.', delay: 4 },
        ],
        vitalUpdate: { hr: 88, spo2: 95, systolic: 100, diastolic: 65 },
      },
    ],
  },

  // ====== SCENARIO 2: TRAUMA TEAM ======
  {
    id: 'sync-02',
    title: 'Trauma Team Activation',
    description: 'Pasien korban kecelakaan lalu lintas datang ke IGD dengan multiple injuries. Tim trauma harus bekerja secara simultan.',
    setting: 'IGD (Instalasi Gawat Darurat) RS Pendidikan NERVA',
    difficulty: 'Menengah',
    difficultyColor: 'text-yellow-400',
    estimatedTime: 12,
    patient: {
      nama: 'Tn. Dimas', usia: 28, kondisi: 'Pengendara motor tertabrak truk. GCS E3V4M5 (12), nyeri abdomen, deformitas femur kanan, laserasi scalp.',
      vitalSigns: { hr: 120, spo2: 91, systolic: 85, diastolic: 50, rr: 28, temp: 36.0, gcs: 12 },
    },
    roles: [
      { id: 'leader', nama: 'Team Leader', deskripsi: 'Mengkoordinasi primary survey, menentukan prioritas, dan membuat keputusan triage dan rujukan.', icon: '👑', color: 'from-yellow-500 to-amber-500' },
      { id: 'airway', nama: 'Airway Nurse', deskripsi: 'Mengelola jalan napas, cervical spine stabilization, dan ventilasi pasien.', icon: '🫁', color: 'from-blue-500 to-cyan-500' },
      { id: 'circulation', nama: 'Circulation Nurse', deskripsi: 'Memasang IV, mengelola perdarahan, transfusi, dan monitoring hemodinamik.', icon: '🩸', color: 'from-red-500 to-rose-500' },
      { id: 'recorder', nama: 'Observer/Recorder', deskripsi: 'Mendokumentasikan temuan dan tindakan, mengingatkan timeline, memonitor GCS serial.', icon: '📋', color: 'from-green-500 to-emerald-500' },
    ],
    steps: [
      {
        id: 'step-1', phase: 'Primary Survey', title: 'A — Airway with C-spine',
        activeRole: 'airway',
        narration: 'Pasien datang di brankar dengan collar neck terpasang oleh tim ambulans. Pasien bisa berbicara tapi mengeluh nyeri. Apa prioritas assessment Airway?',
        options: [
          { id: 'a', text: 'Pertahankan collar neck, assessment patensi airway (suara napas, obstruksi), siapkan suction jika perlu', isCorrect: true, feedback: '✅ Benar! Airway + C-spine protection: pastikan collar neck tetap, assessment look-listen-feel, siapkan suction dan alat airway.' },
          { id: 'b', text: 'Lepas collar neck untuk memeriksa leher lebih jelas', isCorrect: false, feedback: '❌ JANGAN lepas collar neck pada trauma! C-spine immobilization harus dipertahankan sampai cleared secara radiologis.' },
          { id: 'c', text: 'Langsung intubasi karena GCS 12', isCorrect: false, feedback: '❌ GCS 12 masih bisa mempertahankan airway. Intubasi diindikasikan jika GCS ≤ 8 atau airway tidak paten.' },
        ],
        teamChat: [
          { role: 'leader', message: 'Primary Survey dimulai! A-B-C-D-E secara sistematik.', delay: 2 },
          { role: 'circulation', message: 'Dua jalur IV bore besar sudah siap.', delay: 3 },
        ],
        vitalUpdate: { hr: 120, spo2: 91, systolic: 85, diastolic: 50 },
      },
      {
        id: 'step-2', phase: 'Primary Survey', title: 'B — Breathing',
        activeRole: 'airway',
        narration: 'Airway paten. Assessment Breathing: RR 28x/mnt, gerakan dada simetris, tidak ada deviasi trakea. SpO2 91%. Tindakan selanjutnya?',
        options: [
          { id: 'a', text: 'Berikan O2 high flow NRM 15 LPM, auskultasi kedua lapang paru, nilai kualitas ventilasi', isCorrect: true, feedback: '✅ Benar! O2 high flow untuk semua trauma mayor. Auskultasi untuk menyingkirkan pneumothorax/hemothorax.' },
          { id: 'b', text: 'O2 nasal kanula 2 LPM sudah cukup', isCorrect: false, feedback: '❌ Pada trauma mayor dengan SpO2 91%, diperlukan high flow O2 (NRM 15 LPM). Nasal kanula tidak adekuat.' },
          { id: 'c', text: 'Tidak perlu O2, SpO2 masih di atas 90%', isCorrect: false, feedback: '❌ SpO2 91% pada trauma adalah tanda hipoksia yang memerlukan intervensi. Target SpO2 > 95% pada trauma.' },
        ],
        teamChat: [
          { role: 'leader', message: 'Breathing clear. Lanjut ke Circulation.', delay: 2 },
          { role: 'recorder', message: 'SpO2 naik ke 96% setelah NRM 15L. Dicatat.', delay: 4 },
        ],
        vitalUpdate: { hr: 118, spo2: 96, systolic: 85, diastolic: 50 },
      },
      {
        id: 'step-3', phase: 'Primary Survey', title: 'C — Circulation',
        activeRole: 'circulation',
        narration: 'TD 85/50 mmHg, Nadi 120x/mnt (lemah, cepat), CRT > 3 detik, akral dingin. Perdarahan aktif dari laserasi scalp. Tanda Class III Hemorrhagic Shock. Tindakan Anda?',
        options: [
          { id: 'a', text: 'Pasang 2 IV bore besar, bolus kristaloid 1-2L, tekan langsung pada laserasi scalp, siapkan transfusi, pantau respon', isCorrect: true, feedback: '✅ Tepat! Resusitasi agresif: 2 IV bore besar + bolus kristaloid + kontrol perdarahan eksternal + crossmatch + monitor respon.' },
          { id: 'b', text: 'Satu IV line dan infus maintenance saja sudah cukup', isCorrect: false, feedback: '❌ Syok hipovolemik Class III memerlukan resusitasi agresif: 2 jalur IV bore besar dan bolus cairan cepat. Single IV maintenance tidak adekuat.' },
          { id: 'c', text: 'Berikan vasopresor (norepinefrin) segera', isCorrect: false, feedback: '❌ Pada syok hipovolemik, resusitasi CAIRAN adalah prioritas utama. Vasopresor dipertimbangkan SETELAH resusitasi cairan adekuat gagal memperbaiki tekanan.' },
        ],
        teamChat: [
          { role: 'leader', message: 'Syok Class III! Agresif resusitasi. Siapkan transfusi dan crossmatch.', delay: 2 },
          { role: 'airway', message: 'Laserasi scalp sudah saya tekan dengan pressure dressing. Perdarahan berkurang.', delay: 3 },
          { role: 'recorder', message: 'Resusitasi dimulai: 14:42. Catat input-output ketat.', delay: 4 },
        ],
        vitalUpdate: { hr: 112, spo2: 96, systolic: 95, diastolic: 60 },
      },
      {
        id: 'step-4', phase: 'Primary Survey', title: 'D — Disability',
        activeRole: 'leader',
        narration: 'GCS E3V4M5 (12). Pupil isokor 3mm bilateral. Motorik ekstremitas atas simetris, motorik kanan bawah tidak bisa dinilai (fraktur femur). Assessment neurologi selanjutnya:',
        options: [
          { id: 'a', text: 'Monitor GCS serial setiap 15 menit, periksa refleks, dan waspadai tanda peningkatan TIK', isCorrect: true, feedback: '✅ Benar! GCS serial penting untuk mendeteksi perburukan neurologis. Alert: jika GCS turun ≥ 2 poin → pertimbangkan CT scan kepala CITO.' },
          { id: 'b', text: 'GCS 12 stabil, tidak perlu monitoring ulang', isCorrect: false, feedback: '❌ Pada trauma kepala, GCS bisa berubah cepat. Monitoring serial setiap 15 menit WAJIB dilakukan untuk mendeteksi perburukan.' },
          { id: 'c', text: 'Langsung kirim CT scan sekarang', isCorrect: false, feedback: '❌ CT scan penting tapi primary survey harus diselesaikan dulu. Pastikan pasien hemodinamik stabil sebelum transfer ke radiologi.' },
        ],
        teamChat: [
          { role: 'recorder', message: 'GCS baseline 12. Saya akan monitor serial setiap 15 menit.', delay: 2 },
          { role: 'circulation', message: 'Respon terhadap cairan: TD naik ke 95/60. Berlanjut.', delay: 3 },
        ],
        vitalUpdate: { hr: 108, spo2: 97, systolic: 100, diastolic: 65 },
      },
      {
        id: 'step-5', phase: 'Stabilisasi', title: 'Koordinasi Tim & SBAR',
        activeRole: 'leader',
        narration: 'Primary survey selesai. Pasien perlu konsultasi bedah (abdomen + orthopedi) dan CT scan. Lakukan komunikasi SBAR ke konsultan bedah.',
        options: [
          { id: 'a', text: 'SBAR lengkap: Situation (trauma multipel, KLL), Background (pria 28th sehat sebelumnya), Assessment (syok Class III, suspek perdarahan intra-abdomen, fraktur femur, trauma kepala GCS 12), Recommendation (minta evaluasi bedah CITO, CT whole body)', isCorrect: true, feedback: '✅ Excellent SBAR! Komunikasi yang terstruktur, lengkap, dan actionable. Ini membantu konsultan mempersiapkan diri sebelum melihat pasien.' },
          { id: 'b', text: '"Dok, ada pasien trauma, tolong datang ya"', isCorrect: false, feedback: '❌ Komunikasi ini tidak terstruktur dan tidak memberikan informasi klinis yang cukup untuk konsultan mempersiapkan diri.' },
          { id: 'c', text: 'Kirim pesan WhatsApp ke konsultan', isCorrect: false, feedback: '❌ Komunikasi darurat harus via telepon langsung/intercom, bukan pesan teks. Respon time kritis.' },
        ],
        teamChat: [
          { role: 'airway', message: 'Pasien stabil untuk transfer. C-spine tetap immobilized.', delay: 2 },
          { role: 'circulation', message: 'Total cairan masuk: 1500ml kristaloid. TD stabil 100/65.', delay: 3 },
          { role: 'recorder', message: 'Dokumentasi lengkap. Saya siapkan formulir rujukan.', delay: 4 },
        ],
        vitalUpdate: { hr: 100, spo2: 97, systolic: 105, diastolic: 68 },
      },
    ],
  },

  // ====== SCENARIO 3: SEPSIS BUNDLE ======
  {
    id: 'sync-03',
    title: 'Sepsis Bundle Implementation',
    description: 'Pasien di ruang ICU menunjukkan tanda-tanda sepsis. Tim harus melaksanakan Surviving Sepsis Bundle dengan cepat dan terkoordinasi.',
    setting: 'ICU (Intensive Care Unit) RS Pendidikan NERVA',
    difficulty: 'Menengah',
    difficultyColor: 'text-yellow-400',
    estimatedTime: 12,
    patient: {
      nama: 'Ny. Lestari', usia: 55, kondisi: 'Post-op histerektomi hari ke-3. Demam tinggi, takikardi, hipotensi. Suspek sepsis dari infeksi luka operasi.',
      vitalSigns: { hr: 125, spo2: 93, systolic: 80, diastolic: 45, rr: 26, temp: 39.8, gcs: 14 },
    },
    roles: [
      { id: 'leader', nama: 'Team Leader', deskripsi: 'Mengkoordinasi pelaksanaan Sepsis Bundle, membuat keputusan terapi, dan berkomunikasi dengan dokter.', icon: '👑', color: 'from-yellow-500 to-amber-500' },
      { id: 'primary', nama: 'Primary Nurse', deskripsi: 'Melakukan asesmen, mengambil sampel laboratorium, dan monitoring ketat tanda vital.', icon: '🩺', color: 'from-blue-500 to-cyan-500' },
      { id: 'secondary', nama: 'Secondary Nurse', deskripsi: 'Menyiapkan dan memberikan antibiotik, vasopressor, dan resusitasi cairan.', icon: '💊', color: 'from-purple-500 to-violet-500' },
      { id: 'documentation', nama: 'Documentation Nurse', deskripsi: 'Mendokumentasikan waktu dan parameter Sepsis Bundle, memastikan compliance.', icon: '📋', color: 'from-green-500 to-emerald-500' },
    ],
    steps: [
      {
        id: 'step-1', phase: 'Identifikasi', title: 'Screening Sepsis — qSOFA',
        activeRole: 'primary',
        narration: 'Ny. Lestari menunjukkan: TD sistolik <100, RR >22, perubahan status mental (bingung). Ini memenuhi kriteria qSOFA. Tindakan pertama?',
        options: [
          { id: 'a', text: 'Lakukan sepsis screening lengkap: ambil laktat, kultur darah (2 set), hitung SOFA score, dan laporkan ke Team Leader', isCorrect: true, feedback: '✅ Benar! Hour-1 Sepsis Bundle dimulai dengan pengambilan sampel (laktat + kultur darah 2 set) SEBELUM pemberian antibiotik.' },
          { id: 'b', text: 'Langsung berikan antibiotik tanpa kultur', isCorrect: false, feedback: '❌ Kultur darah HARUS diambil SEBELUM antibiotik diberikan untuk identifikasi kuman. Tapi jangan tunda antibiotik > 1 jam.' },
          { id: 'c', text: 'Observasi dulu selama 2 jam untuk melihat tren', isCorrect: false, feedback: '❌ Sepsis adalah kegawatdaruratan! Setiap jam keterlambatan antibiotik meningkatkan mortalitas 7.6%. Tindakan harus segera.' },
        ],
        teamChat: [
          { role: 'leader', message: 'qSOFA positif! Aktifkan Sepsis Bundle. Clock starts now!', delay: 2 },
          { role: 'documentation', message: 'Timer dimulai: 15:00. Target: antibiotik dalam 1 jam.', delay: 3 },
        ],
        vitalUpdate: { hr: 128, spo2: 92, systolic: 78, diastolic: 42 },
      },
      {
        id: 'step-2', phase: 'Resusitasi', title: 'Resusitasi Cairan 30ml/kgBB',
        activeRole: 'secondary',
        narration: 'Laktat: 4.2 mmol/L (elevated), TD 78/42 = MAP < 65 mmHg. Harus segera resusitasi cairan. Berapa target pemberian cairan?',
        options: [
          { id: 'a', text: 'Kristaloid 30ml/kgBB (BB 60kg → 1800ml) dalam 3 jam pertama, evaluasi respon setiap 500ml', isCorrect: true, feedback: '✅ Benar! Surviving Sepsis Guidelines: kristaloid 30ml/kgBB dalam 3 jam. Monitor: MAP, urine output, laktat serial, CVP jika tersedia.' },
          { id: 'b', text: '500ml kristaloid saja sudah cukup', isCorrect: false, feedback: '❌ 500ml tidak adekuat untuk sepsis-induced hypotension. Guidelines: 30ml/kgBB (umumnya 1.5-2L untuk dewasa).' },
          { id: 'c', text: 'Berikan koloid 1000ml', isCorrect: false, feedback: '❌ Kristaloid (NaCl 0.9% atau Ringer Laktat) adalah first-line untuk resusitasi sepsis. Koloid belum terbukti superior dan lebih mahal.' },
        ],
        teamChat: [
          { role: 'leader', message: 'Target MAP ≥ 65 mmHg. Jika tidak tercapai dengan cairan, siapkan vasopressor.', delay: 2 },
          { role: 'primary', message: 'Kultur darah 2 set sudah diambil. Menunggu antibiotik.', delay: 3 },
          { role: 'documentation', message: 'Kultur taken: 15:05. Cairan dimulai: 15:05. Antibiotik target: 15:60.', delay: 4 },
        ],
        vitalUpdate: { hr: 122, spo2: 93, systolic: 85, diastolic: 50 },
      },
      {
        id: 'step-3', phase: 'Antibiotik', title: 'Pemberian Antibiotik Empiris',
        activeRole: 'secondary',
        narration: 'Kultur sudah diambil. Sekarang waktunya antibiotik empiris. Untuk suspek sepsis dari infeksi luka operasi abdomen, antibiotik yang tepat:',
        options: [
          { id: 'a', text: 'Antibiotik broad spectrum empiris sesuai guideline lokal RS (mis: Meropenem + Metronidazol), diberikan dalam 1 jam sejak identifikasi sepsis', isCorrect: true, feedback: '✅ Benar! Antibiotik broad-spectrum dalam 1 jam (Hour-1 Bundle). Untuk infeksi intra-abdominal: coverage gram positif, gram negatif, dan anaerob.' },
          { id: 'b', text: 'Tunggu hasil kultur dulu baru berikan antibiotik yang spesifik', isCorrect: false, feedback: '❌ Kultur memerlukan 24-72 jam. Menunggu hasil kultur = keterlambatan fatal. Mulai empiris → de-eskalasi setelah hasil kultur.' },
          { id: 'c', text: 'Amoxicillin oral saja sudah cukup', isCorrect: false, feedback: '❌ Sepsis memerlukan antibiotik IV broad-spectrum, bukan oral narrow-spectrum. Amoxicillin oral tidak adekuat untuk sepsis.' },
        ],
        teamChat: [
          { role: 'leader', message: 'Antibiotik dalam waktu! Compliance Hour-1 Bundle tercapai.', delay: 2 },
          { role: 'primary', message: 'Vital signs: TD naik ke 85/50 setelah 1L cairan. Lanjutkan.', delay: 3 },
          { role: 'documentation', message: 'Antibiotik diberikan: 15:45. Dalam target 1 jam! ✓', delay: 4 },
        ],
        vitalUpdate: { hr: 115, spo2: 94, systolic: 90, diastolic: 55 },
      },
      {
        id: 'step-4', phase: 'Evaluasi', title: 'Evaluasi Respon & Vasopressor',
        activeRole: 'leader',
        narration: 'Setelah 1.5L kristaloid, MAP masih 57 mmHg (target ≥ 65). Laktat serial: 4.0 → 3.8 (perbaikan minimal). Keputusan selanjutnya?',
        options: [
          { id: 'a', text: 'Inisiasi vasopressor (Norepinefrin via central line), lanjutkan resusitasi cairan, dan reassess setiap 1 jam', isCorrect: true, feedback: '✅ Benar! Jika MAP <65 setelah resusitasi cairan adekuat → vasopressor (NE first-line). Target MAP ≥ 65 mmHg. Monitor laktat serial.' },
          { id: 'b', text: 'Berikan lebih banyak cairan saja tanpa vasopressor', isCorrect: false, feedback: '❌ Fluid overload tanpa vasopressor bisa menyebabkan edema paru. Jika respon cairan tidak adekuat, vasopressor harus dimulai.' },
          { id: 'c', text: 'Kondisi sudah membaik, lanjutkan observasi saja', isCorrect: false, feedback: '❌ MAP 57 masih di bawah target (≥ 65). Organ vital tidak mendapat perfusi adekuat. Eskalasi terapi diperlukan.' },
        ],
        teamChat: [
          { role: 'secondary', message: 'Norepinefrin sudah disiapkan via syringe pump. Central line confirmed.', delay: 2 },
          { role: 'primary', message: 'Urine output: 20ml/jam — masih oliguria. Monitoring ketat.', delay: 3 },
          { role: 'documentation', message: 'Vasopressor dimulai: 16:30. Bundle compliance: COMPLETE. 🎯', delay: 4 },
        ],
        vitalUpdate: { hr: 105, spo2: 95, systolic: 100, diastolic: 62 },
      },
    ],
  },
];

export default scenarios;
