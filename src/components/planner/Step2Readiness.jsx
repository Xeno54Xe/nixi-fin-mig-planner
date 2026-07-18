import { useEffect, useState } from 'react'
import { usePlanner } from '../../context/PlannerContext'

function ReadinessBar({ label, value, delay = 0 }) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), delay + 100)
    return () => clearTimeout(t)
  }, [value, delay])

  const color = value >= 60 ? '#00d4aa' : value >= 30 ? '#ffb340' : '#ff4050'

  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span style={{ color: '#6a8aaa' }}>{label}</span>
        <span style={{ color }}>{value}%</span>
      </div>
      <div className="h-1.5 w-full" style={{ background: '#1e3050' }}>
        <div className="h-full transition-all duration-700"
          style={{ width: `${width}%`, background: color, transitionDelay: `${delay}ms` }} />
      </div>
    </div>
  )
}

export default function Step2Readiness() {
  const { state, dispatch } = usePlanner()
  const set = (k, v) => dispatch({ type: 'SET', key: k, value: v })

  const hwReadiness = state.infraAge === 'new' ? 85 : state.infraAge === 'mid' ? 50 : 20
  const swReadiness = state.ipv6Status === 'dualstack' ? 70 : state.ipv6Status === 'partial' ? 40 : 10
  const staffReadiness = state.ipv6Status === 'none' ? 15 : state.ipv6Status === 'partial' ? 45 : 75
  const upstreamReadiness = state.ispSupport === 'full' ? 90 : state.ispSupport === 'partial' ? 55 : 20
  const secReadiness = state.natUsage === 'none' ? 70 : state.natUsage === 'light' ? 45 : 20
  const overall = Math.round((hwReadiness + swReadiness + staffReadiness + upstreamReadiness + secReadiness) / 5)

  const bars = [
    { label: 'Network Hardware Readiness', value: hwReadiness },
    { label: 'Software / App Readiness', value: swReadiness },
    { label: 'Staff Knowledge', value: staffReadiness },
    { label: 'Upstream Provider Support', value: upstreamReadiness },
    { label: 'Security Posture', value: secReadiness },
  ]

  const overallColor = overall >= 60 ? '#00d4aa' : overall >= 30 ? '#ffb340' : '#ff4050'

  return (
    <div>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.1em' }}>
        // 02 CURRENT IPv6 READINESS
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-6">
        <div className="flex-1 p-4 border" style={{ background: '#0a1220', borderColor: '#1e3050' }}>
          <div className="flex justify-between items-center mb-4">
            <div className="text-xs" style={{ color: '#6a8aaa' }}>READINESS RADAR</div>
            <div className="text-2xl font-semibold" style={{ color: overallColor }}>{overall}%</div>
          </div>
          {bars.map((b, i) => <ReadinessBar key={b.label} {...b} delay={i * 100} />)}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>CURRENT IPv6 DEPLOYMENT</label>
          <select value={state.ipv6Status} onChange={e => set('ipv6Status', e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="none">None — starting from scratch</option>
            <option value="partial">Partial (lab/test only)</option>
            <option value="dualstack">Dual-stack partially deployed</option>
          </select>
        </div>
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>UPSTREAM ISP IPv6 SUPPORT</label>
          <select value={state.ispSupport} onChange={e => set('ispSupport', e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="full">Full support</option>
            <option value="partial">Partial support</option>
            <option value="none">No support yet</option>
          </select>
        </div>
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>ANNUAL IT BUDGET (₹ LAKHS)</label>
          <input type="number" min="1" value={state.itBudgetLakhs}
            onChange={e => set('itBudgetLakhs', e.target.value)}
            onFocus={e => e.target.select()}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }} />
        </div>
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>CURRENT IPv4 BLOCK SIZE</label>
          <select value={state.ipv4Block} onChange={e => set('ipv4Block', e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="small">/28–/24 (16–256 IPs)</option>
            <option value="medium">/23–/20 (512–4096 IPs)</option>
            <option value="large">/19–/16 (8k–65k IPs)</option>
            <option value="xlarge">/15 or larger</option>
          </select>
        </div>
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>NAT / CGNAT USAGE</label>
          <select value={state.natUsage} onChange={e => set('natUsage', e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="heavy">Heavy — all private addresses</option>
            <option value="light">Light — some public IPs</option>
            <option value="none">None — mostly public IPv4</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between">
        <button onClick={() => dispatch({ type: 'SET_STEP', step: 1 })}
          className="px-6 py-2 text-sm font-medium tracking-widest uppercase border"
          style={{ borderColor: '#1e3050', color: '#6a8aaa' }}>
          ← BACK
        </button>
        <button onClick={() => dispatch({ type: 'SET_STEP', step: 3 })}
          className="px-6 py-2 text-sm font-medium tracking-widest uppercase border-2"
          style={{ background: '#00d4aa', color: '#080d16', borderColor: '#00d4aa', cursor: 'pointer' }}>
          NEXT →
        </button>
      </div>
    </div>
  )
}
