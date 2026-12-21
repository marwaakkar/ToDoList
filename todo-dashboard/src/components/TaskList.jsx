import TaskCard from './TaskCard.jsx'

function TaskList({ title, tasks, actions, toolbar, emptyMessage }) {
  return (
    <>
      <h1 className="page-title">{title}</h1>
      {toolbar}

      {tasks.length === 0 ? (
        <p className="empty-message">{emptyMessage}</p>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} actions={actions} />
          ))}
        </div>
      )}
    </>
  )
}

export default TaskList