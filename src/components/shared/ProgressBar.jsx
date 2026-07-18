export default function ProgressBar({ value, max = 100, color = '#00d4aa', height = 4, animate = true }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div style={{ background: '#1e3050', height, width: '100%' }}>
      <div
        style={{
          height: '100%',
          width: animate ? `${pct}%` : '0%',
          background: color,
          transition: animate ? 'width 0.7s cubic-bezier(0.4,0,0.2,1)' : 'none',
        }}
      />
    </div>
  )
}
