import { Menu, Plus, Search, X } from 'lucide-react'
import ProfileMenu from './ProfileMenu.jsx'

function Navbar({ onMenuClick, onAddClick, search, onSearchChange }) {
  return (
    <header className="navbar">
      <button className="icon-button mobile-only" onClick={onMenuClick} aria-label="Ouvrir le menu">
        <Menu size={22} />
      </button>

      <div className="search-box" role="search">
        <Search size={18} className="search-icon" aria-hidden="true" />
        <input
          type="text"
          className="search-input"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Rechercher une tâche..."
          aria-label="Rechercher une tâche"
        />
        {search && (
          <button
            type="button"
            className="search-clear"
            onClick={() => onSearchChange('')}
            aria-label="Effacer la recherche"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <button className="primary-button add-button" onClick={onAddClick}>
        <Plus size={18} />
        <span>Créer une tâche</span>
      </button>

      <ProfileMenu />
    </header>
  )
}

export default Navbar