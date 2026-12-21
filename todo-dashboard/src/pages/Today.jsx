import TaskList from '../components/TaskList.jsx'
import { getDateString } from '../utils/date.js'

function Today({ tasks, actions, toolbar }) {
  const today = getDateString()
  const todayTasks = tasks.filter((task) => task.dueDate === today)

  return (
    <TaskList
      title="Aujourd'hui"
      tasks={todayTasks}
      actions={actions}
      toolbar={toolbar}
      emptyMessage="Aucune tâche pour aujourd'hui."
    />
  )
}

export default Today