import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { pool } from '../db.js'
import { config } from '../config.js'
import { requireAuth } from '../middleware/requireAuth.js'

const router = Router()

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SALT_ROUNDS = 12

// Faux hachage : sert à comparer quand l'email n'existe pas,
// pour que la réponse prenne le même temps dans les deux cas
const DUMMY_HASH = bcrypt.hashSync('mot-de-passe-factice', SALT_ROUNDS)

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body ?? {}

  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Nom, email et mot de passe sont obligatoires' })
  }

  const cleanName = name.trim()
  const cleanEmail = email.trim().toLowerCase()

  if (cleanName.length < 1 || cleanName.length > 100) {
    return res.status(400).json({ message: 'Le nom doit contenir entre 1 et 100 caractères' })
  }

  if (!EMAIL_PATTERN.test(cleanEmail) || cleanEmail.length > 255) {
    return res.status(400).json({ message: 'Adresse email invalide' })
  }

  // bcrypt ne lit que les 72 premiers octets du mot de passe
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Le mot de passe doit faire entre 8 et 72 caractères' })
  }

  const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [cleanEmail])
  if (existing.length > 0) {
    return res.status(409).json({ message: 'Cet email est déjà utilisé' })
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)

  try {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      [cleanName, cleanEmail, passwordHash],
    )

    res.status(201).json({ user: { id: result.insertId, name: cleanName, email: cleanEmail } })
  } catch (error) {
    // Deux inscriptions simultanées avec le même email : la base refuse la 2e
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' })
    }
    throw error
  }
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {}

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email et mot de passe sont obligatoires' })
  }

  const cleanEmail = email.trim().toLowerCase()

  const [rows] = await pool.query(
    'SELECT id, name, email, password_hash FROM users WHERE email = ?',
    [cleanEmail],
  )
  const user = rows[0]

  // On compare toujours, même si l'utilisateur n'existe pas
  const isValid = await bcrypt.compare(password, user ? user.password_hash : DUMMY_HASH)

  // Même message dans les deux cas : on ne révèle pas si l'email existe
  if (!user || !isValid) {
    return res.status(401).json({ message: 'Email ou mot de passe incorrect' })
  }

  const token = jwt.sign({ sub: String(user.id) }, config.jwtSecret, {
    algorithm: 'HS256',
    expiresIn: config.jwtExpiresIn,
  })

  // Le jeton est renvoyé dans la réponse : le front-end le garde et l'envoie à chaque requête
  res.json({ user: { id: user.id, name: user.name, email: user.email }, token })
})

// Qui est connecté ? Sert au front-end pour retrouver la session après un rechargement
router.get('/me', requireAuth, async (req, res) => {
  const [rows] = await pool.query('SELECT id, name, email FROM users WHERE id = ?', [req.userId])

  if (rows.length === 0) {
    return res.status(401).json({ message: 'Compte introuvable' })
  }

  res.json({ user: rows[0] })
})

// La déconnexion se fait côté navigateur (suppression du jeton)
router.post('/logout', (req, res) => {
  res.json({ message: 'Déconnecté' })
})

export default router