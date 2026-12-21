import { useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'

const WEEKDAYS = ['lu', 'ma', 'me', 'je', 've', 'sa', 'di']

const pad = (number) => String(number).padStart(2, '0')

// Date -> « AAAA-MM-JJ » (heure locale)
const toValue = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

// « AAAA-MM-JJ » -> Date (à minuit, heure locale)
const fromValue = (value) => {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function DatePicker({ id, value, onChange }) {
  const selected = value ? fromValue(value) : null
  const todayValue = toValue(new Date())

  const [isOpen, setIsOpen] = useState(false)
  // Mois affiché dans le calendrier
  const [view, setView] = useState(() => {
    const base = selected ?? new Date()
    return { year: base.getFullYear(), month: base.getMonth() }
  })

  const toggle = () => {
    if (!isOpen) {
      // À l'ouverture : on affiche le mois de la date choisie (ou le mois actuel)
      const base = selected ?? new Date()
      setView({ year: base.getFullYear(), month: base.getMonth() })
    }
    setIsOpen(!isOpen)
  }

  const changeMonth = (delta) => {
    setView(({ year, month }) => {
      const date = new Date(year, month + delta, 1)
      return { year: date.getFullYear(), month: date.getMonth() }
    })
  }

  const pick = (newValue) => {
    onChange(newValue)
    setIsOpen(false)
  }

  // Le calendrier commence le lundi : 0 = lundi ... 6 = dimanche
  const firstWeekday = (new Date(view.year, view.month, 1).getDay() + 6) % 7
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
  const days = Array.from({ length: daysInMonth }, (_, index) => index + 1)

  const monthLabel = new Date(view.year, view.month, 1).toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="datepicker">
      <button
        type="button"
        id={id}
        className="datepicker-trigger"
        aria-expanded={isOpen}
        onClick={toggle}
      >
        <CalendarDays size={18} />
        <span className={selected ? '' : 'datepicker-placeholder'}>
          {selected
            ? selected.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
            : 'Choisir une date'}
        </span>
      </button>

      {isOpen && (
        <div className="calendar">
          <div className="calendar-header">
            <button type="button" className="calendar-nav" onClick={() => changeMonth(-1)} aria-label="Mois précédent">
              <ChevronLeft size={18} />
            </button>
            <span className="calendar-title">{monthLabel}</span>
            <button type="button" className="calendar-nav" onClick={() => changeMonth(1)} aria-label="Mois suivant">
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="calendar-grid">
            {WEEKDAYS.map((weekday) => (
              <span key={weekday} className="calendar-weekday">{weekday}</span>
            ))}

            {Array.from({ length: firstWeekday }, (_, index) => (
              <span key={`blank-${index}`} />
            ))}

            {days.map((day) => {
              const dayValue = toValue(new Date(view.year, view.month, day))
              const className = [
                'calendar-day',
                dayValue === value && 'selected',
                dayValue === todayValue && 'today',
              ]
                .filter(Boolean)
                .join(' ')

              return (
                <button
                  type="button"
                  key={day}
                  className={className}
                  aria-pressed={dayValue === value}
                  onClick={() => pick(dayValue)}
                >
                  {day}
                </button>
              )
            })}
          </div>

          <div className="calendar-footer">
            <button type="button" className="calendar-link" onClick={() => pick('')}>
              Effacer
            </button>
            <button type="button" className="calendar-link" onClick={() => pick(todayValue)}>
              Aujourd'hui
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default DatePicker