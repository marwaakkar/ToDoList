import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  CalendarClock,
  CircleCheckBig,
} from 'lucide-react'

export const navItems = [
  { path: '/', label: 'Tableau de bord', icon: LayoutDashboard },
  { path: '/tasks', label: 'Toutes les tâches', icon: ListTodo },
  { path: '/today', label: "Aujourd'hui", icon: CalendarDays },
  { path: '/upcoming', label: 'À venir', icon: CalendarClock },
  { path: '/completed', label: 'Terminées', icon: CircleCheckBig },
]