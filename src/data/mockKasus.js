export const kasusList = [
  {
    id: "k001",
    judul: "Pasien Sesak Napas Akut",
    kategori: "Emergensi",
    tingkat: "Menengah",
    bintang: 3,
    selesai: false,
    pasien: {
      nama: "Ny. Sari", usia: 45,
      keluhan: "Sesak napas tiba-tiba sejak 30 menit yang lalu",
      riwayat: "Asma bronkial sejak 10 tahun",
      vital: { TD: "90/60 mmHg", RR: "28x/menit", SpO2: "88%", nadi: "110x/menit", suhu: "37.2°C" }
    },
    langkah: [
      {
        id: "l1",
        pertanyaan: "Ny. Sari datang ke IGD dengan sesak napas berat. Vital sign menunjukkan SpO2 88%, RR 28x/mnt. Apa tindakan PERTAMA yang harus dilakukan?",
        pilihan: [
          { id: "a", teks: "Langsung berikan nebulisasi bronkodilator", benar: false, feedback: "Nebulisasi memang dibutuhkan, namun bukan tindakan pertama. Posisi pasien harus dioptimalkan terlebih dahulu untuk memaksimalkan ekspansi paru." },
          { id: "b", teks: "Atur posisi semi-fowler (30-45 derajat)", benar: true, feedback: "Tepat! Posisi semi-fowler membantu ekspansi paru optimal dengan menggunakan gravitasi. Ini adalah prioritas pertama sebelum tindakan lainnya." },
          { id: "c", teks: "Pasang IV line untuk akses obat", benar: false, feedback: "IV line penting, namun bukan prioritas pertama. Airway dan breathing harus ditangani terlebih dahulu." },
          { id: "d", teks: "Segera hubungi dokter", benar: false, feedback: "Menghubungi dokter perlu dilakukan, namun perawat harus melakukan tindakan stabilisasi awal terlebih dahulu." }
        ],
        kondisiSetelah: { SpO2: "91%", RR: "25x/menit", pesan: "Setelah diposisikan semi-fowler, SpO2 naik ke 91% dan frekuensi napas mulai menurun." }
      },
      {
        id: "l2",
        pertanyaan: "SpO2 masih 91%, masih di bawah normal. Langkah selanjutnya?",
        pilihan: [
          { id: "a", teks: "Berikan oksigen via nasal kanula 2-4 L/menit", benar: true, feedback: "Benar! Nasal kanula adalah pilihan pertama untuk suplementasi oksigen. Target SpO2 minimal 94% untuk pasien asma." },
          { id: "b", teks: "Langsung pasang ventilator", benar: false, feedback: "Ventilator adalah pilihan terakhir. Mulai dari suplementasi oksigen sederhana terlebih dahulu." },
          { id: "c", teks: "Tunggu dan observasi saja", benar: false, feedback: "SpO2 91% dengan distress napas adalah kondisi yang memerlukan intervensi aktif, bukan observasi pasif." },
          { id: "d", teks: "Berikan injeksi adrenalin", benar: false, feedback: "Adrenalin diindikasikan untuk anafilaksis, bukan untuk serangan asma tanpa tanda anafilaksis." }
        ],
        kondisiSetelah: { SpO2: "94%", RR: "22x/menit", pesan: "Dengan pemberian O2 nasal kanula 3L/menit, SpO2 meningkat ke 94% dan pasien mulai lebih tenang." }
      },
      {
        id: "l3",
        pertanyaan: "Kondisi pasien membaik. Dokter meminta nebulisasi bronkodilator. Apa yang perlu diperhatikan saat nebulisasi?",
        pilihan: [
          { id: "a", teks: "Minta pasien berbaring datar agar nyaman", benar: false, feedback: "Berbaring datar justru memperburuk ekspansi paru. Pertahankan posisi semi-fowler saat nebulisasi." },
          { id: "b", teks: "Pertahankan posisi semi-fowler, instruksikan napas dalam lewat mulut", benar: true, feedback: "Tepat! Posisi semi-fowler dipertahankan dan pasien diinstruksikan bernapas dalam melalui mulut untuk memaksimalkan deposisi obat ke saluran napas bawah." },
          { id: "c", teks: "Hentikan O2 saat nebulisasi", benar: false, feedback: "O2 tidak perlu dihentikan. Jika menggunakan nebulisasi biasa, O2 bisa diteruskan via nasal kanula." },
          { id: "d", teks: "Nebulisasi hanya 2 menit agar efisien", benar: false, feedback: "Durasi nebulisasi standar adalah 10-15 menit atau sampai obat habis untuk memastikan dosis terapeutik tercapai." }
        ],
        kondisiSetelah: { SpO2: "97%", RR: "18x/menit", pesan: "Setelah nebulisasi selesai, SpO2 97%, RR 18x/menit. Pasien tampak lebih nyaman dan dapat berbicara dengan baik." }
      }
    ]
  },
  {
    id: "k002",
    judul: "Henti Jantung Dewasa",
    kategori: "Emergensi",
    tingkat: "Sulit",
    bintang: 5,
    selesai: false,
    pasien: {
      nama: "Tn. Budi", usia: 58,
      keluhan: "Ditemukan tidak sadar di kamar",
      riwayat: "Hipertensi, DM tipe 2",
      vital: { TD: "Tidak terukur", RR: "Tidak ada", SpO2: "Tidak terdeteksi", nadi: "Tidak teraba", suhu: "36.5°C" }
    },
    langkah: [
      {
        id: "l1",
        pertanyaan: "Tn. Budi ditemukan tidak sadar, tidak ada napas, nadi karotis tidak teraba. Apa tindakan pertama?",
        pilihan: [
          { id: "a", teks: "Mulai kompresi dada segera", benar: true, feedback: "Benar! Pada henti jantung terkonfirmasi, mulai kompresi dada segera tanpa menunggu. Setiap detik sangat berharga — survival rate turun 10% per menit tanpa CPR." },
          { id: "b", teks: "Pasang oksigen terlebih dahulu", benar: false, feedback: "Kompresi dada adalah prioritas pertama. Oksigenasi akan dilakukan melalui ventilasi dalam siklus CPR 30:2." },
          { id: "c", teks: "Tunggu dokter datang", benar: false, feedback: "Menunggu adalah kesalahan fatal. Kerusakan otak irreversibel terjadi dalam 4-6 menit tanpa perfusi. Mulai CPR segera." },
          { id: "d", teks: "Pasang monitor EKG dulu", benar: false, feedback: "Monitor EKG penting untuk menentukan ritme, namun tidak boleh menunda dimulainya CPR." }
        ],
        kondisiSetelah: { SpO2: "-", RR: "-", pesan: "CPR dimulai. Tim lain mengaktifkan code blue dan mengambil troli emergensi + AED." }
      }
    ]
  },
  {
    id: "k003",
    judul: "Syok Hipovolemik Post Trauma",
    kategori: "Emergensi",
    tingkat: "Sulit",
    bintang: 4,
    selesai: false,
    pasien: {
      nama: "Tn. Reza", usia: 25,
      keluhan: "Kecelakaan motor, perdarahan aktif dari tungkai",
      riwayat: "Tidak ada riwayat penyakit",
      vital: { TD: "80/50 mmHg", RR: "24x/menit", SpO2: "94%", nadi: "125x/menit", suhu: "36.8°C" }
    },
    langkah: [
      {
        id: "l1",
        pertanyaan: "Tn. Reza datang dengan syok. Perdarahan aktif dari luka di tungkai. Prioritas tindakan?",
        pilihan: [
          { id: "a", teks: "Hentikan perdarahan dengan penekanan langsung", benar: true, feedback: "Benar! Hentikan perdarahan adalah prioritas dalam trauma. Control hemorrhage dulu, baru resusitasi cairan." },
          { id: "b", teks: "Pasang IV line 2 jalur untuk resusitasi cairan", benar: false, feedback: "IV line memang diperlukan, namun sumber perdarahan harus dikontrol terlebih dahulu." },
          { id: "c", teks: "Rontgen tungkai untuk cek fraktur", benar: false, feedback: "Pemeriksaan penunjang dilakukan setelah stabilisasi awal. Prioritas adalah ABC." },
          { id: "d", teks: "Berikan analgesik untuk nyeri", benar: false, feedback: "Manajemen nyeri penting namun bukan prioritas utama pada pasien syok dengan perdarahan aktif." }
        ],
        kondisiSetelah: { SpO2: "95%", RR: "22x/menit", pesan: "Perdarahan berhasil dikontrol dengan penekanan langsung menggunakan kasa steril. Lanjutkan resusitasi." }
      }
    ]
  },
  {
    id: "k004",
    judul: "Kejang Demam pada Anak",
    kategori: "Anak",
    tingkat: "Menengah",
    bintang: 3,
    selesai: false,
    pasien: {
      nama: "An. Dinda", usia: 4,
      keluhan: "Kejang seluruh tubuh sejak 3 menit, demam tinggi",
      riwayat: "Kejang demam sederhana 1x (usia 2 tahun)",
      vital: { TD: "90/60 mmHg", RR: "30x/menit", SpO2: "93%", nadi: "140x/menit", suhu: "39.8°C" }
    },
    langkah: [
      {
        id: "l1",
        pertanyaan: "An. Dinda datang dengan kejang aktif, suhu 39.8°C. Apa tindakan PERTAMA perawat?",
        pilihan: [
          { id: "a", teks: "Berikan antipiretik per oral segera", benar: false, feedback: "JANGAN berikan obat oral saat pasien masih kejang — risiko aspirasi sangat tinggi." },
          { id: "b", teks: "Miringkan badan, longgarkan pakaian, jaga jalan napas", benar: true, feedback: "Benar! Posisi miring (recovery position) mencegah aspirasi. Longgarkan pakaian dan jauhkan benda berbahaya. Jangan memasukkan apapun ke mulut." },
          { id: "c", teks: "Tahan gerakan anak agar tidak jatuh dari bed", benar: false, feedback: "Jangan menahan gerakan saat kejang — berisiko cedera. Cukup lindungi kepala dan jauhkan benda berbahaya." },
          { id: "d", teks: "Berikan kompres air es untuk menurunkan suhu", benar: false, feedback: "Kompres air ES justru menyebabkan vasokonstriksi dan menggigil. Gunakan kompres hangat setelah kejang berhenti." }
        ],
        kondisiSetelah: { SpO2: "94%", RR: "28x/menit", pesan: "Anak diposisikan miring, jalan napas terjaga. Kejang masih berlangsung." }
      },
      {
        id: "l2",
        pertanyaan: "Kejang berlangsung sudah 5 menit. Langkah selanjutnya?",
        pilihan: [
          { id: "a", teks: "Tunggu hingga kejang berhenti sendiri", benar: false, feedback: "Kejang > 5 menit berisiko menjadi status epileptikus. Perlu intervensi farmakologis." },
          { id: "b", teks: "Berikan diazepam rektal 0.5mg/kgBB", benar: true, feedback: "Benar! Diazepam rektal adalah lini pertama untuk kejang > 5 menit pada anak. Dosis 0.5mg/kgBB (maks 10mg)." },
          { id: "c", teks: "Pasang IV line dan berikan bolus NaCl", benar: false, feedback: "IV line penting tapi sulit saat anak kejang. Prioritaskan pemberian antikonvulsan rektal." },
          { id: "d", teks: "Langsung lakukan intubasi", benar: false, feedback: "Intubasi hanya dilakukan jika airway terancam dan kejang tidak teratasi setelah terapi farmakologis." }
        ],
        kondisiSetelah: { SpO2: "96%", RR: "24x/menit", pesan: "Setelah pemberian diazepam rektal, kejang berhenti dalam 2 menit. Anak mulai tenang." }
      },
      {
        id: "l3",
        pertanyaan: "Kejang telah berhenti. Suhu masih 39.8°C. Tindakan selanjutnya?",
        pilihan: [
          { id: "a", teks: "Tidak perlu tindakan, cukup observasi", benar: false, feedback: "Suhu 39.8°C masih sangat tinggi dan berisiko memicu kejang berulang. Perlu antipiretik." },
          { id: "b", teks: "Kompres air es dan kipas-kipas", benar: false, feedback: "Air es menyebabkan menggigil dan vasokonstriksi. Gunakan kompres hangat tepid sponge." },
          { id: "c", teks: "Berikan parasetamol + kompres hangat + monitor", benar: true, feedback: "Benar! Parasetamol (10-15mg/kgBB) + tepid sponge bath. Monitor suhu setiap 30 menit dan status neurologis." },
          { id: "d", teks: "Berikan antibiotik IV segera", benar: false, feedback: "Antibiotik hanya diberikan jika ada indikasi infeksi bakteri (meningitis). Perlu pemeriksaan lebih lanjut." }
        ],
        kondisiSetelah: { SpO2: "98%", RR: "20x/menit", pesan: "Suhu turun ke 38.2°C setelah parasetamol dan kompres hangat. Anak sadar penuh." }
      }
    ]
  },
  {
    id: "k005",
    judul: "Hipoglikemia pada Pasien Diabetes",
    kategori: "Medikal",
    tingkat: "Menengah",
    bintang: 3,
    selesai: false,
    pasien: {
      nama: "Tn. Hadi", usia: 62,
      keluhan: "Berkeringat, gemetar, bingung",
      riwayat: "DM tipe 2 sejak 15 tahun, insulin glargine 20 unit malam",
      vital: { TD: "100/70 mmHg", RR: "20x/menit", SpO2: "97%", nadi: "100x/menit", suhu: "36.5°C" }
    },
    langkah: [
      {
        id: "l1",
        pertanyaan: "Tn. Hadi ditemukan berkeringat dingin, gemetar, dan bingung di pagi hari. GDS: 45 mg/dL. Apa tindakan pertama?",
        pilihan: [
          { id: "a", teks: "Berikan insulin tambahan — dia pasien DM", benar: false, feedback: "BAHAYA! Insulin pada hipoglikemia akan memperburuk kondisi secara fatal. GDS 45 sudah sangat rendah." },
          { id: "b", teks: "Berikan 15-20g glukosa cepat (3-4 sendok gula dalam air)", benar: true, feedback: "Benar! Rule of 15: berikan 15-20g karbohidrat cepat. Pasien masih sadar sehingga bisa diberikan per oral." },
          { id: "c", teks: "Pasang infus NaCl 0.9% dan monitor", benar: false, feedback: "NaCl tidak mengandung glukosa. Pasien butuh glukosa segera untuk mencegah kerusakan otak." },
          { id: "d", teks: "Posisikan Trendelenburg dan pasang O2", benar: false, feedback: "Ini bukan syok. Masalahnya adalah kadar gula darah rendah yang membutuhkan koreksi glukosa." }
        ],
        kondisiSetelah: { SpO2: "97%", RR: "18x/menit", pesan: "Pasien menerima 20g glukosa oral. Tunggu 15 menit dan cek ulang GDS." }
      },
      {
        id: "l2",
        pertanyaan: "15 menit kemudian, GDS naik ke 72 mg/dL. Pasien lebih sadar tapi masih lemas. Langkah selanjutnya?",
        pilihan: [
          { id: "a", teks: "Cukup, sudah normal. Boleh pulang.", benar: false, feedback: "GDS 72 masih borderline rendah. Perlu diberikan karbohidrat kompleks dan monitoring." },
          { id: "b", teks: "Berikan makan ringan karbohidrat kompleks + monitor", benar: true, feedback: "Benar! Berikan snack dengan karbohidrat kompleks (roti, biskuit) untuk mempertahankan kadar glukosa. Monitor GDS ulang 1 jam kemudian." },
          { id: "c", teks: "Berikan insulin dosis rendah", benar: false, feedback: "Insulin masih kontraindikasi. Kadar glukosa baru saja dikoreksi dan perlu distabilkan." },
          { id: "d", teks: "Pasang infus D5% drip cepat", benar: false, feedback: "D5% IV diperlukan jika pasien tidak bisa oral. Karena sudah bisa makan, oral lebih aman dan efektif." }
        ],
        kondisiSetelah: { SpO2: "98%", RR: "16x/menit", pesan: "GDS naik ke 110 mg/dL setelah makan. Pasien merasa lebih baik." }
      },
      {
        id: "l3",
        pertanyaan: "Kondisi stabil, GDS 110 mg/dL. Apa tindakan penting sebelum pasien tidur malam ini?",
        pilihan: [
          { id: "a", teks: "Berikan insulin malam sesuai dosis biasa", benar: false, feedback: "Dosis insulin biasa berisiko menyebabkan hipoglikemia berulang. Perlu konsultasi dokter untuk penyesuaian." },
          { id: "b", teks: "Hentikan semua insulin permanen", benar: false, feedback: "Menghentikan insulin tanpa pengganti pada pasien DM tipe 2 lama berisiko hiperglikemia dan ketoasidosis." },
          { id: "c", teks: "Konsultasi dokter untuk penyesuaian dosis + snack sebelum tidur", benar: true, feedback: "Benar! Dosis insulin perlu di-review oleh dokter. Berikan snack karbohidrat sebelum tidur untuk mencegah hipoglikemia nokturnal." },
          { id: "d", teks: "Cukup minta pasien cek GDS sendiri besok", benar: false, feedback: "Pasien butuh edukasi dan tindak lanjut medis. Hipoglikemia berulang bisa fatal terutama saat tidur." }
        ],
        kondisiSetelah: { SpO2: "98%", RR: "16x/menit", pesan: "Dokter menyesuaikan dosis insulin. Pasien diedukasi tentang tanda hipoglikemia dan cara penanganan awal." }
      }
    ]
  },
  {
    id: "k006",
    judul: "Luka Bakar Derajat II",
    kategori: "Bedah",
    tingkat: "Menengah",
    bintang: 3,
    selesai: false,
    pasien: {
      nama: "Ny. Linda", usia: 30,
      keluhan: "Tersiram air panas, luka bakar di lengan kanan dan dada",
      riwayat: "Tidak ada riwayat penyakit",
      vital: { TD: "110/70 mmHg", RR: "22x/menit", SpO2: "97%", nadi: "105x/menit", suhu: "37.0°C" }
    },
    langkah: [
      {
        id: "l1",
        pertanyaan: "Ny. Linda datang dengan luka bakar derajat II di lengan kanan dan dada anterior (estimasi 18% TBSA). Apa prioritas tindakan awal?",
        pilihan: [
          { id: "a", teks: "Olesi luka dengan pasta gigi/mentega", benar: false, feedback: "Mitos berbahaya! Pasta gigi/mentega menahan panas, meningkatkan risiko infeksi, dan mempersulit assessment luka." },
          { id: "b", teks: "Aliri luka dengan air mengalir suhu ruang 15-20 menit", benar: true, feedback: "Benar! Cooling dengan air mengalir suhu ruang (bukan es) selama 15-20 menit mengurangi kedalaman luka, nyeri, dan edema." },
          { id: "c", teks: "Pecahkan bula yang terbentuk untuk mengurangi tekanan", benar: false, feedback: "Bula TIDAK boleh dipecahkan — berfungsi sebagai barrier biologis terhadap infeksi." },
          { id: "d", teks: "Balut langsung dengan kasa kering dan plester", benar: false, feedback: "Pendinginan harus dilakukan sebelum balut. Kasa kering tanpa pendinginan lebih menyakitkan." }
        ],
        kondisiSetelah: { SpO2: "97%", RR: "20x/menit", pesan: "Luka dialiri air bersih 20 menit. Pasien melaporkan nyeri berkurang." }
      },
      {
        id: "l2",
        pertanyaan: "Luka sudah didinginkan. TBSA 18% pada dewasa memerlukan resusitasi cairan. Bagaimana menghitung kebutuhan cairan?",
        pilihan: [
          { id: "a", teks: "Formula Parkland: 4ml × kgBB × %TBSA, ½ dalam 8 jam pertama", benar: true, feedback: "Benar! Parkland formula: 4ml × 60kg × 18% = 4320ml Ringer Laktat. Setengah (2160ml) diberikan dalam 8 jam pertama." },
          { id: "b", teks: "Berikan NaCl 0.9% 500ml/jam tanpa perhitungan", benar: false, feedback: "Cairan tanpa perhitungan berisiko over/under resuscitation. Gunakan formula Parkland untuk akurasi." },
          { id: "c", teks: "Luka bakar 18% tidak perlu resusitasi IV", benar: false, feedback: "TBSA > 15% pada dewasa (>10% pada anak) memerlukan resusitasi cairan IV." },
          { id: "d", teks: "Berikan darah PRC segera", benar: false, feedback: "Transfusi darah tidak diindikasikan pada luka bakar akut tanpa perdarahan. Yang dibutuhkan adalah kristaloid." }
        ],
        kondisiSetelah: { SpO2: "97%", RR: "18x/menit", pesan: "IV line terpasang. Resusitasi cairan dimulai sesuai formula Parkland." }
      },
      {
        id: "l3",
        pertanyaan: "Resusitasi cairan berjalan. Apa indikator bahwa resusitasi cairan adekuat?",
        pilihan: [
          { id: "a", teks: "Tekanan darah normal saja sudah cukup", benar: false, feedback: "TD bukan indikator tunggal yang reliable. Urine output adalah gold standard resusitasi luka bakar." },
          { id: "b", teks: "Urine output 0.5-1 ml/kgBB/jam + hemodinamik stabil", benar: true, feedback: "Benar! Target urine output 0.5-1 ml/kgBB/jam (dewasa) atau 1 ml/kgBB/jam (anak). Monitor bersama TD, nadi, dan perfusi." },
          { id: "c", teks: "Pasien tidak haus lagi", benar: false, feedback: "Haus adalah indikator subjektif yang tidak reliable. Pasien luka bakar sering haus walaupun resusitasi adekuat." },
          { id: "d", teks: "Semua cairan sudah habis diberikan", benar: false, feedback: "Volume cairan perlu dititrasi berdasarkan respons pasien, bukan sekedar menghabiskan volume yang dihitung." }
        ],
        kondisiSetelah: { SpO2: "98%", RR: "16x/menit", pesan: "Urine output 35ml/jam (0.6ml/kg/jam). Resusitasi adekuat. Luka dibalut dengan silver sulfadiazine." }
      }
    ]
  }
];
