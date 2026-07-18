import { usePlanner } from '../../context/PlannerContext'

const inputFields = [
  { key: 'routers', label: 'Core Routers / Managed Switches' },
  { key: 'firewalls', label: 'Firewalls / Load Balancers' },
  { key: 'servers', label: 'Servers (Physical + VMs)' },
  { key: 'devices', label: 'End-user Workstations' },
  { key: 'iot', label: 'IoT / Embedded Devices' },
  { key: 'apps', label: 'Internal Applications / Services' },
]

function getComplexity(total) {
  if (total < 100) return { label: 'LOW', color: '#00d4aa', time: '~6 months' }
  if (total < 500) return { label: 'MEDIUM', color: '#ffb340', time: '~12–18 months' }
  if (total < 2000) return { label: 'HIGH', color: '#ff6b35', time: '~18–24 months' }
  return { label: 'CRITICAL', color: '#ff4050', time: '~24–36 months' }
}

export default function Step1Infrastructure() {
  const { state, dispatch } = usePlanner()
  const set = (k, v) => dispatch({ type: 'SET', key: k, value: v })

  const r = parseInt(state.routers) || 0
  const f = parseInt(state.firewalls) || 0
  const s = parseInt(state.servers) || 0
  const d = parseInt(state.devices) || 0
  const io = parseInt(state.iot) || 0
  const a = parseInt(state.apps) || 0

  const totalNodes = r + f + s + d + io
  const cx = getComplexity(totalNodes)

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="flex-1">
        <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.1em' }}>
          // 01 INFRASTRUCTURE PROFILE
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-4">
          {inputFields.map(f => (
            <div key={f.key}>
              <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>{f.label}</label>
              <input type="number" min="0" value={state[f.key]}
                onChange={e => set(f.key, e.target.value)}
                onFocus={e => e.target.select()}
                className="w-full px-3 py-2 text-sm"
                style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div>
            <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>IT / NETWORK STAFF COUNT</label>
            <select value={state.itStaffSelect} onChange={e => set('itStaffSelect', e.target.value)}
              className="w-full px-3 py-2 text-sm"
              style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
              <option value="1-5">1–5 staff</option>
              <option value="6-20">6–20 staff</option>
              <option value="21-50">21–50 staff</option>
              <option value="50+">50+ staff</option>
            </select>
          </div>
          <div>
            <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>AVERAGE INFRASTRUCTURE AGE</label>
            <select value={state.infraAge} onChange={e => set('infraAge', e.target.value)}
              className="w-full px-3 py-2 text-sm"
              style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
              <option value="new">{'< 3 years (IPv6-capable)'}</option>
              <option value="mid">3–7 years (mixed)</option>
              <option value="old">{'> 7 years (legacy)'}</option>
            </select>
          </div>
        </div>

        <div className="flex justify-between">
          <button onClick={() => dispatch({ type: 'SET_STEP', step: 0 })}
            className="px-6 py-2 text-sm font-medium tracking-widest uppercase border transition-all"
            style={{ borderColor: '#1e3050', color: '#6a8aaa' }}>
            ← BACK
          </button>
          <button onClick={() => dispatch({ type: 'SET_STEP', step: 2 })}
            className="px-6 py-2 text-sm font-medium tracking-widest uppercase border-2 transition-all"
            style={{ background: '#00d4aa', color: '#080d16', borderColor: '#00d4aa', cursor: 'pointer' }}>
            NEXT →
          </button>
        </div>
      </div>

      {/* Snapshot panel */}
      <div className="w-full md:w-52 p-4 border flex-shrink-0 font-mono text-xs"
        style={{ background: '#0a1220', borderColor: '#1e3050', color: '#6a8aaa' }}>
        <div className="font-medium mb-2" style={{ color: '#dde8f5' }}>INFRASTRUCTURE SNAPSHOT</div>
        <div style={{ borderTop: '1px solid #1e3050', margin: '8px 0' }} />
        {[
          ['NETWORK DEVICES', r + f],
          ['COMPUTE NODES', s],
          ['END POINTS', d + io],
          ['SERVICES', a],
        ].map(([label, val]) => (
          <div key={label} className="flex justify-between py-0.5">
            <span>{label}</span>
            <span style={{ color: '#dde8f5' }}>{val}</span>
          </div>
        ))}
        <div style={{ borderTop: '1px solid #1e3050', margin: '8px 0' }} />
        <div className="flex justify-between py-0.5">
          <span>TOTAL NODES</span>
          <span style={{ color: '#dde8f5' }}>{totalNodes}</span>
        </div>
        <div className="flex justify-between py-0.5">
          <span>COMPLEXITY</span>
          <span style={{ color: cx.color }}>{cx.label}</span>
        </div>
        <div className="flex justify-between py-0.5">
          <span>EST. TIMELINE</span>
          <span style={{ color: '#0088ff' }}>{cx.time}</span>
        </div>
        <div style={{ borderTop: '1px solid #1e3050', margin: '8px 0' }} />
      </div>
    </div>
  )
}
