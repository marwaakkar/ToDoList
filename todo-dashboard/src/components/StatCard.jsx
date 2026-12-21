function StatCard({ label, value, icon: Icon, tone }) {
  return (
    <article className={`stat-card tone-${tone}`}>
      <div className="stat-head">
        <span className="stat-icon">
          <Icon size={18} />
        </span>
        <span className="stat-label">{label}</span>
      </div>
      <strong className="stat-value">{value}</strong>
    </article>
  )
}

export default StatCard