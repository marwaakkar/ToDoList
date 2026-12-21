import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router'
import { LogIn, LogOut, ChevronDown } from 'lucide-react'
import { useAuth } from '../hooks/useAuth.js'

function ProfileMenu() {
  const { user, isLoading, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef(null)

  // Fermer avec un clic à l'extérieur ou avec Échap
  useEffect(() => {
    if (!isOpen) return

    const handlePointer = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setIsOpen(false)
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('pointerdown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('pointerdown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [isOpen])

  // On attend la réponse du serveur avant d'afficher quoi que ce soit
  if (isLoading) return null

  if (!user) {
    return (
      <Link to="/login" className="profile-login">
        <LogIn size={18} />
        <span>Se connecter</span>
      </Link>
    )
  }

  const handleLogout = async () => {
    setIsOpen(false)
    await logout()
  }

  return (
    <div className="profile" ref={rootRef}>
      <button
        type="button"
        className="profile-trigger"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="profile-avatar">{user.name.charAt(0).toUpperCase()}</span>
        <span className="profile-name">{user.name}</span>
        <ChevronDown size={16} className="profile-chevron" />
      </button>

      {isOpen && (
        <div className="profile-menu" role="menu">
          <div className="profile-details">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>

          <button type="button" role="menuitem" className="profile-item" onClick={handleLogout}>
            <LogOut size={16} />
            Se déconnecter
          </button>
        </div>
      )}
    </div>
  )
}

export default ProfileMenu