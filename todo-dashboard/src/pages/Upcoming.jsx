import TaskList from '../components/TaskList.jsx'
import { getDateString } from '../utils/date.js'

function Upcoming({ tasks, actions, toolbar }) {
  const today = getDateString()
  const upcomingTasks = tasks.filter((task) => task.status !== 'done' && task.dueDate > today)

  return (
    <TaskList
      title="À venir"
      tasks={upcomingTasks}
      actions={actions}
      toolbar={toolbar}
      emptyMessage="Aucune tâche à venir."
    />
  )
}

export default Upcoming