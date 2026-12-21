
import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router'
import Sidebar from './Sidebar.jsx'
import Navbar from './Navbar.jsx'
import FilterBar from './FilterBar.jsx'
import TaskForm from './TaskForm.jsx'
import Dashboard from '../pages/Dashboard.jsx'
import AllTasks from '../pages/AllTasks.jsx'
import Today from '../pages/Today.jsx'
import Upcoming from '../pages/Upcoming.jsx'
import Completed from '../pages/Completed.jsx'
import { useTasks } from '../hooks/useTasks.js'
import { useAuth } from '../hooks/useAuth.js'
import { DEFAULT_CATEGORIES } from '../utils/constants.js'
import { filterTasks, initialFilters } from '../utils/filterTasks.js'

function AppLayout() {
  const { user } = useAuth()

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formTask, setFormTask] = useState(null)
  const [filters, setFilters] = useState(initialFilters)

  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  } = useTasks(user?.id)

  const [message, setMessage] = useState('')

useEffect(() => {
  if (!message) return
  const minuteur = setTimeout(() => setMessage(''), 3000)
  return () => clearTimeout(minuteur)
}, [message])

const handleDelete = async (id) => {
  if (await deleteTask(id)) setMessage('Tâche supprimée avec succès')
}
  const actions = {
    onEdit: setFormTask,
    onDelete: handleDelete,
    onToggle: toggleTask,
  }

  const categories = [
    ...new Set([
      ...DEFAULT_CATEGORIES,
      ...tasks.map((task) => task.category),
    ]),
  ]

  const activeFilters = {
    ...filters,
    category: categories.includes(filters.category)
      ? filters.category
      : '',
  }

  const changeFilter = (name, value) => {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const toolbar = (
    <FilterBar
      filters={activeFilters}
      categories={categories}
      onChange={changeFilter}
    />
  )

  const pageProps = {
    tasks: filterTasks(tasks, activeFilters),
    actions,
    toolbar,
  }

  return (
    <div className="layout">
      <Sidebar
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      {isMenuOpen && (
        <div
          className="overlay"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <div className="layout-content">
        <Navbar
          onMenuClick={() => setIsMenuOpen(true)}
          onAddClick={() => setFormTask({})}
          search={filters.search}
          onSearchChange={(value) =>
            changeFilter('search', value)
          }
        />

        <main className="main">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  {...pageProps}
                  allTasks={tasks}
                />
              }
            />

            <Route
              path="/tasks"
              element={<AllTasks {...pageProps} />}
            />

            <Route
              path="/today"
              element={<Today {...pageProps} />}
            />

            <Route
              path="/upcoming"
              element={<Upcoming {...pageProps} />}
            />

            <Route
              path="/completed"
              element={<Completed {...pageProps} />}
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>
        </main>
      </div>

      {formTask && (
        <TaskForm
          task={formTask}
          categories={categories}
          onSubmit={formTask.id ? updateTask : addTask}
          onClose={() => setFormTask(null)}
        />
      )}
      {message && <div className="toast" role="status">{message}</div>}
    </div>
  )
}

export default AppLayout
