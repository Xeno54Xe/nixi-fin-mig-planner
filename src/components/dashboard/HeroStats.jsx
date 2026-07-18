import { useEffect, useRef, useState } from 'react'
import AnimatedNumber from '../shared/AnimatedNumber'

const stats = [
  { value: 72.4, label: 'India IPv6 Adoption', sub: 'of mobile users (APNIC 2024)', suffix: '%', decimals: 1 },
  { value: 3, label: 'Global IPv6 Rank', sub: 'by user count', prefix: '#' },
  { value: 0.8, label: 'IPv4 Pool Remaining', sub: 'APNIC last /8', suffix: '%', decimals: 1 },
  { value: 4494, label: 'IRINN Affiliates', sub: 'active allocations' },
]

function StatCard({ stat, delay }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  const fmt = (n) => {
    if (stat.decimals) return `${stat.prefix || ''}${n.toFixed ? n.toFixed(1) : n}${stat.suffix || ''}`
    return `${stat.prefix || ''}${n.toLocaleString('en-IN')}${stat.suffix || ''}`
  }

  return (
    <div className="p-4 border"
      style={{
        background: '#0f1724', borderColor: '#1e3050',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.4s ease, transform 0.4s ease',
      }}>
      <div className="text-3xl font-semibold mb-1" style={{ color: '#00d4aa' }}>
        {visible && <AnimatedNumber value={stat.value * (stat.decimals ? 10 : 1)} duration={1000}
          format={n => fmt(n / (stat.decimals ? 10 : 1))} />}
      </div>
      <div className="text-sm font-medium" style={{ color: '#dde8f5' }}>{stat.label}</div>
      <div className="text-xs mt-1" style={{ color: '#6a8aaa' }}>{stat.sub}</div>
    </div>
  )
}

export default function HeroStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {stats.map((s, i) => <StatCard key={i} stat={s} delay={i * 80} />)}
    </div>
  )
}
