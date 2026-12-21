import { Tag, CircleDot, Flag } from 'lucide-react'
import FilterSelect from './FilterSelect.jsx'
import { PRIORITIES } from '../utils/constants.js'

const PRIORITY_LABELS = {
  Low: 'Basse',
  Medium: 'Moyenne',
  High: 'Haute',
}

function FilterBar({ filters, categories, onChange }) {
  const fields = [
    {
      name: 'category',
      icon: Tag,
      label: 'Catégorie',
      allLabel: 'Toutes les catégories',
      options: categories.map((category) => ({ value: category, label: category })),
    },
    {
      name: 'status',
      icon: CircleDot,
      label: 'Statut',
      allLabel: 'Tous les statuts',
      options: [
        { value: 'todo', label: 'À faire', dot: 'todo' },
        { value: 'in-progress', label: 'En cours', dot: 'in-progress' },
        { value: 'done', label: 'Terminées', dot: 'done' },
        { value: 'overdue', label: 'En retard', dot: 'overdue' },
      ],
    },
    {
      name: 'priority',
      icon: Flag,
      label: 'Priorité',
      allLabel: 'Toutes les priorités',
      options: PRIORITIES.map((priority) => ({
        value: priority,
        label: PRIORITY_LABELS[priority] ?? priority,
        dot: priority.toLowerCase(),
      })),
    },
  ]

  const sortOptions = [
    { value: 'asc', label: 'Date croissante' },
    { value: 'desc', label: 'Date décroissante' },
  ]

  return (
    <div className="filter-bar">
      {fields.map(({ name, icon, label, allLabel, options }) => (
        <FilterSelect
          key={name}
          icon={icon}
          label={label}
          allLabel={allLabel}
          options={options}
          value={filters[name]}
          active={Boolean(filters[name])}
          onChange={(value) => onChange(name, value)}
        />
      ))}

      <FilterSelect
        label="Tri"
        options={sortOptions}
        value={filters.sort}
        active={filters.sort !== 'asc'}
        onChange={(value) => onChange('sort', value)}
      />
    </div>
  )
}

export default FilterBar