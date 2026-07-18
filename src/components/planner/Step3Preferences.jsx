import { useState } from 'react'
import { usePlanner } from '../../context/PlannerContext'
import { calculate } from '../../utils/calculations'

const strategyInfo = {
  dualstack: {
    text: 'Run IPv4 and IPv6 simultaneously across all infrastructure. All devices get both address types. Zero disruption to existing IPv4 services during transition. Highest operational cost during overlap period but lowest risk. Recommended for most organisations.',
    pros: 'Safe, reversible, ISP-independent',
    cons: 'Double management overhead, temporary cost increase',
  },
  tunnel: {
    text: 'Encapsulate IPv6 traffic inside IPv4 packets across IPv4-only backbone. Low hardware cost — only edge devices need upgrading. Adds 10–40ms latency per tunnel hop. Good for reaching isolated IPv6 islands without full network upgrade.',
    pros: 'Low cost, no core hardware changes',
    cons: 'Latency overhead, harder to debug, not scalable',
  },
  nat64: {
    text: 'Deploy a translation layer between IPv6-only clients and legacy IPv4 servers. Enables greenfield IPv6-only networks to reach IPv4 content. More complex to configure and troubleshoot than dual-stack.',
    pros: 'Enables IPv6-only networks, no client-side changes',
    cons: 'Breaks end-to-end connectivity, complex DNS config',
  },
  fullcut: {
    text: 'Decommission IPv4 entirely. Maximum long-term efficiency — one protocol to manage, simpler routing tables, no NAT. Highest short-term risk. Every application, upstream provider, and partner must be 100% IPv6-ready before cutover day.',
    pros: 'Maximum efficiency, simplest long-term ops',
    cons: 'Highest risk, requires 100% stack readiness',
  },
}

export default function Step3Preferences() {
  const { state, dispatch } = usePlanner()
  const set = (k, v) => dispatch({ type: 'SET', key: k, value: v })
  const [calculating, setCalculating] = useState(false)

  function handleCalculate() {
    setCalculating(true)
    setTimeout(() => {
      const results = calculate(state)
      dispatch({ type: 'SET_RESULTS', results })
      dispatch({ type: 'SET_STEP', step: 4 })
      setCalculating(false)
    }, 600)
  }

  const info = strategyInfo[state.strategy] || strategyInfo.dualstack

  return (
    <div>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.1em' }}>
        // 03 MIGRATION PARAMETERS
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>MIGRATION TIMELINE</label>
          <select value={state.timeline} onChange={e => set('timeline', e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="fast">Fast — 6 months</option>
            <option value="medium">Moderate — 12–18 months (recommended)</option>
            <option value="slow">Gradual — 24–36 months</option>
          </select>
        </div>
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>TRANSITION STRATEGY</label>
          <select value={state.strategy} onChange={e => set('strategy', e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="dualstack">Dual-stack (recommended)</option>
            <option value="tunnel">Tunnelling (6in4/Teredo)</option>
            <option value="nat64">NAT64 / DNS64</option>
            <option value="fullcut">Full cutover (IPv6-only)</option>
          </select>
        </div>
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>IMPLEMENTATION MODE</label>
          <select value={state.implMode} onChange={e => set('implMode', e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="inhouse">In-house</option>
            <option value="hybrid">Hybrid (in-house + consultant)</option>
            <option value="outsourced">Fully outsourced</option>
          </select>
        </div>
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>IRINN IPv6 BLOCK</label>
          <select value={state.irinnBlock} onChange={e => set('irinnBlock', e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="yes">Yes — request /32 or /48 from IRINN</option>
            <option value="existing">Already have allocation</option>
            <option value="no">No — using provider space</option>
          </select>
        </div>
      </div>

      {/* Strategy info panel */}
      <div className="p-4 border mb-6 transition-all duration-300"
        style={{ background: 'rgba(0,136,255,0.05)', borderColor: 'rgba(0,136,255,0.2)' }}>
        <div className="text-xs mb-2" style={{ color: '#0088ff', letterSpacing: '0.08em' }}>
          STRATEGY: {state.strategy.toUpperCase()}
        </div>
        <p className="text-sm mb-3" style={{ color: '#dde8f5', lineHeight: 1.6 }}>{info.text}</p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <span style={{ color: '#00d4aa' }}>PROS: </span>
            <span style={{ color: '#6a8aaa' }}>{info.pros}</span>
          </div>
          <div>
            <span style={{ color: '#ff6b35' }}>CONS: </span>
            <span style={{ color: '#6a8aaa' }}>{info.cons}</span>
          </div>
        </div>
      </div>

      <button onClick={handleCalculate} disabled={calculating}
        className="w-full py-3.5 text-sm font-bold tracking-widest uppercase mb-4"
        style={{ background: '#00d4aa', color: '#080d16', cursor: 'pointer', letterSpacing: '0.15em', fontSize: '13px' }}>
        {calculating ? <span>CALCULATING<span className="blink">_</span></span> : 'CALCULATE BUDGET'}
      </button>

      <div className="flex justify-start">
        <button onClick={() => dispatch({ type: 'SET_STEP', step: 2 })}
          className="px-6 py-2 text-sm font-medium tracking-widest uppercase border"
          style={{ borderColor: '#1e3050', color: '#6a8aaa' }}>
          ← BACK
        </button>
      </div>
    </div>
  )
}
