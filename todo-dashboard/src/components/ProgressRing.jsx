function ProgressRing({ value, size = 168, stroke = 18 }) {
  const center = size / 2
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - value / 100)

  return (
    <svg
      className="progress-ring"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`Progression ${value}%`}
    >
      <g transform={`rotate(-90 ${center} ${center})`}>
        <circle className="ring-track" cx={center} cy={center} r={radius} strokeWidth={stroke} fill="none" />
        <circle
          className="ring-bar"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </g>
      <text className="ring-value" x={center} y={center} textAnchor="middle" dominantBaseline="central">
        {value}%
      </text>
    </svg>
  )
}

export default ProgressRing