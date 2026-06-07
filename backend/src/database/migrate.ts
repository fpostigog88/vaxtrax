import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../../data/vaxtrax.db')

export function getDb() {
  const dbDir = path.dirname(DB_PATH)
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true })
  }
  return new Database(DB_PATH)
}

export function initDatabase() {
  const db = getDb()

  db.exec(`
    CREATE TABLE IF NOT EXISTS pets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      species TEXT NOT NULL,
      breed TEXT,
      birthdate TEXT,
      photo_url TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS vaccines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pet_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      date_given TEXT NOT NULL,
      next_due TEXT,
      lot_number TEXT,
      vet_name TEXT,
      notes TEXT,
      image_url TEXT,
      ocr_confidence REAL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      email_enabled INTEGER DEFAULT 0,
      sms_enabled INTEGER DEFAULT 0,
      push_enabled INTEGER DEFAULT 0,
      days_before TEXT DEFAULT '7,1',
      email TEXT,
      phone TEXT,
      smtp_host TEXT,
      smtp_port INTEGER DEFAULT 587,
      smtp_user TEXT,
      smtp_pass TEXT,
      smtp_from TEXT DEFAULT 'vaxtrax@localhost',
      twilio_sid TEXT,
      twilio_token TEXT,
      twilio_from TEXT,
      vapid_public_key TEXT,
      vapid_private_key TEXT,
      vapid_subject TEXT DEFAULT 'mailto:vaxtrax@localhost',
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS push_subscriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      endpoint TEXT NOT NULL UNIQUE,
      p256dh TEXT NOT NULL,
      auth TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      vaccine_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      sent_at TEXT,
      error TEXT,
      FOREIGN KEY (vaccine_id) REFERENCES vaccines(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_vaccines_pet_id ON vaccines(pet_id);
    CREATE INDEX IF NOT EXISTS idx_vaccines_next_due ON vaccines(next_due);
    CREATE INDEX IF NOT EXISTS idx_notifications_vaccine_id ON notifications(vaccine_id);

    -- Insert default settings if not exists
    INSERT OR IGNORE INTO settings (id) VALUES (1);
  `)

  db.close()
}
