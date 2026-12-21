import { Circle, CircleCheckBig, Pencil, Trash2 } from 'lucide-react'
import { getDueLabel, isOverdue } from '../utils/date.js'
import { getCategoryColor } from '../utils/constants.js'

const PRIORITY_LABELS = {
  Low: 'Basse',
  Medium: 'Moyenne',
  High: 'Haute',
}

function TaskCard({ task, actions }) {
  const isDone = task.status === 'done'

  const handleDelete = () => {
    if (window.confirm(`Supprimer « ${task.title} » ?`)) {
      actions.onDelete(task.id)
    }
  }

  return (
    <article className="task-card">
      <div className="task-header">
        <div className="task-category">
          <span className="category-dot" style={{ backgroundColor: getCategoryColor(task.category) }}>
            {task.category.charAt(0).toUpperCase()}
          </span>
          <span className="category-name">{task.category}</span>
        </div>

        <div className="task-actions">
          <button
            className="icon-button"
            onClick={() => actions.onToggle(task.id)}
            aria-label={isDone ? 'Remettre à faire' : 'Marquer comme terminée'}
          >
            {isDone ? <CircleCheckBig size={16} /> : <Circle size={16} />}
          </button>
          <button className="icon-button" onClick={() => actions.onEdit(task)} aria-label="Modifier">
            <Pencil size={16} />
          </button>
          <button className="icon-button" onClick={handleDelete} aria-label="Supprimer">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <h3>{task.title}</h3>
      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-footer">
        <span className={isOverdue(task) ? 'due-late' : 'due-date'}>{getDueLabel(task)}</span>
        <span className={`priority priority-${task.priority.toLowerCase()}`}>
          {PRIORITY_LABELS[task.priority] ?? task.priority}
        </span>
      </div>
    </article>
  )
}

export default TaskCard