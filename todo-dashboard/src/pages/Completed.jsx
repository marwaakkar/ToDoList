import TaskList from '../components/TaskList.jsx'

function Completed({ tasks, actions, toolbar }) {
  const completedTasks = tasks.filter((task) => task.status === 'done')

  return (
    <TaskList
      title="Terminées"
      tasks={completedTasks}
      actions={actions}
      toolbar={toolbar}
      emptyMessage="Aucune tâche terminée."
    />
  )
}

export default Completed