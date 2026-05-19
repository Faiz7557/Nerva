# 🏥 NERVA Platform — Recap Lengkap Day 1

> **Nursing Emergency and Reasoning Virtual Academy**
> Platform pembelajaran klinis terintegrasi untuk mahasiswa keperawatan Indonesia
> 
> 📅 Tanggal: 17 Mei 2026 | 🕐 Dibuat jam: ~12:00 WIB — Selesai jam: ~15:40 WIB

---

## 📊 Project Overview

| Metric | Value |
|--------|-------|
| **Total Files** | 50 source files |
| **Total Size** | ~320.6 KB source code |
| **Framework** | React 18 + Vite 8 |
| **Styling** | Tailwind CSS 3 (custom NERVA palette) |
| **State Management** | Zustand 5 + persist middleware |
| **Animation** | Framer Motion |
| **Routing** | React Router v6 (role-based) |
| **Charts** | Recharts + Custom SVG Radar |
| **PDF Export** | jsPDF + jspdf-autotable |
| **Effects** | canvas-confetti (achievement celebration) |
| **Notification** | react-hot-toast |
| **Deployment** | Vercel-ready (vercel.json) |

---

## 🏗️ Arsitektur Aplikasi

```mermaid
graph TB
    subgraph "Frontend - React + Vite"
        LP["🌐 Landing Page"]
        AUTH["🔐 Auth (Login/Register)"]
        
        subgraph "Dashboard Mahasiswa"
            HM["🏠 Home"]
            NL["📚 N-Labs"]
            NP["🗺️ N-Path"]
            NS["⚡ N-Smart"]
            NY["🔗 N-Sync"]
            NC["🏥 N-Case"]
            NR["🔥 N-Rush"]
            NSE["🧠 N-Sense"]
            NT["📊 N-Track"]
            PR["👤 Profil"]
        end
        
        subgraph "Dashboard Dosen"
            HD["🏠 Home Dosen"]
            NTD["📊 N-Track Dosen"]
            DM["👨‍🎓 Detail Mahasiswa"]
            PRD["👤 Profil Dosen"]
        end
    end
    
    subgraph "State Layer - Zustand"
        AS["authStore"]
        PS["progressStore"]
        GS["gameStore"]
        GFS["gamificationStore"]
        NOS["notificationStore"]
    end

    LP --> AUTH
    AUTH --> HM
    AUTH --> HD
    HM --> NL & NP & NS & NY & NC & NR & NSE & NT & PR
    HD --> NTD & DM & PRD
    HM --- AS & PS & GFS
    NC --- GS
    NR --- GS
```

---

## 📁 File Inventory Lengkap

### Root Config
| File | Ukuran | Fungsi |
|------|--------|--------|
| `index.html` | SEO-optimized | Entry HTML dengan meta tags NERVA |
| `tailwind.config.js` | Custom palette | Navy, Royal, Teal, Cyan, shadows, radius |
| `vercel.json` | SPA rewrite | Client-side routing support |
| `vite.config.js` | Default | Vite React plugin |

### 📂 `src/` — 50 Source Files

#### 🎨 Core (3 files)
| File | Size | Deskripsi |
|------|------|-----------|
| `main.jsx` | 229B | Entry point React |
| `App.jsx` | 4.5KB | Router config — 20+ routes, role-based protection |
| `index.css` | 3.6KB | Tailwind directives + custom utilities + mobile responsive |

#### 📦 Store — State Management (5 files)
| File | Size | Deskripsi |
|------|------|-----------|
| `authStore.js` | 973B | Login/logout state, user data, persist |
| `progressStore.js` | 1.3KB | Feature unlock, progress %, bookmarks, last session data |
| `gameStore.js` | 10.5KB | N-Rush game engine — patients, actions, triage, clinical validation, scoring |
| `gamificationStore.js` | 4.9KB | XP system, 6 levels, 9 badges, leaderboard, XP history, stat tracking |
| `notificationStore.js` | 2.0KB | Notifications queue, read/unread, addNotification, max 20 |

#### 🧩 Components — Shared (8 files)
| File | Size | Deskripsi |
|------|------|-----------|
| `Sidebar.jsx` | 6.2KB | Dark sidebar with nav links, XP bar, lock indicators, role-based menus |
| `Topbar.jsx` | 6.7KB | Breadcrumb, notification dropdown (bell + count badge), user avatar |
| `FeatureCard.jsx` | 1.7KB | Card with lock state, progress bar, hover animations |
| `StatCard.jsx` | 1.5KB | Gradient icon, trend indicator (naik/turun/stabil), value |
| `ProgressBar.jsx` | 1.1KB | Configurable size (sm/md/lg), color, label |
| `Badge.jsx` | 424B | Color-coded status badge (merah/kuning/hijau/biru) |
| `EmptyState.jsx` | 572B | Icon + title + description + optional action button |
| `LoadingSpinner.jsx` | 483B | Dual-ring animated spinner |

#### 🧩 Components — Layout (2 files)
| File | Size | Deskripsi |
|------|------|-----------|
| `DashboardLayout.jsx` | 2.7KB | Sidebar + Topbar + AnimatePresence page transitions + mobile bottom nav |
| `AuthLayout.jsx` | 2.4KB | Split-screen: branded left panel + form right panel |

#### 🌐 Pages — Public (3 files)
| File | Size | Deskripsi |
|------|------|-----------|
| `LandingPage.jsx` | 21.4KB | Hero, problems, features, learning path, mascots (Nerix 🐬 + Vayra 🦈), animated stats counter, testimonials, CTA, footer |
| `LoginPage.jsx` | 3.8KB | Email/password + Demo Mahasiswa/Dosen quick-login |
| `RegisterPage.jsx` | 5.3KB | Full form: nama, NIM/NIP, email, password, institusi, role selection |

#### 👨‍🎓 Pages — Mahasiswa (15 files)
| File | Size | Deskripsi |
|------|------|-----------|
| `HomeMahasiswa.jsx` | 11.0KB | Greeting, progress overview, learning path, stat cards, leaderboard, badge gallery |
| `NLabs.jsx` | 5.1KB | Search, kategori filter, material cards, bookmark toggle + toast |
| `NLabsDetail.jsx` | 6.5KB | Algorithm visualization, key points, references, bookmark + XP (10 XP) |
| `NPath.jsx` | 2.7KB | SOP listing with difficulty badges, star ratings, estimated time |
| `NPathDetail.jsx` | 6.8KB | Step-by-step interactive checklist, warning boxes, progress + XP (20 XP) |
| `NSmart.jsx` | 2.3KB | Simulation listing — 2 cards: Injeksi IM + Pemasangan Infus |
| `NSmartSimulasi.jsx` | 22.9KB | **2 interactive sims**: SVG hotspot IM injection + 5-step IV infusion quiz + XP (30 × skor%) |
| `NSync.jsx` | 7.8KB | Hybrid simulation blueprint — architecture diagram, components, modal |
| `NCase.jsx` | 3.4KB | Case listing — **dynamic kategori filter** from data, 6 cases |
| `NCaseAktif.jsx` | 9.6KB | Active clinical case — MCQ per step, vital updates, feedback + XP (25 × skor%) + confetti |
| `NCaseHasil.jsx` | 4.0KB | Results page — score, answer review, **Export PDF** button, N-Sense link |
| `NRush.jsx` | 3.8KB | Level selector — 3 levels, tips, locked level indicators |
| `NRushGame.jsx` | 20.4KB | Emergency game — timer, patients, clinical validation, action tracking, resource mgmt, decision review + XP (40 × skor%) |
| `NSense.jsx` | 11.1KB | Dynamic feedback from last session — strengths, improvements, tips, recommendations |
| `NTrack.jsx` | 6.8KB | Radar chart (Recharts), progress per fitur, session history, **Export PDF** |

#### 👨‍⚕️ Pages — Dosen (3 files)
| File | Size | Deskripsi |
|------|------|-----------|
| `HomeDosen.jsx` | 5.8KB | Greeting, stat cards, at-risk students (→ detail page), enriched activity feed |
| `NTrackDosen.jsx` | 7.3KB | Filterable student table, search, trend indicators, **Export PDF** |
| `DetailMahasiswa.jsx` | 10.7KB | SVG radar chart (5 kompetensi), progress per fitur, session history, catatan dosen |

#### 👤 Pages — Shared (1 file)
| File | Size | Deskripsi |
|------|------|-----------|
| `ProfilPage.jsx` | 13.4KB | Avatar, edit inline, 6 stat cards, XP level card, badge gallery (9), XP history, progress bars, settings |

#### 📊 Data — Mock Content (4 files)
| File | Size | Deskripsi |
|------|------|-----------|
| `mockMateri.js` | 9.7KB | **11 materi klinis** — 7 kategori |
| `mockSOP.js` | 15.2KB | **7 SOP lengkap** — masing-masing 4-6 langkah dengan checklist + warnings |
| `mockKasus.js` | 18.7KB | **6 kasus klinis** — masing-masing 1-3 keputusan MCQ dengan feedback |
| `mockPerforma.js` | 6.6KB | Student performance data, per-student radar scores, 5 enriched student profiles for dosen |

#### 🛠️ Utils & Hooks (3 files)
| File | Size | Deskripsi |
|------|------|-----------|
| `helpers.js` | 1.1KB | Greeting, timer format, triage badge, score label |
| `exportPDF.js` | 7.0KB | jsPDF branded exports: student report, class report, N-Case result |
| `useProgress.js` (hooks) | ~500B | Convenience hook for progressStore |

---

## 🎮 Sistem Gamifikasi (Detail)

### XP Ecosystem

| Source | XP Earned | Trigger |
|--------|-----------|---------|
| **N-Labs** (baca materi) | +10 XP | Setiap kali buka materi detail |
| **N-Path** (selesai SOP) | +20 XP | Setelah menyelesaikan semua langkah SOP |
| **N-Smart** (simulasi) | +30 × skor% XP | Selesai simulasi IM / IV |
| **N-Case** (kasus klinis) | +25 × skor% XP | Selesai semua keputusan kasus |
| **N-Rush** (emergency game) | +40 × skor% XP | Game berakhir (waktu habis atau selesai) |

### 6 Level Progression

| Level | Nama | XP Range | Icon |
|-------|------|----------|------|
| 1 | Pemula | 0–99 | 🌱 |
| 2 | Praktikan | 100–299 | 📖 |
| 3 | Kompeten | 300–599 | 🎯 |
| 4 | Mahir | 600–999 | ⭐ |
| 5 | Expert | 1000–1499 | 🏅 |
| 6 | Master Klinis | 1500+ | 👑 |

### 9 Badges

| Badge | Nama | Kondisi Unlock |
|-------|------|----------------|
| 🏆 | First Blood | Selesaikan 1 sesi apapun |
| 💯 | Perfect Score | Skor 100% di N-Case atau N-Smart |
| 📚 | Kutu Buku | Baca 5+ materi N-Labs |
| 🔬 | SOP Master | Selesaikan 3+ SOP di N-Path |
| 🔥 | Rush Champion | Skor 80%+ di N-Rush |
| 💉 | Sim Expert | Skor 80%+ di N-Smart |
| 🗓️ | Konsisten | Login 7 hari berturut-turut |
| ❤️ | Dedikasi Tinggi | Kumpulkan 500+ XP total |
| 🎓 | Master Klinis | Capai Level 6 |

### Leaderboard
- Top 5 mahasiswa berdasarkan XP
- User sendiri selalu ditampilkan (highlighted)
- Ranking 1/2/3 mendapat badge warna (🥇🥈🥉)

---

## 📚 Konten Klinis (Detail)

### N-Labs — 11 Materi

| ID | Judul | Kategori | Validator |
|----|-------|----------|-----------|
| m001 | Penanganan Sesak Napas Akut | Kedaruratan | dr. Siti Rahayu, M.Kep |
| m002 | Triase Sistem START | Kedaruratan | dr. Ahmad Fauzi, Sp.EM |
| m003 | Pemasangan Infus IV | Tindakan Klinis | Ns. Dewi Kartini, S.Kep |
| m004 | Teknik Injeksi IM | Tindakan Klinis | Ns. Budi Setiawan, M.Kep |
| m005 | Resusitasi Jantung Paru | Kedaruratan | dr. Rini Hartati, Sp.JP |
| m006 | Penanganan Nyeri Dada Akut | Medikal | dr. Rini Kartika, Sp.JP |
| m007 | Syok Anafilaksis | Kedaruratan | dr. Ahmad Fauzi, Sp.EM |
| m008 | Manajemen Nyeri Akut | Medikal | Ns. Maya Sari, M.Kep |
| m009 | Perawatan Luka Diabetes | Bedah | dr. Hendra Wijaya, Sp.B |
| m010 | Pencegahan Infeksi Nosokomial | Medikal | Ns. Ratna Dewi, M.Kep |
| m011 | Resusitasi Neonatus | Anak | dr. Lisa Permata, Sp.A |

### N-Path — 7 SOP

| ID | Judul | Tingkat | Langkah |
|----|-------|---------|---------|
| sop001 | Pemasangan Infus IV | Menengah | 5 langkah |
| sop002 | Injeksi Intramuskular | Mudah | 4 langkah |
| sop003 | Perawatan Luka Bersih | Menengah | 5 langkah |
| sop004 | Pemasangan NGT | Sulit | 6 langkah |
| sop005 | Suction / Penghisapan Lendir | Menengah | 5 langkah |
| sop006 | Pemberian Obat Oral | Mudah | 5 langkah |
| sop007 | Pemasangan Kateter Urine | Sulit | 6 langkah |

### N-Case — 6 Kasus Klinis

| ID | Judul | Kategori | Tingkat | Keputusan |
|----|-------|----------|---------|-----------|
| k001 | Pasien Sesak Napas Akut | Emergensi | Menengah | 3 |
| k002 | Henti Jantung Dewasa | Emergensi | Sulit | 1 |
| k003 | Syok Hipovolemik Post Trauma | Emergensi | Sulit | 1 |
| k004 | Kejang Demam pada Anak | Anak | Menengah | 3 |
| k005 | Hipoglikemia pada Pasien Diabetes | Medikal | Menengah | 3 |
| k006 | Luka Bakar Derajat II | Bedah | Menengah | 3 |

### N-Rush — Emergency Patients (Level 1)

| Pasien | Kondisi | Prioritas | Tindakan Benar |
|--------|---------|-----------|----------------|
| Ny. Ratna (52th) | Sesak napas berat, SpO2 85% | 🔴 MERAH | O2, Posisi Syok, Monitor |
| Tn. Ahmad (68th) | Nyeri dada hebat, TD 160/100 | 🟡 KUNING | O2, Monitor, Hubungi Dokter |

### N-Smart — 2 Simulasi Interaktif

| ID | Judul | Tipe Interaksi |
|----|-------|----------------|
| sim001 | Injeksi Intramuskular | SVG hotspot — klik area deltoid yang benar |
| sim002 | Pemasangan Infus IV | 5-step quiz — pemilihan vena, tourniquet, sudut jarum, fiksasi, tetesan |

---

## 📄 PDF Export (3 Jenis)

| Jenis | Trigger | Isi |
|-------|---------|-----|
| **Performa Mahasiswa** | NTrack → Export PDF | Radar scores, progress per fitur, riwayat sesi |
| **Laporan Kelas Dosen** | NTrackDosen → Export PDF | Summary kelas, tabel mahasiswa, statistik agregat |
| **Hasil N-Case** | NCaseHasil → Export PDF | Judul kasus, pasien, skor, review jawaban per langkah |

---

## 🔔 Sistem Notifikasi

- **Bell icon** di Topbar dengan unread count badge (merah)
- **Dropdown** menampilkan hingga 8 notifikasi terbaru
- **Mark as read** per notifikasi atau semua sekaligus
- **Default notifications**: Welcome, tips belajar, rekomendasi fitur
- **Dynamic notifications**: Badge earned, XP milestone, achievement
- **Outside-click-to-close** handler

---

## 🔄 Kronologi Pengembangan

### ⏱️ Session 1 — Initial Build (~12:00–13:00 WIB)
**Setup + 20 halaman dari nol**
- Vite + React project creation
- Tailwind CSS 3 + custom NERVA palette
- Semua dependencies (zustand, recharts, framer-motion, react-router-dom, react-icons, react-hot-toast)
- 20 halaman: Landing, Login, Register, 15 Mahasiswa, 2 Dosen
- 4 data files, 3 stores, shared components
- Dev server berjalan pertama kali ✅

### ⏱️ Audit & Planning (~13:00–13:25 WIB)
**17 gap items identified**
- Audit menyeluruh vs brief LIDM awal
- Ditemukan 5 Critical + 5 Important + 7 Polish items

### ⏱️ Batch 1 (~13:25–13:45 WIB)
| Item | Detail |
|------|--------|
| NCaseHasil persistence | Hasil N-Case survive refresh via zustand store |
| Toast notifications | 6 halaman: NLabs, NLabsDetail, NPathDetail, NCaseAktif, NRushGame, NSmartSimulasi |
| Profil page | Avatar, edit inline, stats, progress bars, settings |
| Sidebar profil link | Profil link di both mahasiswa + dosen sidebar |

### ⏱️ Batch 2 (~13:45–14:00 WIB)
| Item | Detail |
|------|--------|
| N-Sense dynamic data | Reads real lastSessionData dari progressStore |
| N-Smart Infus IV | 5-step interactive IV infusion simulation with dynamic SVG |

### ⏱️ Batch 3 (~14:00–14:15 WIB)
| Item | Detail |
|------|--------|
| N-Rush clinical validation | Per-patient tindakanBenar, clinical feedback, action tracking, per-patient scoring |
| Landing page counter + testimonials | Animated stats (500+, 10+, 1200+, 94%), 3 testimonial cards |

### ⏱️ Batch 4 (~14:15–14:30 WIB)
| Item | Detail |
|------|--------|
| Page transitions | AnimatePresence + motion.div fade/slide |
| Detail Mahasiswa (Dosen) | SVG radar chart, progress per fitur, session history, catatan dosen |
| Mobile responsive | CSS utilities, safe-bottom, landscape game fix |
| Topbar page titles | Profil + mahasiswa detail routes |

### ⏱️ Phase 1-4 Option C (~14:50–15:25 WIB)
**Opsi C dipilih — Hybrid (Demo + Backend Lite)**

| Phase | Deliverable |
|-------|-------------|
| **Phase 1: Gamifikasi** | XP store (6 levels, 9 badges, leaderboard), XP bar sidebar, badge gallery Home + Profil |
| **Phase 2: Konten** | +5 materi, +3 SOP, +3 kasus klinis |
| **Phase 3: PDF Export** | jsPDF utility, 3 export functions, wired to NTrack + NTrackDosen |
| **Phase 4: Notifikasi** | Notification store, Topbar dropdown, read/unread, mark all read |

### ⏱️ XP Integration Polish (~15:25–15:35 WIB)
| Item | Detail |
|------|--------|
| N-Rush XP | +40 × skor% XP on game end, confetti, badge check |
| N-Smart XP | +30 × skor% XP for both IM and IV simulations |
| Profil badge + XP | XP Level Card, Badge Gallery (9), XP History feed |
| NCaseHasil PDF | Export PDF button with branded output |

### ⏱️ Final Polish (~15:35–15:40 WIB)
| Item | Detail |
|------|--------|
| N-Case filter | Dynamic kategori dari data (Semua, Emergensi, Anak, Medikal, Bedah) |
| HomeDosen detail nav | "Detail" → `/dosen/mahasiswa/:id` (bukan generic NTrack) |
| Activity feed enriched | 6 items dari real student names |

---

## ✅ Status Akhir — Semua Fitur

### Mahasiswa (15 halaman)

| # | Halaman | Status | XP | Toast | PDF |
|---|---------|--------|----|-------|-----|
| 1 | Home | ✅ | — | — | — |
| 2 | N-Labs | ✅ | — | ✅ bookmark | — |
| 3 | N-Labs Detail | ✅ | ✅ 10 XP | ✅ bookmark | — |
| 4 | N-Path | ✅ | — | — | — |
| 5 | N-Path Detail | ✅ | ✅ 20 XP | ✅ selesai | — |
| 6 | N-Smart | ✅ | — | — | — |
| 7 | N-Smart Simulasi | ✅ | ✅ 30×skor% | ✅ benar/salah | — |
| 8 | N-Sync | ✅ | — | — | — |
| 9 | N-Case | ✅ | — | — | — |
| 10 | N-Case Aktif | ✅ | ✅ 25×skor% | ✅ benar/salah | — |
| 11 | N-Case Hasil | ✅ | — | — | ✅ |
| 12 | N-Rush | ✅ | — | — | — |
| 13 | N-Rush Game | ✅ | ✅ 40×skor% | ✅ tindakan | — |
| 14 | N-Sense | ✅ | — | — | — |
| 15 | N-Track | ✅ | — | — | ✅ |

### Dosen (3 halaman + Profil shared)

| # | Halaman | Status | Key Feature |
|---|---------|--------|-------------|
| 1 | Home Dosen | ✅ | Stats, at-risk alerts → per-student detail |
| 2 | N-Track Dosen | ✅ | Sortable table, search, trend, Export PDF |
| 3 | Detail Mahasiswa | ✅ | SVG radar, progress bars, session history |
| 4 | Profil Dosen | ✅ | Edit info, class stats |

### Shared

| # | Halaman | Status |
|---|---------|--------|
| 1 | Profil | ✅ XP level + Badge gallery + XP history + Progress + Settings |

---

## 🔍 Remaining Gaps (Untuk Development Lanjutan)

### 🔴 Yang Belum Dikerjakan

| # | Item | Effort | Catatan |
|---|------|--------|---------|
| 1 | **Phase 5: Supabase Backend** | Besar | Auth nyata, database, real persistence |
| 2 | **N-Sync real-time collaboration** | Besar | WebSocket/real-time session |
| 3 | **Dark/Light mode toggle** | Kecil | Sidebar sudah dark, tapi user tidak bisa switch |
| 4 | **Error boundaries** | Kecil | Fallback UI jika komponen crash |
| 5 | **Onboarding tour** | Sedang | Tutorial interaktif untuk user baru |
| 6 | **PWA support** | Sedang | Offline capability, install prompt |
| 7 | **Sound effects N-Rush** | Kecil | Audio feedback untuk game |
| 8 | **N-Path ilustrasi SVG** | Sedang | Step-by-step SOP masih text-based |

---

## 💡 Quick Start

```bash
# Clone & Install
cd c:\Uner\Lomba\LIDM\Prototipe\nerva
npm install

# Run Development Server
npm run dev
# → http://localhost:5173/

# Demo Login
# Mahasiswa: klik "Demo Mahasiswa" di halaman login
# Dosen:     klik "Demo Dosen" di halaman login

# Build for Production
npm run build
```

---

> [!IMPORTANT]
> **Total progress Day 1**: Dari nol hingga **50 source files, 320 KB**, **24 halaman fungsional**, **gamifikasi lengkap** (XP + Level + Badge + Leaderboard), **3 jenis export PDF**, **notification system**, **clinical validation** di N-Rush, dan **2 simulasi interaktif** di N-Smart. Semua berjalan tanpa error di development server.
