export const sopList = [
  {
    id: "sop001",
    judul: "Pemasangan Infus IV",
    icon: "🩸",
    tingkat: "Menengah",
    bintang: 3,
    estimasiWaktu: "15 menit",
    langkah: [
      {
        nomor: 1, judul: "Persiapan Alat",
        deskripsi: "Siapkan semua alat yang diperlukan di atas troli bersih. Pastikan semua dalam kondisi steril dan tidak kadaluarsa.",
        peringatan: "Cek tanggal kadaluarsa setiap alat sebelum digunakan",
        checklist: ["Kateter IV (abocath) sesuai ukuran","Cairan infus sesuai program dokter","Infus set","Plester/tegaderm","Tourniquet","Alkohol swab","Sarung tangan steril","Bengkok"]
      },
      {
        nomor: 2, judul: "Identifikasi Pasien",
        deskripsi: "Konfirmasi identitas pasien dengan menanyakan nama lengkap dan tanggal lahir. Cocokkan dengan gelang identitas.",
        peringatan: null,
        checklist: ["Tanya nama lengkap pasien","Cek tanggal lahir","Cocokkan dengan gelang pasien","Jelaskan prosedur yang akan dilakukan"]
      },
      {
        nomor: 3, judul: "Pilih Lokasi Vena",
        deskripsi: "Pilih vena yang terlihat jelas, tidak bercabang, dan lurus minimal 3 cm. Prioritaskan vena di lengan non-dominan.",
        peringatan: "Hindari area sendi, bekas tusukan, area inflamasi, dan ekstremitas dengan edema",
        checklist: ["Pasang tourniquet 10-15cm di atas lokasi","Minta pasien pump tangan beberapa kali","Palpasi vena yang akan ditusuk","Pilih vena lurus minimal 3cm"]
      },
      {
        nomor: 4, judul: "Desinfeksi Area",
        deskripsi: "Bersihkan area yang akan ditusuk menggunakan alkohol swab dengan gerakan melingkar dari dalam ke luar. Biarkan kering selama 30 detik.",
        peringatan: "Jangan sentuh area yang sudah didesinfeksi",
        checklist: ["Usap alkohol swab melingkar dari dalam ke luar","Tunggu 30 detik hingga kering","Jangan tiup atau kipasi area tersebut"]
      },
      {
        nomor: 5, judul: "Tusukan Vena",
        deskripsi: "Tegangkan kulit dengan ibu jari. Tusuk vena dengan sudut 15-30 derajat, bevel menghadap atas. Tunggu darah flashback di chamber.",
        peringatan: "Lakukan dengan gerakan mantap dan percaya diri. Jangan gerakkan jarum sembarangan setelah masuk",
        checklist: ["Tegangkan kulit dengan ibu jari","Tusuk dengan sudut 15-30 derajat","Tunggu darah flashback","Turunkan sudut menjadi 5-10 derajat","Advance kateter masuk vena"]
      },
      {
        nomor: 6, judul: "Pemasangan dan Fiksasi",
        deskripsi: "Lepas tourniquet, cabut mandrin, sambungkan infus set. Pastikan tetesan lancar. Fiksasi kateter dengan plester atau tegaderm.",
        peringatan: "Pastikan tidak ada infiltrasi — area tidak bengkak atau pucat",
        checklist: ["Lepas tourniquet","Cabut mandrin dengan tetap tekan ujung kateter","Sambungkan infus set","Cek kelancaran tetesan","Fiksasi dengan plester","Tulis tanggal pemasangan"]
      },
      {
        nomor: 7, judul: "Dokumentasi",
        deskripsi: "Catat seluruh prosedur dalam rekam medis. Edukasi pasien untuk melaporkan jika ada nyeri, bengkak, atau tetesan berhenti.",
        peringatan: null,
        checklist: ["Catat tanggal dan jam pemasangan","Catat lokasi dan ukuran abocath","Catat jenis cairan dan kecepatan tetesan","Edukasi pasien","Cuci tangan"]
      }
    ]
  },
  {
    id: "sop002",
    judul: "Injeksi Intramuskular",
    icon: "💉",
    tingkat: "Dasar",
    bintang: 2,
    estimasiWaktu: "10 menit",
    langkah: [
      {
        nomor: 1, judul: "Persiapan Alat dan Obat",
        deskripsi: "Siapkan spuit, jarum, obat, dan perlengkapan lainnya. Verifikasi obat dengan prinsip 7 Benar.",
        peringatan: "7 Benar: Benar pasien, obat, dosis, rute, waktu, dokumentasi, respons",
        checklist: ["Spuit sesuai volume obat","Jarum 21-23G panjang 1-1.5 inci","Obat sesuai program","Alkohol swab","Sarung tangan"]
      },
      {
        nomor: 2, judul: "Pilih Lokasi Injeksi",
        deskripsi: "Lokasi IM yang umum: deltoid (dosis kecil ≤1ml), vastus lateralis, ventrogluteal. Hindari dorsolgluteal.",
        peringatan: "Dorsolgluteal tidak direkomendasikan karena risiko cedera nervus ischiadicus",
        checklist: ["Nilai massa otot pasien","Pilih lokasi sesuai volume obat","Rotasi lokasi jika injeksi berulang"]
      },
      {
        nomor: 3, judul: "Aspirasi Obat",
        deskripsi: "Aspirasi obat dari vial atau ampul dengan teknik aseptik. Keluarkan gelembung udara.",
        peringatan: "Gelembung udara dapat menyebabkan emboli jika jumlah besar",
        checklist: ["Bersihkan tutup vial dengan alkohol","Aspirasi obat sesuai dosis","Keluarkan gelembung udara","Ganti jarum jika menyentuh permukaan non-steril"]
      },
      {
        nomor: 4, judul: "Eksekusi Injeksi",
        deskripsi: "Desinfeksi area, regangkan atau cubit kulit sesuai teknik. Tusuk tegak lurus 90 derajat dengan gerakan cepat dan mantap.",
        peringatan: "Teknik Z-track direkomendasikan untuk obat yang mengiritasi jaringan",
        checklist: ["Desinfeksi area, tunggu kering","Regangkan kulit (teknik Z-track jika perlu)","Tusuk 90 derajat","Aspirasi untuk cek posisi","Injeksikan perlahan (1ml/10 detik)","Cabut jarum, tekan lembut"]
      }
    ]
  },
  {
    id: "sop003",
    judul: "CPR Dewasa (BLS)",
    icon: "🫀",
    tingkat: "Kritis",
    bintang: 5,
    estimasiWaktu: "Ongoing",
    langkah: [
      {
        nomor: 1, judul: "Pastikan Keamanan Lokasi",
        deskripsi: "Sebelum mendekati korban, pastikan lokasi aman bagi penolong. Jangan menjadi korban berikutnya.",
        peringatan: "Jika lokasi tidak aman, jangan mendekati korban sebelum situasi aman",
        checklist: ["Nilai keamanan lingkungan","Pastikan tidak ada bahaya listrik, kimia, atau fisik","Gunakan APD jika tersedia"]
      },
      {
        nomor: 2, judul: "Cek Respons dan Napas",
        deskripsi: "Tepuk bahu korban dan panggil namanya keras. Nilai pernapasan selama maksimal 10 detik.",
        peringatan: "Gasping bukan napas normal — tetap mulai CPR",
        checklist: ["Tepuk bahu dan panggil pasien","Nilai respons (buka mata, bergerak, bicara)","Lihat dada — ada naik turun tidak?","Maksimal 10 detik penilaian"]
      },
      {
        nomor: 3, judul: "Aktifkan Bantuan",
        deskripsi: "Teriak minta tolong. Minta orang terdekat hubungi 119 dan ambil AED.",
        peringatan: null,
        checklist: ["Teriak minta tolong","Tunjuk orang spesifik untuk telepon 119","Tunjuk orang lain untuk ambil AED","Mulai CPR segera"]
      },
      {
        nomor: 4, judul: "Kompresi Dada",
        deskripsi: "Posisikan tangan di tengah dada (setengah bawah sternum). Kompresi kedalaman 5-6cm, kecepatan 100-120x/menit.",
        peringatan: "Biarkan dada rekoil penuh setelah setiap kompresi. Jangan bersandar pada dada",
        checklist: ["Posisi tangan: heel of hand di tengah dada","Lengan lurus, bahu di atas tangan","Kompresi 5-6cm dalam","Kecepatan 100-120x/menit","Biarkan rekoil penuh","30 kompresi sebelum 2 ventilasi"]
      }
    ]
  },
  {
    id: "sop004",
    judul: "Perawatan Luka",
    icon: "🩹",
    tingkat: "Dasar",
    bintang: 2,
    estimasiWaktu: "20 menit",
    langkah: [
      {
        nomor: 1, judul: "Persiapan dan Assessment Luka",
        deskripsi: "Nilai luka secara menyeluruh: ukuran, kedalaman, tepi luka, eksudat, tanda infeksi, dan jaringan dasar luka.",
        peringatan: "Dokumentasikan kondisi luka sebelum perawatan dengan foto jika memungkinkan",
        checklist: ["Ukur panjang x lebar x kedalaman luka","Nilai warna dasar luka","Cek tanda infeksi: REEDA","Nilai jumlah dan karakter eksudat","Cek nyeri skala 0-10"]
      }
    ]
  },
  {
    id: "sop005",
    judul: "Suction / Penghisapan Lendir",
    icon: "🫧",
    tingkat: "Menengah",
    bintang: 3,
    estimasiWaktu: "10 menit",
    langkah: [
      {
        nomor: 1, judul: "Persiapan Alat",
        deskripsi: "Siapkan mesin suction, kateter suction steril, sarung tangan steril, NaCl 0.9%, dan bengkok.",
        peringatan: "Pastikan mesin suction berfungsi dan tekanan sudah diatur sesuai standar",
        checklist: ["Mesin suction dengan tekanan 80-120 mmHg (dewasa)", "Kateter suction steril ukuran sesuai", "NaCl 0.9% untuk bilasan", "Sarung tangan steril", "Bengkok dan tisu"]
      },
      {
        nomor: 2, judul: "Persiapan Pasien",
        deskripsi: "Jelaskan prosedur kepada pasien. Posisikan semi-fowler. Pre-oksigenasi dengan O2 100% selama 30 detik.",
        peringatan: "Pre-oksigenasi WAJIB dilakukan untuk mencegah hipoksia selama prosedur",
        checklist: ["Jelaskan prosedur dan minta kerja sama", "Posisi semi-fowler atau supine dengan kepala miring", "Pre-oksigenasi 30 detik", "Monitor SpO2 sebelum suction"]
      },
      {
        nomor: 3, judul: "Pelaksanaan Suction",
        deskripsi: "Masukkan kateter tanpa tekanan negatif. Setelah mencapai kedalaman yang tepat, aktifkan suction sambil menarik kateter dengan gerakan memutar.",
        peringatan: "JANGAN suction lebih dari 10-15 detik per pass. Dapat menyebabkan hipoksia dan bradikardia",
        checklist: ["Masukkan kateter TANPA suction", "Aktifkan suction saat menarik keluar", "Gerakan memutar saat menarik", "Maksimal 10-15 detik per pass", "Bilas kateter dengan NaCl"]
      },
      {
        nomor: 4, judul: "Evaluasi dan Hiper-oksigenasi",
        deskripsi: "Berikan oksigenasi ulang antar sesi suction. Evaluasi warna, jumlah, dan konsistensi sekret.",
        peringatan: null,
        checklist: ["Berikan O2 100% selama 30 detik", "Evaluasi karakter sekret", "Ulangi suction jika perlu (maks 3 pass)", "Monitor SpO2 dan nadi"]
      },
      {
        nomor: 5, judul: "Dokumentasi",
        deskripsi: "Catat waktu, jumlah pass, karakter sekret, dan respons pasien.",
        peringatan: null,
        checklist: ["Catat waktu prosedur", "Dokumentasikan karakter sekret", "Catat SpO2 sebelum dan sesudah", "Buang alat sesuai protokol limbah medis"]
      }
    ]
  },
  {
    id: "sop006",
    judul: "Pemberian Obat Oral",
    icon: "💊",
    tingkat: "Dasar",
    bintang: 1,
    estimasiWaktu: "5 menit",
    langkah: [
      {
        nomor: 1, judul: "Verifikasi 7 Benar",
        deskripsi: "Cek kembali instruksi obat dan pastikan prinsip 7 benar: benar pasien, obat, dosis, rute, waktu, dokumentasi, respons.",
        peringatan: "Selalu cek minimal 3x sebelum pemberian: saat ambil, saat siapkan, saat berikan",
        checklist: ["Cek identitas pasien (nama + tanggal lahir)", "Cek nama obat sesuai resep", "Cek dosis obat", "Cek rute pemberian (oral)", "Cek waktu pemberian"]
      },
      {
        nomor: 2, judul: "Persiapan Obat",
        deskripsi: "Siapkan obat pada baki obat. Jangan keluarkan obat dari kemasan hingga di sisi pasien.",
        peringatan: "JANGAN pernah memisahkan obat dari label sebelum diberikan",
        checklist: ["Ambil obat dari lemari/troli", "Cek tanggal kadaluarsa", "Siapkan gelas air minum", "Bawa baki obat ke sisi pasien"]
      },
      {
        nomor: 3, judul: "Identifikasi Pasien",
        deskripsi: "Konfirmasi identitas pasien menggunakan minimal 2 identifikasi (nama lengkap + tanggal lahir).",
        peringatan: null,
        checklist: ["Tanya nama lengkap pasien", "Tanya tanggal lahir", "Cocokkan dengan gelang identitas", "Jelaskan obat yang akan diberikan"]
      },
      {
        nomor: 4, judul: "Pemberian Obat",
        deskripsi: "Berikan obat kepada pasien. Pastikan pasien menelan obat. Berikan air minum secukupnya.",
        peringatan: "Pastikan pasien dalam posisi duduk/semi-fowler untuk mencegah aspirasi",
        checklist: ["Posisikan pasien duduk/semi-fowler", "Berikan obat dan air minum", "Pastikan obat ditelan", "Observasi reaksi alergi 15-30 menit"]
      },
      {
        nomor: 5, judul: "Dokumentasi",
        deskripsi: "Catat pemberian obat di rekam medis. Tanda tangan perawat dan waktu pemberian.",
        peringatan: null,
        checklist: ["Catat nama obat + dosis + waktu", "Tanda tangan pada lembar pemberian obat", "Dokumentasikan respons/keluhan pasien", "Cuci tangan"]
      }
    ]
  },
  {
    id: "sop007",
    judul: "Pemasangan Kateter Urine",
    icon: "🏥",
    tingkat: "Menengah",
    bintang: 4,
    estimasiWaktu: "20 menit",
    langkah: [
      {
        nomor: 1, judul: "Persiapan Alat",
        deskripsi: "Siapkan kateter Foley steril sesuai ukuran, urine bag, spuit berisi aquades steril, sarung tangan steril, duk steril, lubricant steril, betadine, dan bengkok.",
        peringatan: "Cek balon kateter dengan mengembangkan dan mengempiskan sebelum pemasangan",
        checklist: ["Kateter Foley steril sesuai ukuran", "Urine bag steril", "Spuit 10ml + aquades steril", "Sarung tangan steril 2 pasang", "Duk steril berlubang", "Lubricant steril", "Betadine/chlorhexidine", "Plester"]
      },
      {
        nomor: 2, judul: "Persiapan Pasien",
        deskripsi: "Jelaskan prosedur, minta informed consent. Posisikan pasien: wanita dorsal recumbent, pria supine.",
        peringatan: "Pastikan privasi pasien terjaga",
        checklist: ["Jelaskan prosedur dan tujuan", "Informed consent", "Atur posisi sesuai jenis kelamin", "Pasang tirai/sketsel", "Cuci tangan"]
      },
      {
        nomor: 3, judul: "Pemasangan Duk dan Desinfeksi",
        deskripsi: "Pasang duk steril. Lakukan desinfeksi area meatus uretra menggunakan betadine/chlorhexidine dengan teknik aseptik.",
        peringatan: "Jaga teknik steril — jangan menyentuh area steril dengan sarung tangan non-steril",
        checklist: ["Pasang sarung tangan steril", "Pasang duk steril berlubang", "Desinfeksi dari meatus ke arah luar", "Ulangi 3 kali dengan kapas betadine baru"]
      },
      {
        nomor: 4, judul: "Insersi Kateter",
        deskripsi: "Olesi kateter dengan lubricant steril. Masukkan kateter perlahan hingga urine mengalir + tambah 2-3cm. Kembangkan balon dengan aquades.",
        peringatan: "JANGAN memaksakan jika ada tahanan. Konsultasi dokter jika kateter tidak bisa masuk",
        checklist: ["Olesi kateter dengan lubricant", "Masukkan perlahan ke meatus", "Wanita: 5-7cm, Pria: 15-20cm", "Tunggu urine mengalir", "Advance 2-3cm lagi", "Kembangkan balon dengan aquades 10ml"]
      },
      {
        nomor: 5, judul: "Fiksasi dan Pengamanan",
        deskripsi: "Tarik kateter perlahan hingga balon menahan. Fiksasi kateter ke paha. Sambungkan urine bag dan gantung di bawah level kandung kemih.",
        peringatan: "Urine bag HARUS selalu di bawah kandung kemih untuk mencegah reflux",
        checklist: ["Tarik perlahan sampai balon menahan", "Fiksasi ke paha medial dengan plester", "Sambungkan urine bag", "Gantung urine bag di samping bed", "Pastikan selang tidak terlipat"]
      },
      {
        nomor: 6, judul: "Dokumentasi",
        deskripsi: "Catat ukuran kateter, volume aquades balon, jumlah urine pertama, warna urine, dan respons pasien.",
        peringatan: null,
        checklist: ["Catat tanggal dan jam pemasangan", "Catat ukuran kateter", "Catat volume balon", "Catat jumlah dan warna urine pertama", "Edukasi pasien perawatan kateter", "Cuci tangan"]
      }
    ]
  }
];
