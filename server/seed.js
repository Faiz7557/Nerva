const bcrypt = require('bcryptjs');
const { getDb, initDb } = require('./db');

const initialUsers = [
  {
    id: 'u001',
    nama: 'Mahasiswa Demo',
    email: 'mahasiswa@nerva.id',
    password: 'nerva123',
    role: 'mahasiswa'
  },
  {
    id: 'u002',
    nama: 'Dosen Demo',
    email: 'dosen@nerva.id',
    password: 'nerva123',
    role: 'dosen'
  }
];

const initialMaterials = [
  {
    id: "m001",
    judul: "Penanganan Sesak Napas Akut",
    kategori: "Kedaruratan",
    icon: "🫁",
    validasi: "dr. Siti Rahayu, M.Kep",
    sumber: JSON.stringify(["SDKI 2017", "WHO Guideline 2023"]),
    evidenceLevel: "Level Ia",
    evidenceDesc: "Systematic Review of Randomized Controlled Trials (AHA Guidelines 2023)",
    ringkasan: "Sesak napas akut memerlukan penanganan cepat dan sistematis.",
    algoritma: JSON.stringify([
      { kondisi: "SpO2 < 90%", tindakan: "Berikan O2, atur posisi semi-fowler" },
      { kondisi: "SpO2 90-94%", tindakan: "Monitor ketat, siapkan O2" },
      { kondisi: "SpO2 ≥ 95%", tindakan: "Observasi, dokumentasi" }
    ]),
    poinPenting: JSON.stringify([
      "Airway selalu menjadi prioritas utama",
      "Dokumentasi setiap 15 menit",
      "Libatkan dokter jika kondisi memburuk",
      "Posisi semi-fowler membantu ekspansi paru"
    ])
  },
  {
    id: "m002",
    judul: "Henti Jantung - Algoritma BLS",
    kategori: "Kedaruratan",
    icon: "❤️",
    validasi: "dr. Ahmad Fauzi, Sp.EM",
    sumber: JSON.stringify(["AHA Guidelines 2020", "ACLS Protocol"]),
    evidenceLevel: "Level Ia",
    evidenceDesc: "High-Quality Systematic Review of Cohort & Practice Guidelines (AHA 2020)",
    ringkasan: "Basic Life Support untuk henti jantung dewasa.",
    algoritma: JSON.stringify([
      { kondisi: "Tidak ada respons + tidak bernapas", tindakan: "Aktifkan emergency response, mulai CPR" },
      { kondisi: "CPR dimulai", tindakan: "30 kompresi : 2 ventilasi, kedalaman 5-6cm" },
      { kondisi: "AED tersedia", tindakan: "Pasang AED, ikuti instruksi mesin" }
    ]),
    poinPenting: JSON.stringify([
      "Push hard, push fast — minimal 100x/menit",
      "Minimisasi interupsi kompresi",
      "Rotasi petugas CPR setiap 2 menit",
      "Dokumentasi waktu mulai CPR"
    ])
  },
  {
    id: "m003",
    judul: "Syok Hipovolemik",
    kategori: "Kedaruratan",
    icon: "🩸",
    validasi: "dr. Maya Sari, M.Kep",
    sumber: JSON.stringify(["ATLS Protocol", "SDKI 2017"]),
    evidenceLevel: "Level Ib",
    evidenceDesc: "Randomized Controlled Trial (ATLS Guidelines 10th Edition)",
    ringkasan: "Penanganan syok akibat kehilangan volume cairan.",
    algoritma: JSON.stringify([
      { kondisi: "TD < 90 mmHg + takikardia", tindakan: "Pasang IV line 2 jalur, bolus NaCl 0.9%" },
      { kondisi: "Perdarahan aktif", tindakan: "Hentikan perdarahan, elevasikan area" },
      { kondisi: "Respon buruk setelah 1L cairan", tindakan: "Segera hubungi dokter" }
    ]),
    poinPenting: JSON.stringify([
      "Monitor urine output minimal 0.5 ml/kgBB/jam",
      "Posisi Trendelenburg untuk syok",
      "Catat semua input dan output cairan",
      "Siapkan transfusi jika Hb < 7"
    ])
  }
];

const initialModules = [
  {
    id: 'dc-01',
    title: 'Validasi Informasi Medis',
    icon: '🔍',
    color: 'from-blue-500 to-cyan-500',
    description: 'Pelajari cara memverifikasi sumber informasi kesehatan, mengidentifikasi hoax medis, dan menerapkan evidence-based practice.',
    estimatedTime: 15,
    sections: JSON.stringify([
      {
        id: 's1', title: 'Mengapa Validasi Informasi Penting?',
        content: 'Di era digital, informasi kesehatan tersebar luas... (sebagaimana didefinisikan di mockDigitalLiteracy)',
        keyPoints: ['Infodemic adalah ancaman nyata bagi patient safety'],
        tips: ['Selalu cross-check informasi dari minimal 2 sumber terpercaya']
      }
    ]),
    quiz: JSON.stringify([
      {
        id: 'q1', scenario: 'Anda menerima pesan WhatsApp...',
        question: 'Sebagai perawat, apa yang sebaiknya Anda lakukan?',
        options: [
          { id: 'a', text: 'Forward ke grup keluarga' },
          { id: 'b', text: 'Abaikan saja' },
          { id: 'c', text: 'Verifikasi klaim di database PubMed' },
          { id: 'd', text: 'Coba sendiri dulu' }
        ],
        correctAnswer: 'c', explanation: 'Sebagai ners kita bertanggung jawab...', category: 'validation'
      }
    ])
  }
];

async function seed() {
  await initDb();
  const db = await getDb();

  console.log('[NERVA SEED] Seeding users...');
  for (const user of initialUsers) {
    const hashedPassword = bcrypt.hashSync(user.password, 8);
    await db.run(
      `INSERT OR REPLACE INTO users (id, nama, email, password, role) VALUES (?, ?, ?, ?, ?)`,
      [user.id, user.nama, user.email, hashedPassword, user.role]
    );
  }

  console.log('[NERVA SEED] Seeding materials...');
  for (const m of initialMaterials) {
    await db.run(
      `INSERT OR REPLACE INTO materials (id, judul, kategori, icon, validasi, sumber, evidenceLevel, evidenceDesc, ringkasan, algoritma, poinPenting) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [m.id, m.judul, m.kategori, m.icon, m.validasi, m.sumber, m.evidenceLevel, m.evidenceDesc, m.ringkasan, m.algoritma, m.poinPenting]
    );
  }

  console.log('[NERVA SEED] Seeding N-DC modules...');
  for (const mod of initialModules) {
    await db.run(
      `INSERT OR REPLACE INTO ndc_modules (id, title, icon, color, description, estimatedTime, sections, quiz) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [mod.id, mod.title, mod.icon, mod.color, mod.description, mod.estimatedTime, mod.sections, mod.quiz]
    );
  }

  console.log('[NERVA SEED] Database seeding completed successfully.');
  await db.close();
}

seed().catch(console.error);
