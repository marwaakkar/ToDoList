
import { useState, useEffect } from 'react'
import { loadTasks, saveTasks } from '../utils/storage.js'

export function useTasks(userId) {
  const [tasks, setTasks] = useState([])
  const [loadedUserId, setLoadedUserId] = useState(null)

  // Charger les tâches du compte connecté
  useEffect(() => {
    if (!userId) {
      setTasks([])
      setLoadedUserId(null)
      return
    }

    const savedTasks = loadTasks(userId)

    setTasks(savedTasks)
    setLoadedUserId(userId)
  }, [userId])

  // Sauvegarder les tâches du compte connecté
  useEffect(() => {
    if (!userId || loadedUserId !== userId) return

    saveTasks(userId, tasks)
  }, [tasks, userId, loadedUserId])

  // Ajouter une tâche (visiteur ou utilisateur connecté)
  const addTask = (data) => {
    setTasks((current) => [
      ...current,
      { ...data, id: Date.now() },
    ])
  }

  // Modifier une tâche
  const updateTask = (updated) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === updated.id ? updated : task
      )
    )
  }

  // Supprimer une tâche
  const deleteTask = (id) => {
    setTasks((current) =>
      current.filter((task) => task.id !== id)
    )
  }

  // Terminer ou réactiver une tâche
  const toggleTask = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'done' ? 'todo' : 'done',
            }
          : task
      )
    )
  }

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  }
}
