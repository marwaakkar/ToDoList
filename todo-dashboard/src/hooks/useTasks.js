import { useState, useEffect } from 'react'
import { api } from '../utils/api.js'

export function useTasks(userId) {
  const [tasks, setTasks] = useState([])
  const [owner, setOwner] = useState(userId)

  // Connexion ou déconnexion : on repart d'une liste vide
  if (owner !== userId) {
    setOwner(userId)
    setTasks([])
  }

  // Connecté : les tâches viennent de la base de données
  useEffect(() => {
    if (!userId) return

    let ignore = false

    api('/tasks')
      .then((data) => {
        if (!ignore) setTasks(data.tasks)
      })
      .catch((error) => window.alert(error.message))

    return () => {
      ignore = true
    }
  }, [userId])

  // Invité : la tâche reste en mémoire, elle disparaît à l'actualisation
  const addTask = async (data) => {
    try {
      const task = userId
        ? (await api('/tasks', { method: 'POST', body: data })).task
        : { ...data, id: Date.now() }
      setTasks((current) => [...current, task])
    } catch (error) {
      window.alert(error.message)
    }
  }

  const updateTask = async (updated) => {
    try {
      const task = userId
        ? (await api(`/tasks/${updated.id}`, { method: 'PUT', body: updated })).task
        : updated
      setTasks((current) => current.map((t) => (t.id === task.id ? task : t)))
    } catch (error) {
      window.alert(error.message)
    }
  }

  const deleteTask = async (id) => {
  try {
    if (userId) await api(`/tasks/${id}`, { method: 'DELETE' })
    setTasks((current) => current.filter((t) => t.id !== id))
    return true
  } catch (error) {
    window.alert(error.message)
    return false
  }
}

 const toggleTask = (id) => {
  const task = tasks.find((t) => t.id === id)
  if (!task) return

  const suivant = {
    todo: 'in-progress',
    'in-progress': 'done',
    done: 'todo',
  }

  updateTask({ ...task, status: suivant[task.status] })
}

  return { tasks, addTask, updateTask, deleteTask, toggleTask }
}