const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

const dbPath = path.join(__dirname, 'nerva.db');

async function getDb() {
  return open({
    filename: dbPath,
    driver: sqlite3.Database
  });
}

async function initDb() {
  const db = await getDb();
  
  // 1. Users Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      nama TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'mahasiswa'
    )
  `);

  // 2. Clinical Materials Table (N-LABS Library)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS materials (
      id TEXT PRIMARY KEY,
      judul TEXT NOT NULL,
      kategori TEXT NOT NULL,
      icon TEXT NOT NULL,
      validasi TEXT,
      sumber TEXT, -- JSON Array
      evidenceLevel TEXT,
      evidenceDesc TEXT,
      ringkasan TEXT,
      algoritma TEXT, -- JSON Array of Objects
      poinPenting TEXT, -- JSON Array
      bookmark INTEGER DEFAULT 0
    )
  `);

  // 3. Digital Competency Modules Table (N-DC)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS ndc_modules (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      icon TEXT NOT NULL,
      color TEXT NOT NULL,
      description TEXT,
      estimatedTime INTEGER,
      sections TEXT, -- JSON Array of Objects
      quiz TEXT -- JSON Array of Objects
    )
  `);

  // 4. Progress Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      fitur TEXT NOT NULL,
      nilai INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // 5. Game Sessions Table (N-SMART / N-SYNC / N-RUSH)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      tipe TEXT NOT NULL,
      skor INTEGER NOT NULL,
      level INTEGER,
      durasi INTEGER,
      tanggal TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  console.log('[NERVA DB] Database initialized successfully.');
  return db;
}

module.exports = { getDb, initDb };
