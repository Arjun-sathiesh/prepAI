import Database from 'better-sqlite3'
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import jwt from 'jsonwebtoken'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, 'data')
fs.mkdirSync(DATA_DIR, { recursive: true })

// -------------------------------------------------------------
// SQLite database (server/data/prepai.sqlite)
// -------------------------------------------------------------
const sqlite = new Database(path.join(DATA_DIR, 'prepai.sqlite'))
sqlite.pragma('journal_mode = WAL')
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT    NOT NULL,
    email         TEXT    NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT    NOT NULL,
    role          TEXT    NOT NULL DEFAULT 'Educator',
    institution   TEXT    NOT NULL DEFAULT '',
    credits       INTEGER NOT NULL DEFAULT 500,
    avatar        TEXT    NOT NULL DEFAULT '',
    created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
  );
`)

// -------------------------------------------------------------
// Password hashing (scrypt, per-user random salt)
// -------------------------------------------------------------
export function hashPassword(password) {
  const salt = crypto.randomBytes(16)
  const hash = crypto.scryptSync(password, salt, 64)
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`
}

export function verifyPassword(password, stored) {
  const [scheme, saltHex, hashHex] = String(stored).split('$')
  if (scheme !== 'scrypt' || !saltHex || !hashHex) return false
  const expected = Buffer.from(hashHex, 'hex')
  const actual = crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), expected.length)
  return crypto.timingSafeEqual(actual, expected)
}

// -------------------------------------------------------------
// JWT secret: env var, or generated once and persisted locally
// -------------------------------------------------------------
function loadSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET
  const file = path.join(DATA_DIR, '.jwt_secret')
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf-8').trim()
  const secret = crypto.randomBytes(48).toString('hex')
  fs.writeFileSync(file, secret, { mode: 0o600 })
  return secret
}
const JWT_SECRET = loadSecret()
const TOKEN_TTL = '7d'

const signToken = (user) => jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: TOKEN_TTL })

// -------------------------------------------------------------
// User helpers
// -------------------------------------------------------------
const publicUser = (row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  role: row.role,
  institution: row.institution,
  credits: row.credits,
  avatar: row.avatar,
  createdAt: row.created_at,
})

const findByEmail = (email) => sqlite.prepare('SELECT * FROM users WHERE email = ?').get(email)
const findById = (id) => sqlite.prepare('SELECT * FROM users WHERE id = ?').get(id)

export const getUserCredits = (id) => findById(id)?.credits ?? 0

export function spendCredits(id, amount) {
  sqlite.prepare('UPDATE users SET credits = MAX(credits - ?, 0) WHERE id = ?').run(amount, id)
  return getUserCredits(id)
}

// Keep the original demo educator so the "1-Click Instant Demo Login" button still works
if (!findByEmail('sarah.jenkins@university.edu')) {
  sqlite.prepare(
    `INSERT INTO users (name, email, password_hash, role, institution, credits, avatar)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(
    'Prof. Sarah Jenkins',
    'sarah.jenkins@university.edu',
    hashPassword('password123'),
    'Lead Instructor',
    'Department of Computer Science',
    850,
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
  )
}

// -------------------------------------------------------------
// Routes
// -------------------------------------------------------------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD = 8

function nameFromEmail(email) {
  const local = email.split('@')[0].replace(/[._-]+/g, ' ').trim()
  return local.replace(/\b\w/g, (c) => c.toUpperCase()) || 'New Educator'
}

export function registerAuthRoutes(app) {
  app.post('/api/auth/signup', (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase()
    const password = String(req.body?.password || '')
    const name = String(req.body?.name || '').trim() || nameFromEmail(email)

    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.', code: 'INVALID_EMAIL' })
    }
    if (password.length < MIN_PASSWORD) {
      return res.status(400).json({ error: `Password must be at least ${MIN_PASSWORD} characters.`, code: 'WEAK_PASSWORD' })
    }
    if (findByEmail(email)) {
      return res.status(409).json({ error: 'An account with this email already exists. Check your password.', code: 'EMAIL_TAKEN' })
    }

    const info = sqlite.prepare(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)'
    ).run(name, email, hashPassword(password))
    const user = findById(info.lastInsertRowid)
    res.status(201).json({ success: true, created: true, token: signToken(user), user: publicUser(user) })
  })

  app.post('/api/auth/login', (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase()
    const password = String(req.body?.password || '')
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.', code: 'MISSING_FIELDS' })
    }

    const row = findByEmail(email)
    if (!row) {
      return res.status(404).json({ error: 'No account found for this email.', code: 'NO_ACCOUNT' })
    }
    if (!verifyPassword(password, row.password_hash)) {
      return res.status(401).json({ error: 'Incorrect password.', code: 'BAD_PASSWORD' })
    }
    res.json({ success: true, created: false, token: signToken(row), user: publicUser(row) })
  })

  app.get('/api/auth/me', requireAuth, (req, res) => {
    res.json({ user: publicUser(req.userRow) })
  })
}

// -------------------------------------------------------------
// Middleware: require a valid Bearer token
// -------------------------------------------------------------
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return res.status(401).json({ error: 'Authentication required.', code: 'NO_TOKEN' })
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    const row = findById(payload.sub)
    if (!row) return res.status(401).json({ error: 'Account no longer exists.', code: 'NO_USER' })
    req.userRow = row
    req.user = publicUser(row)
    next()
  } catch {
    res.status(401).json({ error: 'Session expired. Please sign in again.', code: 'BAD_TOKEN' })
  }
}
