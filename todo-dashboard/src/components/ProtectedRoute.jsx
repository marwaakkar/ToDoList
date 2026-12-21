
import { useContext } from 'react'
import { Navigate } from 'react-router'
import { AuthContext } from '../context/authContext.js'

function ProtectedRoute({ children }) {
  const { user, isLoading } = useContext(AuthContext)

  if (isLoading) {
    return <p>Chargement...</p>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
