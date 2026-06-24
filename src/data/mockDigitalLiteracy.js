/**
 * N-DC Digital Literacy Modules — 4 comprehensive modules
 */

const modules = [
  {
    id: 'dc-01',
    title: 'Validasi Informasi Medis',
    icon: '🔍',
    color: 'from-blue-500 to-cyan-500',
    description: 'Pelajari cara memverifikasi sumber informasi kesehatan, mengidentifikasi hoax medis, dan menerapkan evidence-based practice.',
    estimatedTime: 15,
    sections: [
      {
        id: 's1', title: 'Mengapa Validasi Informasi Penting?',
        content: 'Di era digital, informasi kesehatan tersebar luas melalui media sosial, website, dan pesan instan. Sayangnya, tidak semua informasi tersebut akurat. WHO menyebut fenomena ini sebagai "infodemic" — banjir informasi yang mencampur fakta dengan mitos.\n\nSebagai tenaga kesehatan, perawat memiliki tanggung jawab ganda: (1) memvalidasi informasi yang digunakan dalam praktik klinis, dan (2) mengedukasi pasien tentang informasi kesehatan yang benar.\n\nKesalahan informasi medis dapat berakibat fatal — mulai dari keterlambatan pengobatan karena pasien memilih "obat herbal ajaib", hingga penolakan vaksinasi yang menyebabkan wabah penyakit.',
        keyPoints: ['Infodemic adalah ancaman nyata bagi patient safety', 'Perawat berperan sebagai validator dan edukator informasi kesehatan', '80% pasien Indonesia mencari informasi kesehatan secara online sebelum ke dokter'],
        tips: ['Selalu cross-check informasi dari minimal 2 sumber terpercaya sebelum menyampaikan ke pasien'],
      },
      {
        id: 's2', title: 'Sumber Informasi Terpercaya',
        content: 'Tidak semua sumber informasi kesehatan memiliki kualitas yang sama. Berikut hierarki sumber informasi medis dari yang paling reliabel:\n\n1. **Systematic Reviews & Meta-Analysis** (Cochrane Library)\n2. **Clinical Practice Guidelines** (WHO, KEMENKES, PPNI)\n3. **Peer-reviewed Journals** (Lancet, NEJM, BMJ)\n4. **Textbook & Referensi Standar** (Harrison\'s, Brunner & Suddarth)\n5. **Website Organisasi Resmi** (WHO, CDC, KEMENKES RI)\n6. **Database Obat Resmi** (BPOM, MIMS)\n\nSumber yang HARUS DIHINDARI:\n- Postingan media sosial tanpa referensi\n- Website yang menjual produk kesehatan\n- Testimoni personal tanpa bukti ilmiah\n- Forward pesan WhatsApp/Telegram tanpa sumber',
        keyPoints: ['Gunakan hierarki evidence dalam memilih sumber', 'Peer-reviewed journal adalah standar emas', 'BPOM dan KEMENKES adalah otoritas di Indonesia'],
        tips: ['Bookmark website KEMENKES, WHO, dan PPNI untuk referensi cepat'],
      },
      {
        id: 's3', title: 'Cara Identifikasi Hoax Kesehatan',
        content: 'Ciri-ciri informasi kesehatan yang patut dicurigai:\n\n🚩 **Red Flags Hoax Medis:**\n- Klaim "menyembuhkan semua penyakit"\n- Menggunakan bahasa sensasional ("Dokter tidak ingin Anda tahu!")\n- Tidak mencantumkan sumber atau referensi ilmiah\n- Menyerang pengobatan konvensional tanpa bukti\n- Menggunakan testimoni sebagai satu-satunya bukti\n- Menjanjikan hasil instan tanpa efek samping\n\n✅ **Langkah Verifikasi:**\n1. Cek sumber: siapa penulis? Apa kredensialnya?\n2. Cek tanggal: apakah informasi masih terkini?\n3. Cek referensi: apakah ada sitasi jurnal ilmiah?\n4. Cross-check: apakah sumber lain mendukung klaim yang sama?\n5. Konsultasi: tanyakan pada profesional kesehatan',
        keyPoints: ['6 red flags utama hoax medis', '5 langkah verifikasi sistematis', 'Jangan forward tanpa verifikasi — Anda bisa menyebarkan bahaya'],
        tips: ['Gunakan website cekfakta.com atau turnbackhoax.id untuk verifikasi cepat berita kesehatan'],
      },
    ],
    quiz: [
      {
        id: 'q1', scenario: 'Anda menerima pesan WhatsApp dari teman yang berisi artikel: "Air rebusan daun sirsak terbukti membunuh sel kanker 10.000 kali lebih efektif dari kemoterapi!" Artikel tersebut tidak mencantumkan sumber jurnal ilmiah apapun.',
        question: 'Sebagai perawat, apa yang sebaiknya Anda lakukan?',
        options: [
          { id: 'a', text: 'Forward ke grup keluarga karena informasinya berguna' },
          { id: 'b', text: 'Abaikan saja dan tidak merespon' },
          { id: 'c', text: 'Verifikasi klaim tersebut di database ilmiah (PubMed/Cochrane), lalu berikan klarifikasi berbasis bukti ke pengirim' },
          { id: 'd', text: 'Coba sendiri dulu baru bagikan jika terbukti' },
        ],
        correctAnswer: 'c', explanation: 'Sebagai tenaga kesehatan, kita memiliki tanggung jawab untuk tidak menyebarkan informasi yang belum terverifikasi. Klaim "10.000x lebih efektif" tanpa referensi ilmiah adalah red flag klasik hoax medis.', category: 'validation'
      },
      {
        id: 'q2', scenario: 'Seorang pasien diabetes menolak insulin dan mengatakan: "Saya sudah baca di internet kalau insulin itu berbahaya dan bikin ketergantungan. Saya mau pakai herbal saja."',
        question: 'Respons yang paling tepat adalah:',
        options: [
          { id: 'a', text: '"Terserah Anda, yang penting sudah saya sampaikan"' },
          { id: 'b', text: '"Insulin sudah terbukti aman dan efektif melalui ribuan penelitian klinis. Boleh saya jelaskan bagaimana insulin bekerja dan mengapa dokter merekomendasikannya? Saya juga bisa tunjukkan sumber informasi terpercaya."' },
          { id: 'c', text: '"Informasi di internet itu hoax semua, jangan percaya"' },
          { id: 'd', text: '"Saya setuju, herbal memang lebih alami"' },
        ],
        correctAnswer: 'b', explanation: 'Edukasi pasien dengan evidence-based information tanpa menghakimi. Validasi kekhawatiran pasien sambil memberikan fakta ilmiah dan sumber terpercaya.', category: 'validation'
      },
      {
        id: 'q3', scenario: 'Anda menemukan sebuah artikel di website "kesehatanalami.xyz" yang mengklaim: "Penelitian terbaru membuktikan vaksin COVID-19 menyebabkan autisme pada anak."',
        question: 'Langkah pertama untuk memverifikasi informasi ini adalah:',
        options: [
          { id: 'a', text: 'Membagikan artikel ke rekan perawat untuk didiskusikan' },
          { id: 'b', text: 'Mencari penelitian asli yang dikutip di database ilmiah seperti PubMed atau WHO' },
          { id: 'c', text: 'Menganggap benar karena menyebutkan kata "penelitian"' },
          { id: 'd', text: 'Menunggu konfirmasi dari KEMENKES' },
        ],
        correctAnswer: 'b', explanation: 'Langkah verifikasi pertama: cari sumber primer. Website dengan domain tidak resmi (.xyz) bukanlah sumber terpercaya. Cek apakah penelitian yang dikutip benar-benar ada di database ilmiah.', category: 'validation'
      },
      {
        id: 'q4', scenario: 'Rekan perawat Anda membagikan infografis tentang dosis obat baru di grup WhatsApp staf. Infografis tersebut tampak profesional tapi tidak mencantumkan sumber.',
        question: 'Tindakan yang paling tepat:',
        options: [
          { id: 'a', text: 'Langsung simpan dan gunakan sebagai referensi' },
          { id: 'b', text: 'Minta sumber asli, cross-check dengan BPOM/MIMS, dan konfirmasi dengan farmasi RS sebelum digunakan' },
          { id: 'c', text: 'Percaya saja karena dibuat oleh rekan perawat' },
          { id: 'd', text: 'Report postingan tersebut sebagai hoax' },
        ],
        correctAnswer: 'b', explanation: 'Informasi tentang dosis obat harus SELALU diverifikasi dari sumber otoritatif (BPOM, formularium RS, MIMS) karena kesalahan dosis bisa fatal. Tampilannya profesional bukan jaminan akurasi.', category: 'validation'
      },
      {
        id: 'q5', scenario: 'Seorang mahasiswa keperawatan menggunakan ChatGPT untuk menulis laporan kasus klinis dan langsung mengumpulkannya tanpa verifikasi.',
        question: 'Apa risiko utama dari tindakan ini?',
        options: [
          { id: 'a', text: 'Tidak ada risiko, AI selalu akurat' },
          { id: 'b', text: 'AI dapat menghasilkan informasi medis yang tidak akurat (hallucination), sumber yang tidak ada, dan kesimpulan klinis yang berbahaya — semua output AI HARUS diverifikasi' },
          { id: 'c', text: 'Risikonya hanya masalah plagiarisme' },
          { id: 'd', text: 'ChatGPT tidak bisa menulis tentang topik medis' },
        ],
        correctAnswer: 'b', explanation: 'AI LLM seperti ChatGPT dapat menghasilkan "hallucination" — informasi yang terdengar meyakinkan tapi sepenuhnya salah, termasuk referensi jurnal yang tidak ada. Dalam konteks medis, ini bisa berbahaya bagi pasien.', category: 'ai_literacy'
      },
    ],
  },
  {
    id: 'dc-02',
    title: 'AI dalam Keperawatan',
    icon: '🤖',
    color: 'from-purple-500 to-indigo-500',
    description: 'Pahami peran, potensi, limitasi, dan etika penggunaan Artificial Intelligence dalam praktik keperawatan modern.',
    estimatedTime: 15,
    sections: [
      {
        id: 's1', title: 'AI dalam Dunia Kesehatan',
        content: 'Artificial Intelligence (AI) telah mengubah lanskap pelayanan kesehatan secara global. Dalam keperawatan, AI berperan sebagai clinical decision support system yang membantu — bukan menggantikan — clinical judgment perawat.\n\n**Contoh penerapan AI di RS:**\n- Early Warning System yang memprediksi deteriorasi pasien\n- AI-assisted triage di IGD\n- Chatbot untuk screening gejala awal\n- Predictive analytics untuk risiko readmission\n- Smart infusion pump dengan dose checking\n- Automated documentation assistance',
        keyPoints: ['AI adalah ALAT BANTU, bukan pengganti clinical judgment', 'AI sudah digunakan di banyak RS modern di Indonesia', 'Perawat masa depan HARUS paham cara berinteraksi dengan AI'],
        tips: ['Mulai familiarisasi dengan AI tools yang digunakan di RS tempat praktik Anda'],
      },
      {
        id: 's2', title: 'Limitasi dan Risiko AI',
        content: 'Meskipun powerful, AI memiliki limitasi signifikan yang harus dipahami:\n\n⚠️ **Limitasi AI dalam Kesehatan:**\n1. **Bias Data**: AI dilatih dari data historis yang mungkin mengandung bias rasial, gender, atau sosioekonomik\n2. **Hallucination**: AI generatif bisa menghasilkan informasi yang terdengar benar tapi salah\n3. **Konteks Lokal**: Model AI global mungkin tidak sesuai dengan konteks kesehatan Indonesia\n4. **Black Box**: Beberapa model AI sulit menjelaskan logika keputusannya\n5. **Data Dependency**: AI hanya sebagus data yang digunakan untuk melatihnya\n6. **Tidak Punya Empati**: AI tidak bisa menggantikan aspek caring dan empati perawat',
        keyPoints: ['AI bisa salah — selalu validasi output AI', 'Bias data bisa menyebabkan rekomendasi yang tidak adil', 'Aspek humanistik keperawatan tidak bisa digantikan AI'],
        tips: ['Terapkan prinsip "trust but verify" — percaya tapi selalu verifikasi output AI'],
      },
      {
        id: 's3', title: 'Etika Penggunaan AI',
        content: 'Prinsip etika penggunaan AI dalam keperawatan:\n\n1. **Transparansi**: Pasien berhak tahu jika AI digunakan dalam perawatan mereka\n2. **Accountability**: Perawat tetap bertanggung jawab atas keputusan klinis, bukan AI\n3. **Privacy**: Data pasien yang diinput ke AI harus dilindungi\n4. **Equity**: Pastikan AI tidak memperlebar disparitas kesehatan\n5. **Human Oversight**: Selalu ada supervisi manusia dalam keputusan kritis\n\n🚫 **Yang TIDAK boleh dilakukan:**\n- Mengandalkan AI 100% untuk diagnosis tanpa validasi\n- Memasukkan data identitas pasien ke AI publik (ChatGPT, dll)\n- Membiarkan AI membuat keputusan kritis tanpa review\n- Mengabaikan clinical judgment karena "AI bilang begitu"',
        keyPoints: ['5 prinsip etika AI dalam keperawatan', 'JANGAN pernah input data pasien ke AI publik', 'Perawat tetap accountable, bukan AI'],
        tips: ['Jika RS Anda mulai implementasi AI, pastikan ada SOP dan pelatihan yang memadai'],
      },
    ],
    quiz: [
      {
        id: 'q1', scenario: 'Rumah sakit Anda baru mengimplementasi AI-based Early Warning System yang memberikan alert "High Risk" untuk pasien Ny. Sari. Namun saat Anda asesmen langsung, pasien tampak stabil.',
        question: 'Tindakan yang paling tepat:',
        options: [
          { id: 'a', text: 'Abaikan alert AI karena pasien tampak baik-baik saja' },
          { id: 'b', text: 'Lakukan asesmen komprehensif tambahan, dokumentasikan temuan, tetap monitoring ketat, dan laporkan ke dokter tentang adanya alert' },
          { id: 'c', text: 'Langsung pindahkan pasien ke ICU sesuai rekomendasi AI' },
          { id: 'd', text: 'Matikan sistem AI karena tidak akurat' },
        ],
        correctAnswer: 'b', explanation: 'AI alert harus dianggap sebagai "second pair of eyes". Jangan abaikan (bisa benar) dan jangan ikuti mentah-mentah (bisa false positive). Lakukan asesmen mandiri dan gunakan clinical judgment.', category: 'ai_clinical'
      },
      {
        id: 'q2', scenario: 'Anda ingin menggunakan ChatGPT untuk membantu menyusun rencana asuhan keperawatan untuk pasien diabetes.',
        question: 'Cara yang paling tepat dan etis:',
        options: [
          { id: 'a', text: 'Input semua data pasien lengkap (nama, no. RM, diagnosis) ke ChatGPT' },
          { id: 'b', text: 'Gunakan untuk mendapatkan template umum rencana asuhan diabetes TANPA data identitas pasien, lalu sesuaikan dengan kondisi spesifik pasien berdasarkan asesmen Anda' },
          { id: 'c', text: 'Copy-paste langsung output ChatGPT ke dokumentasi resmi' },
          { id: 'd', text: 'Tidak boleh menggunakan AI sama sekali dalam pekerjaan klinis' },
        ],
        correctAnswer: 'b', explanation: 'AI bisa digunakan untuk informasi umum dan template, tapi: (1) JANGAN input data identitas pasien ke AI publik, (2) SELALU sesuaikan dengan kondisi spesifik pasien, (3) JANGAN copy-paste tanpa review.', category: 'ai_ethics'
      },
      {
        id: 'q3', question: 'Prinsip utama penggunaan AI dalam keperawatan adalah:', scenario: '',
        options: [
          { id: 'a', text: 'AI menggantikan perawat untuk efisiensi' },
          { id: 'b', text: 'AI-assisted, human-validated — AI membantu, perawat memvalidasi dan memutuskan' },
          { id: 'c', text: 'Menggunakan AI hanya untuk administrasi, bukan klinis' },
          { id: 'd', text: 'Semua output AI pasti benar dan bisa langsung digunakan' },
        ],
        correctAnswer: 'b', explanation: 'Prinsip fundamental: AI adalah asisten cerdas, perawat adalah decision maker. AI membantu menganalisis data, tapi clinical judgment dan accountability tetap di tangan perawat.', category: 'ai_principle'
      },
      {
        id: 'q4', question: 'Apa yang dimaksud dengan "AI hallucination" dalam konteks kesehatan?', scenario: '',
        options: [
          { id: 'a', text: 'AI menyebabkan halusinasi pada pasien' },
          { id: 'b', text: 'AI menghasilkan informasi yang terdengar meyakinkan dan terstruktur, tetapi sebenarnya tidak akurat atau sepenuhnya dibuat-buat' },
          { id: 'c', text: 'AI tidak bisa memproses data medis' },
          { id: 'd', text: 'AI hanya bisa digunakan di bidang non-medis' },
        ],
        correctAnswer: 'b', explanation: 'AI hallucination adalah fenomena dimana AI generatif menghasilkan teks yang terstruktur dan terdengar otoritatif, tapi isinya salah — termasuk sitasi jurnal fiktif. Sangat berbahaya dalam konteks medis.', category: 'ai_literacy'
      },
      {
        id: 'q5', scenario: 'Sebuah algoritma AI di RS menunjukkan bahwa pasien laki-laki dari kelompok etnis tertentu memiliki risiko penyakit jantung 30% lebih tinggi. Penelusuran menunjukkan bahwa data pelatihan AI mayoritas dari populasi Kaukasian.',
        question: 'Apa implikasi etis dari temuan ini?',
        options: [
          { id: 'a', text: 'Tidak ada masalah, AI selalu objektif' },
          { id: 'b', text: 'Ini menunjukkan bias data (data bias) — AI bisa memperlebar disparitas kesehatan jika dilatih dengan data yang tidak representatif terhadap populasi Indonesia' },
          { id: 'c', text: 'Berarti kelompok etnis tersebut memang lebih berisiko' },
          { id: 'd', text: 'AI tidak bisa digunakan di Indonesia' },
        ],
        correctAnswer: 'b', explanation: 'Bias data adalah masalah serius dalam AI kesehatan. Model yang dilatih terutama dari data populasi tertentu mungkin tidak akurat untuk populasi lain, termasuk Indonesia. Ini bisa menyebabkan over/under-diagnosis.', category: 'ai_ethics'
      },
    ],
  },
  {
    id: 'dc-03',
    title: 'Keamanan Data Pasien',
    icon: '🔐',
    color: 'from-green-500 to-emerald-500',
    description: 'Pelajari regulasi perlindungan data pasien di Indonesia, prinsip kerahasiaan, dan keamanan informasi kesehatan digital.',
    estimatedTime: 12,
    sections: [
      {
        id: 's1', title: 'UU Perlindungan Data Pribadi (UU PDP)',
        content: 'Indonesia telah memiliki UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP) yang mengatur pengelolaan data termasuk data kesehatan.\n\n**Poin penting bagi perawat:**\n- Data kesehatan termasuk **data pribadi yang bersifat spesifik** (sensitif)\n- Memerlukan **persetujuan eksplisit** dari subjek data\n- Pelanggaran data kesehatan dapat dikenai **sanksi pidana** (penjara hingga 5 tahun dan/atau denda hingga Rp 5 miliar)\n- Tenaga kesehatan memiliki kewajiban **menjaga kerahasiaan** rekam medis\n\nPrinsip utama: Pasien adalah PEMILIK data kesehatannya. Perawat adalah PENGELOLA yang harus menjaga kerahasiaan dan keamanannya.',
        keyPoints: ['Data kesehatan = data pribadi sensitif menurut UU PDP', 'Pelanggaran bisa berujung pidana hingga 5 tahun penjara', 'Pasien berhak mengakses dan mengontrol data kesehatannya'],
        tips: ['Pelajari kebijakan privasi data di RS tempat Anda bekerja/praktik'],
      },
      {
        id: 's2', title: 'Prinsip Kerahasiaan Pasien',
        content: 'Kerahasiaan (confidentiality) adalah pilar fundamental profesi kesehatan. Perawat wajib menjaga kerahasiaan informasi pasien dalam segala situasi.\n\n✅ **Boleh:**\n- Mendiskusikan kasus pasien dengan tim perawatan yang terlibat langsung\n- Menyampaikan informasi klinis saat handover/serah terima\n- Melaporkan kondisi pasien kepada dokter penanggung jawab\n\n🚫 **Tidak Boleh:**\n- Membicarakan kasus pasien di tempat umum (kantin, lift, koridor)\n- Memfoto/screencapture data pasien tanpa izin\n- Membagikan informasi pasien di media sosial atau chat grup pribadi\n- Membuka rekam medis pasien yang bukan dalam perawatan Anda\n- Memberikan informasi pasien kepada pihak yang tidak berwenang',
        keyPoints: ['Need-to-know principle — hanya akses data yang Anda butuhkan untuk perawatan', 'Diskusi kasus hanya di ruang tertutup dengan tim yang berwenang', 'Pelanggaran kerahasiaan bisa berujung pada pencabutan izin praktik'],
        tips: ['Sebelum membagikan informasi pasien, selalu tanya: "Apakah orang ini PERLU tahu?"'],
      },
      {
        id: 's3', title: 'Keamanan Rekam Medis Elektronik',
        content: 'Dengan semakin banyaknya RS yang beralih ke Rekam Medis Elektronik (RME/EHR), perawat harus memahami praktik keamanan digital.\n\n🔒 **Best Practices Keamanan RME:**\n1. Gunakan password unik yang kuat (minimal 8 karakter, kombinasi huruf-angka-simbol)\n2. JANGAN berbagi password dengan siapapun — termasuk rekan satu tim\n3. Selalu LOG OUT setelah selesai mengakses sistem\n4. Jangan tinggalkan komputer dalam keadaan login tanpa pengawasan\n5. Laporkan segera jika mencurigai adanya akses tidak sah\n6. Jangan akses rekam medis pasien di luar keperluan klinis (curiosity browsing)\n7. Gunakan VPN jika mengakses sistem RS dari luar jaringan RS',
        keyPoints: ['Password adalah tanggung jawab pribadi — jangan pernah dibagikan', 'Curiosity browsing (membuka RM karena penasaran) adalah PELANGGARAN', 'Log out = kebiasaan wajib setiap kali meninggalkan workstation'],
        tips: ['Aktifkan auto-lock screen pada komputer/tablet yang digunakan di RS'],
      },
    ],
    quiz: [
      {
        id: 'q1', scenario: 'Seorang selebritis dirawat di RS Anda. Rekan perawat membuka rekam medis pasien tersebut meskipun bukan dalam tim perawatannya, lalu menceritakan diagnosisnya di grup WhatsApp staf.',
        question: 'Tindakan ini merupakan:',
        options: [
          { id: 'a', text: 'Hal biasa di lingkungan RS' },
          { id: 'b', text: 'Pelanggaran kerahasiaan pasien DAN pelanggaran UU PDP — bisa berujung sanksi pidana dan pencabutan izin praktik' },
          { id: 'c', text: 'Hanya masalah etika ringan' },
          { id: 'd', text: 'Tidak masalah selama tidak disebarkan ke publik' },
        ],
        correctAnswer: 'b', explanation: 'Dua pelanggaran sekaligus: (1) Akses RM tanpa kebutuhan klinis (curiosity browsing), (2) Membagikan informasi pasien ke pihak tidak berwenang. Ini melanggar UU PDP, kode etik, dan bisa berakibat hukum.', category: 'privacy'
      },
      {
        id: 'q2', scenario: 'Anda menggunakan laptop pribadi untuk mengakses sistem RME rumah sakit dari rumah saat shift WFH dokumentasi.',
        question: 'Langkah keamanan yang WAJIB dilakukan:',
        options: [
          { id: 'a', text: 'Tidak ada langkah khusus, yang penting bisa login' },
          { id: 'b', text: 'Gunakan VPN RS, pastikan laptop ter-update dan terproteksi antivirus, log out setelah selesai, jangan simpan data pasien di laptop pribadi' },
          { id: 'c', text: 'Screenshot data pasien untuk backup' },
          { id: 'd', text: 'Berbagi akun dengan keluarga agar efisien' },
        ],
        correctAnswer: 'b', explanation: 'Akses jarak jauh memerlukan keamanan ekstra: VPN, perangkat terproteksi, dan prinsip zero-storage (tidak menyimpan data pasien di perangkat pribadi).', category: 'security'
      },
      {
        id: 'q3', question: 'Seorang perawat ingin mendokumentasikan luka pasien untuk referensi. Cara yang paling tepat dan aman adalah:', scenario: '',
        options: [
          { id: 'a', text: 'Foto menggunakan HP pribadi dan simpan di galeri' },
          { id: 'b', text: 'Gunakan perangkat RS yang terdedikasi, dengan persetujuan pasien, dan upload langsung ke sistem RME — jangan simpan di perangkat pribadi' },
          { id: 'c', text: 'Foto lalu kirim ke dokter via WhatsApp pribadi' },
          { id: 'd', text: 'Tidak perlu didokumentasikan secara visual' },
        ],
        correctAnswer: 'b', explanation: 'Dokumentasi foto klinis harus: (1) Dengan informed consent pasien, (2) Menggunakan perangkat RS/khusus, (3) Langsung masuk ke sistem RME, (4) Tidak disimpan di perangkat pribadi untuk menghindari kebocoran data.', category: 'documentation'
      },
      {
        id: 'q4', question: 'Password sistem RME Anda diketahui oleh rekan karena Anda meminjamkan akun saat rekan lupa password. Apa yang harus dilakukan?', scenario: '',
        options: [
          { id: 'a', text: 'Biarkan saja, sesama rekan tidak masalah' },
          { id: 'b', text: 'Ganti password segera dan ingatkan rekan untuk reset password sendiri melalui IT — sharing password melanggar kebijakan keamanan' },
          { id: 'c', text: 'Laporkan rekan ke atasan' },
          { id: 'd', text: 'Minta rekan ganti password Anda' },
        ],
        correctAnswer: 'b', explanation: 'Password adalah identitas digital pribadi. Jika orang lain menggunakan akun Anda, semua tindakan akan tercatat atas nama Anda — ini masalah accountability dan legal. Segera ganti password.', category: 'security'
      },
      {
        id: 'q5', scenario: 'Keluarga pasien meminta Anda menunjukkan seluruh rekam medis pasien yang sedang dirawat, termasuk catatan psikiatri.',
        question: 'Tindakan yang paling tepat:',
        options: [
          { id: 'a', text: 'Tunjukkan semua karena keluarga berhak tahu' },
          { id: 'b', text: 'Jelaskan bahwa akses rekam medis harus melalui prosedur resmi RS, dan catatan psikiatri memiliki perlindungan kerahasiaan khusus — arahkan ke bagian informasi/admission' },
          { id: 'c', text: 'Tolak mentah-mentah tanpa penjelasan' },
          { id: 'd', text: 'Foto rekam medis dan kirimkan via email keluarga' },
        ],
        correctAnswer: 'b', explanation: 'Keluarga memiliki hak terbatas atas informasi pasien dewasa yang kompeten. Catatan psikiatri memiliki perlindungan kerahasiaan ekstra. Prosedur formal harus diikuti.', category: 'privacy'
      },
    ],
  },
  {
    id: 'dc-04',
    title: 'Digital Healthcare Tools',
    icon: '📱',
    color: 'from-amber-500 to-orange-500',
    description: 'Kenali tools digital yang digunakan dalam pelayanan kesehatan modern: telemedicine, wearable, EHR/EMR, dan health apps.',
    estimatedTime: 12,
    sections: [
      {
        id: 's1', title: 'Telemedicine & Telehealth',
        content: 'Telemedicine telah menjadi bagian integral dari pelayanan kesehatan, terutama pasca pandemi COVID-19. Di Indonesia, regulasi telemedicine diatur melalui Permenkes No. 20 Tahun 2019.\n\n**Peran perawat dalam telehealth:**\n- Telehealth nursing: konsultasi keperawatan jarak jauh\n- Remote patient monitoring: memantau vital signs pasien di rumah\n- Tele-triage: penilaian awal keluhan pasien via telepon/video\n- Patient education: edukasi kesehatan online\n- Follow-up: pemantauan post-discharge\n\n**Platform telehealth di Indonesia:**\n- Halodoc, Alodokter, SehatQ (komersial)\n- SISRUTE (sistem rujukan terintegrasi KEMENKES)\n- SITRUST (telemedicine antar fasilitas kesehatan)',
        keyPoints: ['Telehealth membuka peluang baru bagi perawat', 'Remote monitoring meningkatkan akses kesehatan di daerah terpencil', 'Regulasi telemedicine di Indonesia sudah ada — Permenkes 20/2019'],
        tips: ['Jika tertarik telehealth nursing, pelajari juga keterampilan komunikasi digital (video call etiquette, digital assessment)'],
      },
      {
        id: 's2', title: 'Wearable Health Monitoring',
        content: 'Perangkat wearable (smartwatch, fitness tracker, CGM) semakin banyak digunakan pasien untuk memantau kesehatan mereka.\n\n**Perangkat yang perlu diketahui perawat:**\n- **Smartwatch** (Apple Watch, Galaxy Watch): ECG, SpO2, HR, deteksi jatuh\n- **Continuous Glucose Monitor (CGM)**: monitoring glukosa real-time untuk diabetes\n- **Blood Pressure Monitor**: alat tensi digital yang terkoneksi smartphone\n- **Pulse Oximeter**: oximeter portabel Bluetooth\n- **Sleep Tracker**: analisis kualitas tidur\n\n**Implikasi untuk keperawatan:**\n- Pasien datang dengan data wearable — perawat harus bisa menginterpretasikan\n- Data wearable bisa melengkapi asesmen keperawatan\n- CAVEAT: data wearable bukan pengganti alat medis tersertifikasi',
        keyPoints: ['Data wearable melengkapi (bukan menggantikan) asesmen klinis', 'Perawat harus bisa menginterpretasikan data dari perangkat pasien', 'Validasi data wearable dengan alat medis standar jika diperlukan'],
        tips: ['Tanyakan kepada pasien: "Apakah Anda menggunakan perangkat kesehatan digital?" sebagai bagian dari asesmen'],
      },
      {
        id: 's3', title: 'EHR/EMR dan Interoperabilitas',
        content: 'Electronic Health Record (EHR) dan Electronic Medical Record (EMR) adalah tulang punggung sistem informasi rumah sakit modern.\n\n**Perbedaan EMR vs EHR:**\n- EMR: catatan digital di SATU fasilitas kesehatan\n- EHR: catatan yang bisa DIBAGI antar fasilitas (interoperable)\n\n**Sistem yang digunakan di Indonesia:**\n- SIMRS (Sistem Informasi Manajemen RS) — wajib untuk semua RS\n- SATUSEHAT (platform integrasi data kesehatan nasional KEMENKES)\n- HL7 FHIR — standar interoperabilitas data kesehatan internasional\n\n**Kompetensi perawat terkait EHR:**\n1. Input data asesmen keperawatan secara akurat dan tepat waktu\n2. Membaca dan menginterpretasi data dari departemen lain\n3. Menggunakan fitur clinical decision support\n4. Memahami workflow digital dalam proses keperawatan',
        keyPoints: ['SATUSEHAT adalah upaya Indonesia untuk interoperabilitas data kesehatan nasional', 'Dokumentasi digital harus akurat, tepat waktu, dan lengkap', 'Perawat adalah pengguna utama EHR — kompetensi digital essential'],
        tips: ['Ikuti pelatihan SIMRS/EHR yang disediakan RS Anda untuk memaksimalkan efisiensi dokumentasi'],
      },
    ],
    quiz: [
      {
        id: 'q1', scenario: 'Seorang pasien diabetes menunjukkan data CGM (Continuous Glucose Monitor) di smartphone-nya yang menunjukkan pola hipoglikemia nokturnal berulang.',
        question: 'Tindakan keperawatan yang paling tepat:',
        options: [
          { id: 'a', text: 'Abaikan karena data dari perangkat consumer, bukan alat medis RS' },
          { id: 'b', text: 'Catat temuan dalam asesmen, validasi dengan GDS, konsultasikan ke dokter untuk evaluasi terapi insulin, dan edukasi pasien tentang manajemen hipoglikemia' },
          { id: 'c', text: 'Minta pasien untuk berhenti menggunakan CGM' },
          { id: 'd', text: 'Langsung ubah dosis insulin tanpa konsultasi dokter' },
        ],
        correctAnswer: 'b', explanation: 'Data wearable adalah informasi tambahan yang berharga. Validasi dengan alat medis standar, gunakan dalam asesmen komprehensif, dan koordinasikan dengan tim kesehatan.', category: 'tools'
      },
      {
        id: 'q2', question: 'SATUSEHAT adalah platform yang dikembangkan KEMENKES RI untuk:', scenario: '',
        options: [
          { id: 'a', text: 'Menjual obat secara online' },
          { id: 'b', text: 'Mengintegrasikan data kesehatan dari berbagai fasilitas kesehatan di Indonesia agar terhubung dan interoperable' },
          { id: 'c', text: 'Menggantikan perawat dengan robot' },
          { id: 'd', text: 'Platform media sosial untuk tenaga kesehatan' },
        ],
        correctAnswer: 'b', explanation: 'SATUSEHAT adalah ekosistem integrasi data kesehatan nasional Indonesia, memungkinkan pertukaran data antar fasilitas kesehatan secara aman dan terstandar menggunakan HL7 FHIR.', category: 'systems'
      },
      {
        id: 'q3', scenario: 'Seorang lansia di daerah terpencil perlu follow-up setelah rawat inap, tapi jaraknya 100 km dari RS terdekat.',
        question: 'Solusi digital health yang paling sesuai:',
        options: [
          { id: 'a', text: 'Suruh pasien datang ke RS saja meskipun jauh' },
          { id: 'b', text: 'Telehealth nursing: jadwalkan video call follow-up, berikan edukasi remote, monitor vital signs via perangkat yang diberikan, dan koordinasi dengan Puskesmas terdekat' },
          { id: 'c', text: 'Kirim obat via kurir saja tanpa follow-up' },
          { id: 'd', text: 'Telehealth tidak cocok untuk lansia' },
        ],
        correctAnswer: 'b', explanation: 'Telehealth nursing adalah solusi ideal untuk pasien di daerah terpencil. Kombinasi video call, remote monitoring, dan koordinasi dengan faskes primer meningkatkan akses dan kontinuitas perawatan.', category: 'telehealth'
      },
      {
        id: 'q4', question: 'Dalam dokumentasi keperawatan di sistem EMR/SIMRS, prinsip utama yang harus diperhatikan:', scenario: '',
        options: [
          { id: 'a', text: 'Tulis sesingkat mungkin agar cepat' },
          { id: 'b', text: 'Akurat, tepat waktu, lengkap, dan objektif — menggunakan terminologi standar keperawatan' },
          { id: 'c', text: 'Copy-paste dari catatan sebelumnya untuk efisiensi' },
          { id: 'd', text: 'Boleh didokumentasikan kapan saja, tidak harus segera' },
        ],
        correctAnswer: 'b', explanation: 'Dokumentasi adalah aspek legal dan klinis penting. Prinsip: akurat (sesuai fakta), tepat waktu (real-time), lengkap (semua aspek tercatat), objektif (data, bukan opini), dan menggunakan terminologi standar.', category: 'documentation'
      },
      {
        id: 'q5', scenario: 'Pasien Anda menggunakan Apple Watch yang mendeteksi "irregular heart rhythm notification". Pasien panik dan bertanya apakah dia terkena serangan jantung.',
        question: 'Respons terbaik sebagai perawat:',
        options: [
          { id: 'a', text: '"Apple Watch bukan alat medis, abaikan saja"' },
          { id: 'b', text: '"Fitur ini bisa mendeteksi kemungkinan aritmia. Ini bukan diagnosis, tapi perlu dievaluasi lebih lanjut. Saya sarankan melakukan EKG formal dan konsultasi ke dokter untuk memastikan."' },
          { id: 'c', text: '"Anda harus langsung ke IGD sekarang!"' },
          { id: 'd', text: '"Lepas saja smartwatch-nya, malah bikin cemas"' },
        ],
        correctAnswer: 'b', explanation: 'Respons yang edukatif dan menenangkan: akui kemampuan perangkat, jelaskan limitasinya, dan arahkan ke evaluasi medis formal. Jangan dismiss dan jangan over-react.', category: 'tools'
      },
    ],
  },
  {
    id: 'dc-05',
    title: 'Evidence-Based Practice (EBP)',
    icon: '📊',
    color: 'from-cyan-500 to-teal-500',
    description: 'Metodologi pencarian, telaah kritis, dan penerapan hasil penelitian ilmiah terbaru dalam asuhan keperawatan.',
    estimatedTime: 15,
    sections: [
      {
        id: 's1', title: 'Pengantar Evidence-Based Practice',
        content: 'Evidence-Based Practice (EBP) adalah pendekatan berbasis bukti ilmiah untuk mengambil keputusan klinis guna memberikan asuhan keperawatan terbaik. EBP memadukan tiga komponen utama: (1) bukti ilmiah eksternal terbaik (hasil riset), (2) keahlian klinis perawat, dan (3) nilai serta preferensi pasien.\n\nPenerapan EBP di rumah sakit terbukti meningkatkan patient safety, mempersingkat masa rawat inap (Length of Stay), dan mengoptimalkan biaya perawatan.',
        keyPoints: ['EBP memadukan riset, keahlian klinis, dan nilai pasien', 'Meningkatkan patient safety secara signifikan', 'Menjadi standar akreditasi rumah sakit modern'],
        tips: ['Selalu tanyakan "Apakah tindakan ini memiliki landasan ilmiah terbaru?" saat melakukan asuhan']
      },
      {
        id: 's2', title: 'Metode Pencarian Jurnal (PICO/PIO)',
        content: 'Langkah pertama EBP adalah memformulasikan pertanyaan klinis menggunakan metode PICO:\n- **P**atient / Population: Karakteristik pasien/kasus.\n- **I**ntervention: Tindakan atau terapi yang diuji.\n- **C**omparison: Tindakan alternatif atau standar saat ini.\n- **O**utcome: Hasil yang ingin dicapai.\n\nContoh: "Apakah posisi semi-fowler (I) dibandingkan posisi fowler (C) lebih efektif meningkatkan saturasi oksigen (O) pada pasien asma dewasa (P)?"\n\nSetelah memformulasikan PICO, gunakan database ilmiah seperti PubMed, ScienceDirect, atau Google Scholar dengan boolean operators (AND, OR, NOT) untuk mencari artikel relevan.',
        keyPoints: ['PICO mempermudah pencarian artikel ilmiah', 'Gunakan boolean operators untuk pencarian presisi', 'Pilih artikel dengan publikasi maksimal 5 tahun terakhir'],
        tips: ['Gunakan fitur "Advanced Search" di PubMed untuk memfilter artikel gratis full-text']
      }
    ],
    quiz: [
      {
        id: 'q1', scenario: 'Seorang pasien bertanya mengapa posisinya diatur miring kanan setelah operasi, padahal di internet dia membaca posisi telentang adalah yang terbaik.',
        question: 'Bagaimana perawat merespons menggunakan prinsip EBP?',
        options: [
          { id: 'a', text: 'Mengatakan bahwa aturan RS mengharuskan miring kanan.' },
          { id: 'b', text: 'Menjelaskan bukti ilmiah terbaru bahwa posisi miring kanan mempercepat pengosongan lambung dan mencegah aspirasi pasca anestesi.' },
          { id: 'c', text: 'Meminta pasien mengikuti saran internet jika dia mau.' },
          { id: 'd', text: 'Menghubungi dokter untuk mengubah instruksi.' }
        ],
        correctAnswer: 'b', explanation: 'EBP mengharuskan perawat memberikan penjelasan berbasis bukti ilmiah terbaru dengan cara yang dapat dipahami pasien untuk mendukung kepatuhan terapi.', category: 'ebp'
      }
    ]
  },
  {
    id: 'dc-06',
    title: 'Electronic Medical Record (EMR)',
    icon: '💻',
    color: 'from-rose-500 to-red-500',
    description: 'Pengenalan sistem dokumentasi rekam medis elektronik dan simulasi input asuhan keperawatan secara digital.',
    estimatedTime: 10,
    sections: [
      {
        id: 's1', title: 'Pengenalan Rekam Medis Elektronik (RME)',
        content: 'Rekam Medis Elektronik (RME) atau Electronic Medical Record adalah versi digital dari rekam medis kertas pasien. RME menyimpan riwayat medis, diagnosis, obat, rencana perawatan, tanggal imunisasi, alergi, dan hasil laboratorium.\n\nSesuai Peraturan Menteri Kesehatan No. 24 Tahun 2022, seluruh fasilitas pelayanan kesehatan di Indonesia diwajibkan menyelenggarakan Rekam Medis Elektronik paling lambat Desember 2023. RME meminimalisir kesalahan tulisan tangan dan mempercepat akses data.',
        keyPoints: ['RME diwajibkan oleh Kemenkes RI mulai akhir 2023', 'Meningkatkan akurasi dan keterbacaan catatan klinis', 'Mengurangi medication error akibat salah baca resep'],
        tips: ['Pastikan selalu memeriksa double identity sebelum menginput data ke RME']
      }
    ],
    quiz: [
      {
        id: 'q1', scenario: 'Saat mendokumentasikan asuhan keperawatan di RME, Anda menyadari salah mengklik nama pasien dan menginput data ke rekam medis pasien lain.',
        question: 'Tindakan apa yang harus segera dilakukan?',
        options: [
          { id: 'a', text: 'Membiarkannya saja karena datanya mirip.' },
          { id: 'b', text: 'Menghapus data tersebut secara manual dan menginput ulang di pasien yang benar, serta melaporkan insiden ke tim IT/Super admin RME untuk koreksi log.' },
          { id: 'c', text: 'Mengcopy-paste data tersebut ke pasien yang benar tanpa menghapus kesalahan.' },
          { id: 'd', text: 'Membuat akun baru untuk menutupi kesalahan.' }
        ],
        correctAnswer: 'b', explanation: 'Kesalahan input pada RME harus segera dikoreksi secara resmi melalui sistem audit log agar tidak memicu kesalahan klinis pada pasien lain.', category: 'emr'
      }
    ]
  },
  {
    id: 'dc-07',
    title: 'SIMRS (Sistem Informasi RS)',
    icon: '🏥',
    color: 'from-blue-600 to-indigo-600',
    description: 'Pahami alur informasi klinis terintegrasi di rumah sakit, mulai dari admisi, asuhan, farmasi, hingga billing.',
    estimatedTime: 12,
    sections: [
      {
        id: 's1', title: 'Apa itu SIMRS?',
        content: 'Sistem Informasi Manajemen Rumah Sakit (SIMRS) adalah sistem komputerisasi terintegrasi yang memproses dan mengintegrasikan seluruh alur layanan rumah sakit. Alur ini mencakup pendaftaran (admisi), pelayanan klinis (dokter & perawat), penunjang (laboratorium & radiologi), farmasi (apotek), hingga administrasi keuangan (billing).\n\nPerawat berinteraksi dengan SIMRS untuk melakukan order laboratorium, verifikasi resep obat dari farmasi, dan melihat tagihan pasien untuk kepulangan.',
        keyPoints: ['SIMRS mengintegrasikan layanan medis dan administrasi', 'Mempersingkat waktu tunggu pasien di rumah sakit', 'Memfasilitasi kolaborasi interprofesional secara real-time'],
        tips: ['Selalu konfirmasi status order laboratorium di SIMRS jika hasil belum keluar']
      }
    ],
    quiz: [
      {
        id: 'q1', scenario: 'Dokter memberikan instruksi obat baru secara lisan saat visite, tetapi belum menginputkannya ke SIMRS.',
        question: 'Sebagai perawat, apa tindakan yang paling tepat?',
        options: [
          { id: 'a', text: 'Langsung meminta obat ke farmasi secara manual.' },
          { id: 'b', text: 'Meminta dokter untuk menginput instruksi ke SIMRS terlebih dahulu, atau menulis instruksi lisan di SIMRS dan meminta konfirmasi tertulis dokter (readback) sesuai SOP.' },
          { id: 'c', text: 'Mengabaikan instruksi tersebut sampai dokter mengingatnya sendiri.' },
          { id: 'd', text: 'Memberikan obat dari stok darurat ruangan.' }
        ],
        correctAnswer: 'b', explanation: 'Semua instruksi medis harus terdokumentasi secara elektronik di SIMRS sebelum dilaksanakan untuk menjaga keselamatan pasien (patient safety) dan akuntabilitas hukum.', category: 'simrs'
      }
    ]
  },
  {
    id: 'dc-08',
    title: 'Etika Digital Professionalism',
    icon: '🌟',
    color: 'from-amber-600 to-pink-500',
    description: 'Etika keperawatan di dunia digital, komunikasi media sosial, dan menjaga reputasi profesional ners.',
    estimatedTime: 10,
    sections: [
      {
        id: 's1', title: 'Etika Digital & Media Sosial Perawat',
        content: 'Sebagai tenaga kesehatan profesional, perawat terikat oleh kode etik baik di dunia nyata maupun dunia maya. Media sosial menawarkan sarana edukasi yang luas, tetapi juga menyimpan risiko pelanggaran privasi pasien.\n\nPrinsip utama digital professionalism:\n1. JANGAN pernah memposting foto pasien atau area klinis yang memperlihatkan identitas pasien.\n2. Jangan curhat mengenai kelelahan kerja atau perilaku pasien di media sosial.\n3. Berikan informasi edukasi yang akurat dan berbasis bukti ilmiah.\n4. Jaga batasan profesional (professional boundary) dengan pasien di media sosial.',
        keyPoints: ['Professional boundary tetap berlaku di media sosial', 'Melindungi kerahasiaan pasien adalah harga mati', 'Jadikan media sosial wadah edukasi kesehatan positif'],
        tips: ['Hindari berteman di media sosial pribadi dengan pasien yang sedang dirawat aktif']
      }
    ],
    quiz: [
      {
        id: 'q1', scenario: 'Anda merasa sangat lelah setelah shift malam yang sibuk dan ingin memposting foto selfie di nurse station dengan caption curhat: "Pasien malam ini rewel banget, bikin pusing!". Di latar belakang tampak papan nama pasien.',
        question: 'Bagaimana seharusnya Anda bersikap?',
        options: [
          { id: 'a', text: 'Mempostingnya karena itu hak pribadi untuk mengekspresikan diri.' },
          { id: 'b', text: 'Mengurungkan niat tersebut karena melanggar etika profesional, mengekspos beban kerja RS, dan tidak sengaja memperlihatkan identitas pasien di latar belakang.' },
          { id: 'c', text: 'Memposting dengan memburamkan (blur) nama pasien saja.' },
          { id: 'd', text: 'Mengirimkan foto tersebut ke grup WhatsApp keluarga.' }
        ],
        correctAnswer: 'b', explanation: 'Memposting keluhan tentang pasien atau foto area klinis dengan identitas pasien (bahkan di latar belakang) melanggar kode etik kerahasiaan pasien dan merusak citra profesional keperawatan.', category: 'ethics'
      }
    ]
  }
];

export default modules;
