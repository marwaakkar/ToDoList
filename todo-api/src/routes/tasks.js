import { Router } from 'express'
import { pool } from '../db.js'

const router = Router()

const PRIORITIES = ['Low', 'Medium', 'High']
const STATUSES = ['todo', 'in-progress', 'done']

// Ligne de la base -> objet utilisé par React (due_date devient dueDate)
function toTask(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    priority: row.priority,
    status: row.status,
    dueDate: row.due_date ?? '',
  }
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

// Vérifie et nettoie les données reçues. Renvoie { error } ou { data }
function parseTask(body) {
  const { title, description = '', category, priority = 'Medium', status = 'todo', dueDate = '' } = body ?? {}

  if (typeof title !== 'string' || title.trim().length < 1 || title.trim().length > 255) {
    return { error: 'Le titre doit contenir entre 1 et 255 caractères' }
  }
  if (typeof description !== 'string' || description.length > 1000) {
    return { error: 'La description ne peut pas dépasser 1000 caractères' }
  }

  const cleanCategory = typeof category === 'string' && category.trim() ? category.trim() : 'Général'
  if (cleanCategory.length > 100) {
    return { error: 'La catégorie ne peut pas dépasser 100 caractères' }
  }

  if (!PRIORITIES.includes(priority)) {
    return { error: 'Priorité invalide' }
  }
  if (!STATUSES.includes(status)) {
    return { error: 'Statut invalide' }
  }
  if (typeof dueDate !== 'string' || (dueDate !== '' && !isValidDate(dueDate))) {
    return { error: 'Date limite invalide (format AAAA-MM-JJ)' }
  }

  return {
    data: {
      title: title.trim(),
      description,
      category: cleanCategory,
      priority,
      status,
      dueDate: dueDate || null,
    },
  }
}

// Lit l'identifiant dans l'URL
function parseId(req) {
  const id = Number(req.params.id)
  return Number.isInteger(id) && id > 0 ? id : null
}

// Cherche une tâche QUI APPARTIENT à l'utilisateur connecté
async function findTask(id, userId) {
  const [rows] = await pool.query('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [id, userId])
  return rows[0]
}

router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM tasks WHERE user_id = ? ORDER BY id', [req.userId])
  res.json({ tasks: rows.map(toTask) })
})

router.post('/', async (req, res) => {
  const { data, error } = parseTask(req.body)
  if (error) return res.status(400).json({ message: error })

  const [result] = await pool.query(
    `INSERT INTO tasks (user_id, title, description, category, priority, status, due_date)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [req.userId, data.title, data.description, data.category, data.priority, data.status, data.dueDate],
  )

  const task = await findTask(result.insertId, req.userId)
  res.status(201).json({ task: toTask(task) })
})

router.put('/:id', async (req, res) => {
  const id = parseId(req)
  if (!id) return res.status(400).json({ message: 'Identifiant invalide' })

  const { data, error } = parseTask(req.body)
  if (error) return res.status(400).json({ message: error })

  if (!(await findTask(id, req.userId))) {
    return res.status(404).json({ message: 'Tâche introuvable' })
  }

  await pool.query(
    `UPDATE tasks
     SET title = ?, description = ?, category = ?, priority = ?, status = ?, due_date = ?
     WHERE id = ? AND user_id = ?`,
    [data.title, data.description, data.category, data.priority, data.status, data.dueDate, id, req.userId],
  )

  const task = await findTask(id, req.userId)
  res.json({ task: toTask(task) })
})

router.delete('/:id', async (req, res) => {
  const id = parseId(req)
  if (!id) return res.status(400).json({ message: 'Identifiant invalide' })

  if (!(await findTask(id, req.userId))) {
    return res.status(404).json({ message: 'Tâche introuvable' })
  }

  await pool.query('DELETE FROM tasks WHERE id = ? AND user_id = ?', [id, req.userId])
  res.status(204).end()
})

export default router