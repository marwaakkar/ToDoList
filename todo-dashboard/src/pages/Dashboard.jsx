import { ListTodo, CircleCheckBig, Clock, TriangleAlert, CalendarDays } from 'lucide-react'
import StatCard from '../components/StatCard.jsx'
import ProgressRing from '../components/ProgressRing.jsx'
import TaskBoard from '../components/TaskBoard.jsx'
import { getDateString, isOverdue } from '../utils/date.js'

function Dashboard({ tasks: visibleTasks, allTasks: tasks, actions, toolbar }) {
  const today = getDateString()
  const total = tasks.length
  const completed = tasks.filter((task) => task.status === 'done').length
  const overdue = tasks.filter(isOverdue).length
  const dueToday = tasks.filter((task) => task.dueDate === today).length
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100)

  const stats = [
    { label: 'Total', value: total, icon: ListTodo, tone: 'slate' },
    { label: 'Terminées', value: completed, icon: CircleCheckBig, tone: 'success' },
    { label: 'En cours', value: tasks.filter((task) => task.status === 'in-progress' && !isOverdue(task)).length, icon: Clock, tone: 'mauve' },    { label: 'En retard', value: overdue, icon: TriangleAlert, tone: 'danger' },
    { label: "Aujourd'hui", value: dueToday, icon: CalendarDays, tone: 'navy' },
  ]

  const dateLabel = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Mes tâches</h1>
        <p className="page-subtitle">{dateLabel}</p>
      </header>

      <section className="summary">
        <article className="progress-card">
          <ProgressRing value={progress} />
          <div>
            <strong>Progression globale</strong>
            <p>{completed} tâche{completed > 1 ? 's' : ''} terminée{completed > 1 ? 's' : ''} sur {total}</p>
          </div>
        </article>

        <div className="stats">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section className="board-section">
        {toolbar}
        <TaskBoard tasks={visibleTasks} actions={actions} />
      </section>
    </>
  )
}

export default Dashboard