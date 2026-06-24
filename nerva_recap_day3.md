# 🏥 NERVA — Laporan Recap Pengembangan Menyeluruh (Fase 0 s.d. Fase 9)

Dokumen ini menyajikan rekapitulasi teknis dan fungsional secara komprehensif mengenai seluruh tahapan pengembangan aplikasi **NERVA** (Nursing Education & Responsive Virtual Application) dari awal pembangunan (**Fase 0**) hingga audit stabilitas (**Fase 9**).

---

## 🏗️ Peta Arsitektur Utama Sistem NERVA

NERVA dibangun di atas arsitektur hibrida modern yang menggabungkan:
1. **Frontend**: React + Vite + TailwindCSS + Zustand + Framer Motion (Dark Glassmorphism Theme).
2. **Backend**: Node.js Express Server + SQLite (skema relational persisten).
3. **Intelligence Layer**: Gemini Pro & Flash (hibrida online/lokal fallback).
4. **Trust Layer**: Simulasi Blockchain Ledger & Verifikasi Tanda Tangan Konsensus Node.

---

## 🚀 Detail Rincian Progress Pengembangan per Fase

### 🔴 Fase 0: Penyelarasan Branding & Perbaikan Kritis
Fase inisiasi untuk merapikan seluruh ketidaksinkronan nama, file, serta struktur gaya antarmuka agar konsisten dengan identitas aplikasi NERVA.
* **Branding Refactoring**: Melakukan pencarian menyeluruh dan penyelarasan istilah agar semua halaman menggunakan nama brand **NERVA**, **Nerix** (AI Assistant), serta terminologi keperawatan yang terstandar.
* **CSS & Layout Alignment**: Menyeragamkan palet warna gelap premium, border glassmorphic, dan font agar layout responsif dan konsisten.

---

### 📚 Fase 1: Smart Clinical Library & Persiapan Backend
Fase ini mengintegrasikan repositori pengetahuan keperawatan dan mempersiapkan pondasi data relasional di server lokal.
* **Dynamic Material Store**: Menghubungkan library materi ke Zustand `useMateriStore` agar penambahan SOP bersifat dinamis dan persisten di browser.
* **Evidence-Based Badges**: Menampilkan lencana tingkat keandalan bukti klinis (misal: *🏆 Level Ia*, *🥈 Level II*) pada setiap kartu modul.
* **SOP Checklist Persistence**: Logika penandaan langkah prosedur keperawatan dihubungkan ke `useProgressStore` (`sopProgress`), sehingga persentase kemajuan tetap tersimpan aman meskipun browser ditutup.
* **Ask Nerix (Semantic Search)**: Mesin pencarian cerdas berbasis kecerdasan buatan. Menggunakan kata kunci/keluhan untuk merekomendasikan SOP keperawatan yang relevan secara semantik, lengkap dengan respons fallback lokal.
* **Node.js Express Server & SQLite**:
  * Merancang schema database SQLite ([db.js](file:///c:/Uner/Lomba/LIDM/Prototipe/nerva/server/db.js)) untuk menyimpan data `users`, `materials`, `ndc_modules`, `progress`, dan `sessions`.
  * Membuat skrip seeder ([seed.js](file:///c:/Uner/Lomba/LIDM/Prototipe/nerva/server/seed.js)) berisi akun mahasiswa bawaan (`m001` - Alya Ramadhani), dosen (`d001` - Handoko Wibowo), serta konten edukasi awal.

---

### ⚡ Fase 2: Restrukturisasi N-SMART — Adaptive Clinical Case Training
Restrukturisasi modul skenario klinis mandiri agar responsif terhadap level keahlian dan rekomendasi personal pasca-pelatihan.
* **Dynamic Case Store (`caseStore.js`)**: Zustand store terintegrasi local persistence untuk merekam daftar skenario aktif, status pengerjaan (`selesai: true`), dan waktu pengerjaan.
* **AI-Generated Clinical Cases**: 
  * Integrasi Gemini API untuk merancang skenario klinis acak (Nama, Keluhan Utama, TTV, hingga Alur Keputusan) berdasarkan Kategori (Kedaruratan, Bedah, Anak) dan Kesulitan (Mudah, Sedang, Sulit).
  * **Offline Fallback**: Skenario cadangan *"Penanganan Trauma Dada Akselerasi"* otomatis termuat jika kunci API AI tidak diset.
* **AI Clinical Feedback**: Halaman [NSmartFeedback.jsx](file:///c:/Uner/Lomba/LIDM/Prototipe/nerva/src/pages/Dashboard/Mahasiswa/NSmartFeedback.jsx) memanggil model Gemini untuk memberikan kritik klinis, alasan logis keputusan tepat/kurang tepat, dan saran belajar personal.
* **Adaptive Learning Recommendation**: 
  * Skor $< 70\%$: Sistem memberikan rekomendasi link tautan materi SOP spesifik di N-LABS.
  * Skor $\ge 70\%$: Mengarahkan siswa untuk mencoba tantangan kecepatan N-RUSH atau kasus tingkat Sulit.

---

### 🔥 Fase 3: Upgrade N-RUSH — Triage Tagging (ACSE)
Mengembangkan simulator ruang gawat darurat (Emergency Room) interaktif yang menuntut kecepatan dan ketepatan pemilahan korban (Triase).
* **Conditional Triage Status**: Pasien baru di-inisialisasi dengan status triase `'pending'`.
* **Anti-Cheat Priority Hiding**: Menyembunyikan warna prioritas triase asli pada `PatientCard.jsx` dengan label `"❔ BELUM DITRIASE"` berwarna abu-abu netral agar jawaban tidak bocor sebelum dinilai.
* **START Triage Tagging Panel**: Saat memilih pasien pending, monitor vital dan menu tindakan dikunci dan diganti dengan Panel Triase (berisi data Respirasi/RR, Status Mental/GCS, Nadi/Perfusi/HR, dan tanda fisik).
* **Validasi Label Triase**: Siswa menilai korban ke dalam kategori MERAH, KUNING, HIJAU, atau HITAM. Menjawab dengan benar memberikan bonus +20 skor.
* **Protokol Korban Meninggal (Tn. Rudi - Level 3)**: Simulasi bencana dengan korban status GCS 3 dan henti napas/nadi (HITAM). Melakukan CPR pada korban hitam akan memicu feedback khusus tentang prioritas efisiensi sumber daya medis bencana.

---

### 🔗 Fase 4: Upgrade N-SYNC — Collaborative Simulation & ACSA
Pengembangan fitur kolaborasi simulasi tim medis interdisipliner dengan pencatatan sensorik manekin otomatis.
* **Automated Clinical Skill Assessment (ACSA)**: Panel visualisasi hasil sensor manekin virtual meliputi:
  * Kedalaman & laju kompresi dada (CPR).
  * Kecepatan shock defibrilasi (Code Blue).
  * Imobilisasi serviks & resusitasi cairan kristaloid (Trauma).
  * Kepatuhan Hour-1 Bundle & titrasi vasopressor (Sepsis).
* **Closed-loop Communication & Patient Safety Index**: Evaluasi performa komunikasi operan verbal antardokter, perawat, dan apoteker.
* **Gemini AI Collaborative Debriefing**: Log keputusan seluruh peran dianalisis oleh AI Nerix untuk memberikan debriefing tim terstruktur.

---

### 📊 Fase 5: Upgrade N-TRACK — Competency Analytics Lengkap
Menghubungkan visualisasi data performa mahasiswa secara terpusat antara portal mahasiswa dan pemantauan dosen.
* **Dynamic Radar Chart**: Menghubungkan radar chart kompetensi nasional mahasiswa langsung ke live store `useGradeStore.competencyScores`.
* **Home Dosen Sync**: Halaman utama portal dosen mengagregasi total nilai rata-rata kelas, tingkat keaktifan fitur, serta menampilkan log aktivitas pengerjaan mahasiswa teratas secara real-time.
* **Dosen Monitoring Kelas**: Membuka detil mahasiswa (`DetailMahasiswa.jsx`) untuk Alya Ramadhani (`m001`) akan memetakan radar chart, progress per fitur, dan riwayat aktivitas dinamis langsung dari Zustand stores mahasiswa.

---

### 🎓 Fase 6: Upgrade N-GRADE — Competency Recognition
Membangun portal kelulusan resmi mahasiswa dengan otentikasi digital berbasis blockchain.
* **Premium Gold-Border Certificate**: Modal sertifikat interaktif berlatar gelap mewah dengan border emas untuk mahasiswa yang kompeten (semua area radar $\ge 70$).
* **Canvas QR-Code Generator**: Canvas HTML5 merander kode QR penanda keaslian sertifikat secara dinamis yang disisipkan ke dalam UI dan dokumen unduhan.
* **jsPDF Landscape Export**: Tombol unduh PDF menghasilkan file sertifikat berkualitas tinggi lengkap dengan tanda tangan digital, stampel, dan hash ledger transaksi.
* **Mock Blockchain Ledger Simulator**: Tab rincian transaksi blockchain menampilkan:
  * Block hash transaksi SHA-256 (`0x7a83d2...`).
  * Smart Contract Address dan konsumsi Gas Fee.
  * Consensus Nodes Signatures (Validator Universitas Airlangga, AIPNI, NERVA Core).

---

### 🏫 Fase 7: Upgrade Dashboard Dosen
Peningkatan portal dosen untuk memantau, mendeteksi kelemahan kelas, dan melakukan intervensi edukasi terarah.
* **Feature Usage Charts Sync**: Penghitungan `featureUsageData` di `HomeDosen.jsx` dihitung secara dinamis dari agregasi total log pengerjaan modul (`riwayatSesi`) seluruh mahasiswa kelas.
* **Auto-Intervention Remedial Engine**: Sistem memindai rata-rata kompetensi kelas. Jika nilai rata-rata kelas di area tertentu di bawah $75\%$, sistem memunculkan kartu rekomendasi rujukan materi keperawatan.
* **Kirim Tugas Remedial Massal**: Tombol kirim tugas remedial massal dengan konfirmasi notifikasi *toast* sukses.
* **Ekspor PDF Rekap Kelulusan Kelas**: Tombol ekspor laporan kelas lanskap yang mengelompokkan mahasiswa lulus vs mahasiswa perlu remedial.

---

### 🔌 Fase 8: Upgrade AI System — Hybrid Intelligence
Penyempurnaan infrastruktur AI NERVA agar lebih fleksibel, transparan, dan dapat dikonfigurasi langsung oleh pengguna.
* **Dynamic In-App API Config**: Layanan `aiService.js` diperbarui agar memuat Gemini API Key (`VITE_GEMINI_API_KEY`) dan pilihan model (`gemini-2.0-flash` atau `gemini-1.5-pro`) langsung dari `LocalStorage`.
* **AISettingsWidget Component**: Floating button dan modal pengaturan AI melayang yang disematkan secara global di `App.jsx` untuk memudahkan penyetelan API Key.
* **Reactive AI Status Pill Indicator**: Indikator pill di `Topbar.jsx` untuk menampilkan status status AI secara real-time (`AI Online` hijau berkedip atau `AI Local Mode` kuning) menggunakan custom event emitter tanpa penyegaran browser.

---

### 🛡️ Fase 9: Audit Stabilitas & Perbaikan Sistem
Audit keamanan menyeluruh untuk mengeliminasi potensi crash runtime dan inkonsistensi data.
* **Fix `NSyncSimulasi.jsx` ReferenceError (TDZ)**:
  * **Masalah**: `useEffect` memicu pemrosesan data debrifing AI saat variabel penampung `score` belum siap dibaca compiler, memicu crash.
  * **Solusi**: Memindahkan penanganan pencatatan sesi dan pemanggilan AI Debrief langsung ke callback `finishSimulation()`. Pemicu `useEffect(phase)` dihapus sepenuhnya, menghindari peringatan React Hook dependency.
* **Zustand Store Null-Guards**:
  * **Masalah**: Kesalahan pembacaan data `TypeError: Cannot read properties of undefined` jika browser pengguna memiliki data penyimpanan lokal kosong atau usang.
  * **Solusi**: Menambahkan pertahanan fallback objek `{}` dan nilai default `0` di 6 file utama dashboard mahasiswa dan dosen (`HomeDosen.jsx`, `DetailMahasiswa.jsx`, `NTrackDosenGrade.jsx`, `NTrack.jsx`, `NGrade.jsx`, `NGradeHasil.jsx`).
* **Verifikasi Kompilasi**: Build produksi berjalan sukses tanpa error dengan hasil `built in 21.18s` (`npm run build`).

---

## 📊 Statistik & Status Kemajuan Proyek (Fase 0 - Fase 9)

| Fase | Fitur Utama | Status | Folder/Berkas Utama |
| :--- | :--- | :--- | :--- |
| **Fase 0** | Penyelarasan Branding & CSS | `COMPLETED` | `src/index.css`, `src/App.jsx` |
| **Fase 1** | Smart Clinical Library, SQLite & Server | `COMPLETED` | `server/db.js`, `server/seed.js`, `src/store/materiStore.js` |
| **Fase 2** | N-SMART Adaptive Case Training & AI Case | `COMPLETED` | `src/store/caseStore.js`, `src/pages/Dashboard/Mahasiswa/NSmartFeedback.jsx` |
| **Fase 3** | N-RUSH START Triage Tagging Panel | `COMPLETED` | `src/pages/Dashboard/Mahasiswa/NRushGame.jsx`, `src/components/shared/PatientCard.jsx` |
| **Fase 4** | N-SYNC ACSA & AI Tim Debriefing | `COMPLETED` | `src/pages/Dashboard/Mahasiswa/NSyncSimulasi.jsx` (Refactored) |
| **Fase 5** | N-TRACK Sync Radar & Monitoring Dosen | `COMPLETED` | `src/pages/Dashboard/Dosen/HomeDosen.jsx`, `src/pages/Dashboard/Dosen/DetailMahasiswa.jsx` |
| **Fase 6** | N-GRADE Gold Certificate & Blockchain Ledger | `COMPLETED` | `src/components/shared/CertificateModal.jsx`, `src/pages/Dashboard/Mahasiswa/NGrade.jsx` |
| **Fase 7** | Dashboard Dosen Upgrade & Auto-Remedial | `COMPLETED` | `src/pages/Dashboard/Dosen/HomeDosen.jsx`, `src/pages/Dashboard/Dosen/NTrackDosenGrade.jsx` |
| **Fase 8** | AI Settings Widget & Status Indicator Pill | `COMPLETED` | `src/components/ai/AISettingsWidget.jsx`, `src/components/layout/Topbar.jsx` |
| **Fase 9** | Audit Stabilitas, Null-Guards & Build Check | `COMPLETED` | `src/pages/Dashboard/Mahasiswa/NSyncSimulasi.jsx` (Refactored) |
