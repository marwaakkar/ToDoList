import { Link } from 'react-router'
import { CheckCircle2, ArrowLeft } from 'lucide-react'

function AuthCard({ title, subtitle, children, footer }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link to="/" className="auth-back">
          <ArrowLeft size={16} />
          Continuer sans compte
        </Link>

        <span className="logo auth-logo">
          <CheckCircle2 size={28} />
          ToDoList
        </span>

        <h1>{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>

        {children}

        <p className="auth-footer">{footer}</p>
      </section>
    </main>
  )
}

export default AuthCard