import TaskCard from './TaskCard.jsx'
import { isOverdue } from '../utils/date.js'

const columns = [
  { id: 'todo', label: 'À faire' },
  { id: 'in-progress', label: 'En cours' },
  { id: 'done', label: 'Terminées' },
  { id: 'overdue', label: 'En retard' },
]

function TaskBoard({ tasks, actions }) {
  return (
    <div className="board">
      {columns.map((column) => {
        const columnTasks = tasks.filter((task) => {
          const currentColumn = isOverdue(task) ? 'overdue' : task.status
          return currentColumn === column.id
        })

        return (
          <section key={column.id} className="column">
            <header className="column-header">
              <h2 className={`column-title column-${column.id}`}>{column.label}</h2>
              <span className="column-count">{columnTasks.length}</span>
            </header>

            {columnTasks.map((task) => (
              <TaskCard key={task.id} task={task} actions={actions} />
            ))}

            {columnTasks.length === 0 && <p className="column-empty">Aucune tâche</p>}
          </section>
        )
      })}
    </div>
  )
}

export default TaskBoard