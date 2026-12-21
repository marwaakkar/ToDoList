// Renvoie une date au format AAAA-MM-JJ (heure locale)
export function getDateString(offsetInDays = 0) {
  const date = new Date()
  date.setDate(date.getDate() + offsetInDays)
  return date.toLocaleDateString('en-CA')
}

export function isOverdue(task) {
  return task.status !== 'done' && Boolean(task.dueDate) && task.dueDate < getDateString()
}

export function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}
export function getDueLabel(task) {
  if (!task.dueDate) return 'Sans date'
  if (task.status === 'done') return formatDate(task.dueDate)
  if (task.dueDate === getDateString()) return "Aujourd'hui"
  if (task.dueDate === getDateString(1)) return 'Demain'
  if (isOverdue(task)) return `En retard · ${formatDate(task.dueDate)}`
  return formatDate(task.dueDate)
}