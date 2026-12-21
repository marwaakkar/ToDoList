import express from 'express'
import cors from 'cors'
import { pool } from './db.js'
import { config } from './config.js'
import { requireAuth } from './middleware/requireAuth.js'
import authRouter from './routes/auth.js'
import tasksRouter from './routes/tasks.js'

const app = express()
const port = process.env.PORT || 4000

// Seules les adresses de CLIENT_URL peuvent appeler l'API depuis un navigateur
app.use(cors({ origin: config.allowedOrigins }))
app.use(express.json())

// Route de test : vérifie que le serveur ET la base répondent
app.get('/api/health', async (req, res) => {
  const [rows] = await pool.query('SELECT NOW() AS time')
  res.json({ status: 'ok', time: rows[0].time })
})

app.use('/api/auth', authRouter)

// Toutes les routes des tâches exigent une connexion
app.use('/api/tasks', requireAuth, tasksRouter)

// Route inconnue
app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' })
})

// Gestion des erreurs : le client ne voit jamais le détail technique
app.use((error, req, res, next) => {
  console.error(error)
  res.status(500).json({ message: 'Erreur du serveur' })
})

app.listen(port, () => {
  console.log(`API prête sur http://localhost:${port}`)
})