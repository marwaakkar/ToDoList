import TaskBoard from '../components/TaskBoard.jsx'

function AllTasks({ tasks, actions, toolbar }) {
  return (
    <>
      <h1 className="page-title">Toutes les tâches</h1>
      {toolbar}
      <TaskBoard tasks={tasks} actions={actions} />
    </>
  )
}

export default AllTasks