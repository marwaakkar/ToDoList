
const STORAGE_KEY = 'todo-dashboard-tasks-v2'

export function loadTasks(userId) {
  if (!userId) return []

  try {
    const saved = localStorage.getItem(`${STORAGE_KEY}-${userId}`)
    if (!saved) return []

    const tasks = JSON.parse(saved)
    return Array.isArray(tasks) ? tasks : []
  } catch (error) {
    console.error('Lecture impossible :', error)
    return []
  }
}

export function saveTasks(userId, tasks) {
  if (!userId) return

  try {
    localStorage.setItem(
      `${STORAGE_KEY}-${userId}`,
      JSON.stringify(tasks)
    )
  } catch (error) {
    console.error('Sauvegarde impossible :', error)
  }
}
