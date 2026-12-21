import { useState, useRef } from 'react'
import { AlertCircle } from 'lucide-react'
import FilterSelect from './FilterSelect.jsx'
import DatePicker from './DatePicker.jsx'
import { PRIORITIES } from '../utils/constants.js'

const PRIORITY_LABELS = {
  Low: 'Basse',
  Medium: 'Moyenne',
  High: 'Haute',
}

function TaskForm({ task = {}, categories = [], onSubmit, onClose }) {
  const isEditing = Boolean(task.id)

  const [title, setTitle] = useState(task.title ?? '')
  const [description, setDescription] = useState(task.description ?? '')
  const [category, setCategory] = useState(task.category ?? categories[0] ?? 'Études')
  const [priority, setPriority] = useState(task.priority ?? 'Medium')
  const [dueDate, setDueDate] = useState(task.dueDate ?? '')
  const [titleError, setTitleError] = useState('')
  const titleRef = useRef(null)

  const categoryOptions = categories.map((cat) => ({
    value: cat,
    label: cat,
  }))

  const priorityOptions = PRIORITIES.map((p) => ({
    value: p,
    label: PRIORITY_LABELS[p] ?? p,
    dot: p.toLowerCase(),
  }))

  const handleTitleChange = (event) => {
    setTitle(event.target.value)
    // Le message disparaît dès que la personne se met à écrire
    if (titleError) setTitleError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim()) {
      setTitleError('Veuillez saisir un titre pour la tâche.')
      titleRef.current?.focus()
      return
    }

    onSubmit({
      ...task,
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      status: task.status ?? 'todo',
      dueDate,
    })

    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? 'Modifier la tâche' : 'Nouvelle tâche'}</h2>
        </div>

        {/* noValidate : on affiche nos propres messages au lieu de la bulle du navigateur */}
        <form className="task-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="task-title">Titre</label>
            <input
              id="task-title"
              ref={titleRef}
              type="text"
              className={titleError ? 'has-error' : ''}
              value={title}
              onChange={handleTitleChange}
              placeholder="Ajouter une tâche"
              aria-invalid={Boolean(titleError)}
              aria-describedby={titleError ? 'task-title-error' : undefined}
              autoFocus
            />
            {titleError && (
              <p className="field-error" id="task-title-error" role="alert">
                <AlertCircle size={16} />
                {titleError}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Ajouter des détails (optionnel)"
            />
          </div>

          <div className="form-group">
            <label>Catégorie</label>
            <FilterSelect
              label="Catégorie"
              value={category}
              options={categoryOptions}
              onChange={setCategory}
            />
          </div>

          <div className="form-group">
            <label>Priorité</label>
            <FilterSelect
              label="Priorité"
              value={priority}
              options={priorityOptions}
              onChange={setPriority}
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-due-date">Date limite</label>
            <DatePicker id="task-due-date" value={dueDate} onChange={setDueDate} />
          </div>

          <div className="form-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="primary-button">
              {isEditing ? 'Enregistrer' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskForm