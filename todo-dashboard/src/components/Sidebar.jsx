import { NavLink, Link } from 'react-router'
import { CheckCircle2, X, LogOut, LogIn } from 'lucide-react'
import { navItems } from '../utils/navigation.js'
import { useAuth } from '../hooks/useAuth.js'

function Sidebar({ isOpen, onClose }) {
  const { user, isLoading, logout } = useAuth()

  return (
    <aside className={isOpen ? 'sidebar open' : 'sidebar'}>
      <div className="sidebar-header">
        <span className="logo">
          <CheckCircle2 size={24} />
          ToDoList
        </span>
        <button className="icon-button mobile-only" onClick={onClose} aria-label="Fermer le menu">
          <X size={20} />
        </button>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink key={path} to={path} end className="nav-link" onClick={onClose}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {!isLoading && (
        <div className="sidebar-footer">
          {user ? (
            <>
              <div className="user-info">
                <span className="user-avatar">{user.name.charAt(0).toUpperCase()}</span>
                <div className="user-text">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </div>
              </div>

              <button
                className="logout-button"
                onClick={logout}
                aria-label="Se déconnecter"
                title="Se déconnecter"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <div className="guest-box">
              <Link to="/login" className="guest-login" onClick={onClose}>
                <LogIn size={18} />
                Se connecter
              </Link>
              <Link to="/register" className="guest-register" onClick={onClose}>
                Créer un compte
              </Link>
            </div>
          )}
        </div>
      )}
    </aside>
  )
}

export default Sidebar