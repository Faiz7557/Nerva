const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { getDb, initDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'nerva-super-secret-key-for-local-demo';

app.use(cors());
app.use(express.json());

// Initialize Database before starting server
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`[NERVA API] Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('[NERVA API] Failed to initialize DB:', err);
});

// Middleware for JWT Authentication
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Akses ditolak. Token tidak ditemukan.' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token tidak valid atau kedaluwarsa.' });
    req.user = user;
    next();
  });
};

// ==========================================
// AUTHENTICATION APIs
// ==========================================
app.post('/api/auth/register', async (req, res) => {
  const { nama, email, password, role } = req.body;
  if (!nama || !email || !password) {
    return res.status(400).json({ error: 'Kolom nama, email, dan password wajib diisi!' });
  }

  try {
    const db = await getDb();
    const existing = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (existing) {
      return res.status(400).json({ error: 'Email sudah terdaftar.' });
    }

    const hashedPassword = bcrypt.hashSync(password, 8);
    const userId = 'u0' + Date.now().toString().slice(-6);
    const userRole = role || 'mahasiswa';

    await db.run(
      'INSERT INTO users (id, nama, email, password, role) VALUES (?, ?, ?, ?, ?)',
      [userId, nama, email, hashedPassword, userRole]
    );

    const token = jwt.sign({ id: userId, nama, email, role: userRole }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: userId, nama, email, role: userRole } });
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password wajib diisi!' });
  }

  try {
    const db = await getDb();
    const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (!user) {
      return res.status(400).json({ error: 'Email atau password salah.' });
    }

    const passwordIsValid = bcrypt.compareSync(password, user.password);
    if (!passwordIsValid) {
      return res.status(400).json({ error: 'Email atau password salah.' });
    }

    const token = jwt.sign({ id: user.id, nama: user.nama, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, nama: user.nama, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// ==========================================
// CLINICAL LIBRARY (N-LABS) APIs
// ==========================================
app.get('/api/materials', async (req, res) => {
  try {
    const db = await getDb();
    const rows = await db.all('SELECT * FROM materials');
    
    // Parse JSON columns back to arrays/objects
    const parsed = rows.map(r => ({
      ...r,
      sumber: r.sumber ? JSON.parse(r.sumber) : [],
      algoritma: r.algoritma ? JSON.parse(r.algoritma) : [],
      poinPenting: r.poinPenting ? JSON.parse(r.poinPenting) : [],
      bookmark: !!r.bookmark
    }));
    
    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil data materi.' });
  }
});

app.post('/api/materials', async (req, res) => {
  const { judul, kategori, icon, validasi, sumber, evidenceLevel, evidenceDesc, ringkasan, algoritma, poinPenting } = req.body;
  if (!judul || !kategori || !icon || !ringkasan) {
    return res.status(400).json({ error: 'Judul, kategori, icon, dan ringkasan wajib diisi!' });
  }

  try {
    const db = await getDb();
    const matId = 'm0' + Date.now().toString().slice(-6);
    
    await db.run(
      `INSERT INTO materials (id, judul, kategori, icon, validasi, sumber, evidenceLevel, evidenceDesc, ringkasan, algoritma, poinPenting)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        matId,
        judul,
        kategori,
        icon,
        validasi || '',
        JSON.stringify(sumber || []),
        evidenceLevel || 'Level IV',
        evidenceDesc || '',
        ringkasan,
        JSON.stringify(algoritma || []),
        JSON.stringify(poinPenting || [])
      ]
    );

    res.status(201).json({ message: 'Materi berhasil ditambahkan.', id: matId });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menyimpan materi.' });
  }
});

// ==========================================
// N-DC DIGITAL COMPETENCY MODULES APIs
// ==========================================
app.get('/api/ndc', async (req, res) => {
  try {
    const db = await getDb();
    const rows = await db.all('SELECT * FROM ndc_modules');
    const parsed = rows.map(r => ({
      ...r,
      sections: r.sections ? JSON.parse(r.sections) : [],
      quiz: r.quiz ? JSON.parse(r.quiz) : []
    }));
    res.json(parsed);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil data modul N-DC.' });
  }
});

app.post('/api/ndc', async (req, res) => {
  const { title, icon, color, description, estimatedTime, sections, quiz } = req.body;
  if (!title || !icon || !color || !description) {
    return res.status(400).json({ error: 'Judul, icon, warna, dan deskripsi wajib diisi!' });
  }

  try {
    const db = await getDb();
    const modId = 'dc-' + Date.now().toString().slice(-6);

    await db.run(
      `INSERT INTO ndc_modules (id, title, icon, color, description, estimatedTime, sections, quiz)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        modId,
        title,
        icon,
        color,
        description,
        parseInt(estimatedTime) || 10,
        JSON.stringify(sections || []),
        JSON.stringify(quiz || [])
      ]
    );

    res.status(201).json({ message: 'Modul digital berhasil ditambahkan.', id: modId });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menyimpan modul digital.' });
  }
});

// ==========================================
// USER PROGRESS & SESSIONS APIs
// ==========================================
app.get('/api/progress/:userId', async (req, res) => {
  try {
    const db = await getDb();
    const rows = await db.all('SELECT * FROM progress WHERE user_id = ?', [req.params.userId]);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil progress user.' });
  }
});

app.post('/api/progress', async (req, res) => {
  const { userId, fitur, nilai } = req.body;
  try {
    const db = await getDb();
    await db.run(
      `INSERT INTO progress (user_id, fitur, nilai) VALUES (?, ?, ?)
       ON CONFLICT(user_id, fitur) DO UPDATE SET nilai=excluded.nilai`,
      [userId, fitur, nilai]
    );
    res.json({ message: 'Progress berhasil diperbarui.' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memperbarui progress.' });
  }
});

app.post('/api/sessions', async (req, res) => {
  const { userId, tipe, skor, level, durasi } = req.body;
  try {
    const db = await getDb();
    const sessId = 's' + Date.now().toString().slice(-6);
    const tanggal = new Date().toISOString();
    await db.run(
      `INSERT INTO sessions (id, user_id, tipe, skor, level, durasi, tanggal) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [sessId, userId, tipe, skor, level || null, durasi || null, tanggal]
    );
    res.status(201).json({ message: 'Sesi berhasil disimpan.', id: sessId });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menyimpan sesi.' });
  }
});
