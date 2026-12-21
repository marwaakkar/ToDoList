import { isOverdue } from './date.js'

export const initialFilters = {
  search: '',
  priority: '',
  category: '',
  status: '',
  sort: 'asc',
}

const normalize = (text) =>
  (text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

export function filterTasks(tasks, filters) {
  const search = normalize(filters.search)

  return tasks
    .filter((task) => {
      const status = isOverdue(task) ? 'overdue' : task.status

      return (
        normalize(task.title).includes(search) &&
        (!filters.priority || task.priority === filters.priority) &&
        (!filters.category || task.category === filters.category) &&
        (!filters.status || status === filters.status)
      )
    })
    .sort((a, b) => {
      // Les tâches sans date restent à la fin
      if (!a.dueDate || !b.dueDate) return Number(!a.dueDate) - Number(!b.dueDate)
      const result = a.dueDate.localeCompare(b.dueDate)
      return filters.sort === 'asc' ? result : -result
    })
}