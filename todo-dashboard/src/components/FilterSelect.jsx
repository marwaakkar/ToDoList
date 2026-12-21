import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'

function FilterSelect({ icon: Icon, label, value, options, allLabel, active, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef(null)

  // Option « Tous / Toutes » en premier si un libellé est fourni
  const items = allLabel ? [{ value: '', label: allLabel }, ...options] : options
  const current = items.find((item) => item.value === value) ?? items[0]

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

  const choose = (newValue) => {
    onChange(newValue)
    setIsOpen(false)
  }

  return (
    <div className={isOpen ? 'filter-select open' : 'filter-select'} ref={rootRef}>
      <button
        type="button"
        className={active ? 'filter-trigger active' : 'filter-trigger'}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`${label} : ${current.label}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {Icon && <Icon size={18} />}
        <span>{current.label}</span>
        <ChevronDown size={16} className="chevron" />
      </button>

      {isOpen && (
        <div className="filter-menu" role="listbox" aria-label={label}>
          {items.map((item) => (
            <button
              type="button"
              key={item.value}
              role="option"
              aria-selected={item.value === value}
              className={item.value === value ? 'filter-option selected' : 'filter-option'}
              onClick={() => choose(item.value)}
            >
              {item.dot && <span className={`option-dot dot-${item.dot}`} />}
              {item.label}
              {item.value === value && <Check size={16} className="check" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default FilterSelect