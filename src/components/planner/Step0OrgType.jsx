import { useState, useEffect, useRef } from 'react'
import { usePlanner } from '../../context/PlannerContext'

const orgTypes = [
  { id: 'isp', icon: '[≋]', label: 'ISP / Telecom', desc: 'Internet service provider or telecom operator' },
  { id: 'enterprise', icon: '[▦]', label: 'Enterprise', desc: 'Corporate or commercial organisation' },
  { id: 'government', icon: '[⌂]', label: 'Government', desc: 'Central, state, or PSU body' },
  { id: 'academic', icon: '[⊞]', label: 'Academic', desc: 'University, research institute, or school' },
]

const asciiArt = {
  isp:        ['[AS65001]', '    │    ', '[NIXI-IX]', '    │    ', '[AS65002]', '  ╱   ╲  ', '[AS] [AS]'],
  enterprise: ['  [FW]   ', '   │     ', ' [Core]  ', ' ╱    ╲  ', '[Edge] [DMZ]', '  │      ', '[Users]  '],
  government: ['  [DC1]  ', '    ║    ', '[Gov-IX] ', '    ║    ', '  [DC2]  ', '  ╱   ╲  ', '[NIC][CERT]'],
  academic:   ['[Campus] ', '   │     ', '[ERNET]  ', '   │     ', '[Internet]', '  │      ', '[NKN]   '],
}

export default function Step0OrgType() {
  const { state, dispatch } = usePlanner()
  const [blinkChars, setBlinkChars] = useState({})
  const intervalRef = useRef(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const idx = Math.floor(Math.random() * 5)
      setBlinkChars(p => ({ ...p, [idx]: !p[idx] }))
    }, 900)
    return () => clearInterval(intervalRef.current)
  }, [])

  const set = (k, v) => dispatch({ type: 'SET', key: k, value: v })

  const lines = asciiArt[state.orgType] || asciiArt.isp

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Left */}
      <div className="flex-1">
        <div className="text-xs mb-2 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.1em' }}>
          // SELECT ORGANISATION TYPE
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {orgTypes.map(ot => (
            <button key={ot.id}
              onClick={() => set('orgType', ot.id)}
              className="p-4 border text-left transition-all cursor-pointer"
              style={{
                background: state.orgType === ot.id ? 'rgba(0,212,170,0.08)' : '#0f1724',
                borderColor: state.orgType === ot.id ? '#00d4aa' : '#1e3050',
                color: state.orgType === ot.id ? '#00d4aa' : '#dde8f5',
              }}>
              <div className="text-2xl mb-2 font-mono" style={{ letterSpacing: '-0.05em' }}>{ot.icon}</div>
              <div className="text-sm font-medium mb-1">{ot.label}</div>
              <div className="text-xs" style={{ color: state.orgType === ot.id ? 'rgba(0,212,170,0.7)' : '#6a8aaa' }}>
                {ot.desc}
              </div>
            </button>
          ))}
        </div>

        <div className="space-y-3 mb-6">
          <div>
            <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>ORGANISATION NAME</label>
            <input type="text" value={state.orgName}
              onChange={e => set('orgName', e.target.value)}
              placeholder="e.g. Acme Broadband Ltd."
              className="w-full px-3 py-2 text-sm"
              style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }} />
          </div>
          <div>
            <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>CITY / REGION</label>
            <select value={state.city} onChange={e => set('city', e.target.value)}
              className="w-full px-3 py-2 text-sm"
              style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
              <option value="metro">Metro (Mumbai, Delhi, Bangalore, Chennai, Hyderabad)</option>
              <option value="tier2">Tier-2 City</option>
              <option value="tier3">Tier-3 / Rural</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            disabled={!state.orgType}
            onClick={() => dispatch({ type: 'SET_STEP', step: 1 })}
            className="px-6 py-2 text-sm font-medium tracking-widest uppercase border-2 transition-all"
            style={{
              background: state.orgType ? '#00d4aa' : 'transparent',
              color: state.orgType ? '#080d16' : '#334a66',
              borderColor: state.orgType ? '#00d4aa' : '#334a66',
              cursor: state.orgType ? 'pointer' : 'not-allowed',
            }}>
            PROCEED →
          </button>
        </div>
      </div>

      {/* Right: ASCII art */}
      <div className="w-full md:w-48 p-4 border flex-shrink-0"
        style={{ background: '#0a1220', borderColor: '#1e3050' }}>
        <div className="text-xs mb-3" style={{ color: '#334a66' }}>TOPOLOGY PREVIEW</div>
        <div className="font-mono text-xs leading-6" style={{ color: '#00d4aa', minHeight: '160px' }}>
          {lines.map((line, i) => (
            <div key={i} style={{ opacity: blinkChars[i] ? 0.4 : 1, transition: 'opacity 0.2s' }}>
              {line}
            </div>
          ))}
        </div>
        <div className="mt-4 text-xs" style={{ color: '#334a66' }}>
          {state.orgType ? `TYPE: ${state.orgType.toUpperCase()}` : 'SELECT TYPE →'}
        </div>
      </div>
    </div>
  )
}
