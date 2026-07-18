import { useEffect, useState, useRef } from 'react'
import { usePlanner } from '../../context/PlannerContext'
import { fmtL, fmtDate } from '../../utils/formatters'
import CopyButton from '../shared/CopyButton'
import { calculate } from '../../utils/calculations'

const easeOutExpo = t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t)

function CountUp({ value, duration = 1200, prefix = '₹' }) {
  const [display, setDisplay] = useState(0)
  const rafRef = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    startRef.current = null
    function step(ts) {
      if (!startRef.current) startRef.current = ts
      const p = Math.min((ts - startRef.current) / duration, 1)
      setDisplay(Math.round(easeOutExpo(p) * value))
      if (p < 1) rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [value, duration])

  return <span>{prefix}{display.toLocaleString('en-IN')}</span>
}

function Bar({ comp, pct, delay, animate }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-xs mb-1">
        <span style={{ color: '#dde8f5' }}>{comp.name}</span>
        <div className="flex gap-3">
          <span style={{ color: comp.color }}>{fmtL(comp.value)}</span>
          <span style={{ color: '#334a66' }}>{pct.toFixed(1)}%</span>
        </div>
      </div>
      <div className="h-0.5 w-full" style={{ background: '#1e3050' }}>
        <div className="h-full transition-all duration-700"
          style={{ width: animate ? `${pct}%` : '0%', background: comp.color, transitionDelay: `${delay}ms` }} />
      </div>
    </div>
  )
}

const phaseActivities = {
  ph1: ['Baseline network audit', 'IRINN IPv6 block allocation', 'Staff training (NIXI Academy)', 'Lab / test environment setup', 'Vendor evaluation'],
  ph2: ['Core router & firewall upgrade', 'DNS AAAA record deployment', 'Application IPv6 testing', 'Dual-stack rollout on production', 'ISP upstream coordination'],
  ph3: ['End-device migration', 'Security policy rewrite for IPv6', 'RPKI / ROA configuration', 'Legacy IPv4 decommission planning', 'Monitoring & alerting setup'],
}

export default function Step4Results() {
  const { state, dispatch } = usePlanner()
  const r = state.results
  const [barsAnimate, setBarsAnimate] = useState(false)
  const [showCompare, setShowCompare] = useState(false)
  const [cmpTimeline, setCmpTimeline] = useState(state.timeline)
  const [cmpImpl, setCmpImpl] = useState(state.implMode)

  useEffect(() => {
    const t = setTimeout(() => setBarsAnimate(true), 100)
    return () => clearTimeout(t)
  }, [])

  if (!r) return <div style={{ color: '#6a8aaa' }}>No results. Complete the wizard first.</div>

  const orgLabel = { isp: 'ISP/TELECOM', enterprise: 'ENTERPRISE', government: 'GOVERNMENT', academic: 'ACADEMIC' }

  // Compare scenario calc
  const cmpResults = calculate({ ...state, timeline: cmpTimeline, implMode: cmpImpl })
  const delta = cmpResults.total - r.total

  function getCopySummary() {
    const top5 = r.components.slice(0, 5).map((c, i) => `${i + 1}. ${c.name}: ${fmtL(c.value)}`).join('\n')
    return `IPv6 MIGRATION BUDGET ESTIMATE
Generated: ${fmtDate()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Organisation: ${r.orgName || 'Unknown'} (${orgLabel[r.orgType] || r.orgType}) — ${r.city}
TOTAL ESTIMATE: ${fmtL(r.total)}  (range: ${fmtL(r.low)}–${fmtL(r.high)})
Payback period: ${r.roiYears || 'N/A'} years
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TOP 5 COSTS:
${top5}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PHASED PLAN:
Phase 1 (Plan & Prepare): ${fmtL(r.phase1)} · ${r.durations[0]}
Phase 2 (Deploy & Test):  ${fmtL(r.phase2)} · ${r.durations[1]}
Phase 3 (Migrate & Harden): ${fmtL(r.phase3)} · ${r.durations[2]}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COST OF DELAYING: ${fmtL(r.totalDelay)}/yr
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Source: NIXI/IRINN IPv6 Migration Platform
irinn.in | training.nixi.in`
  }

  const statCards = [
    { label: 'Hardware Spend', value: fmtL(r.hardware), color: '#00d4aa' },
    { label: 'People & Services', value: fmtL(r.training + r.consulting), color: '#9d6aff' },
    { label: 'Software & Testing', value: fmtL(r.software + r.testing), color: '#0088ff' },
    { label: 'Payback Period', value: r.roiYears ? `${r.roiYears} yrs` : 'N/A', color: '#ffb340' },
    { label: 'Staff to Train', value: r.itStaff, color: '#ff6b35' },
    { label: 'Migration Timeline', value: state.timeline === 'fast' ? '6 mo' : state.timeline === 'medium' ? '12–18 mo' : '24–36 mo', color: '#4fc3f7' },
  ]

  return (
    <div>
      {/* Hero */}
      <div className="p-5 border mb-6" style={{ background: '#0a1220', borderColor: '#00d4aa' }}>
        <div className="text-xs mb-2" style={{ color: '#6a8aaa', letterSpacing: '0.1em' }}>
          ESTIMATED MIGRATION BUDGET
        </div>
        <div className="border-b mb-3" style={{ borderColor: '#1e3050' }} />
        <div className="text-4xl md:text-5xl font-semibold mb-2" style={{ color: '#00d4aa' }}>
          <CountUp value={r.total} />
        </div>
        <div className="text-sm mb-2" style={{ color: '#6a8aaa' }}>
          range: <span style={{ color: '#dde8f5' }}>{fmtL(r.low)}</span> – <span style={{ color: '#dde8f5' }}>{fmtL(r.high)}</span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span style={{ color: '#dde8f5' }}>{r.orgName || 'Your Organisation'}</span>
          <span style={{ color: '#334a66' }}>·</span>
          <span className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(0,212,170,0.1)', color: '#00d4aa', border: '1px solid rgba(0,212,170,0.3)' }}>
            {orgLabel[r.orgType] || r.orgType}
          </span>
          <span style={{ color: '#334a66' }}>·</span>
          <span style={{ color: '#6a8aaa' }}>{r.city?.toUpperCase()}</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {statCards.map((c, i) => (
          <div key={i} className="p-3 border"
            style={{
              background: '#0f1724', borderColor: '#1e3050',
              opacity: 1,
              animation: `fadeSlideUp 0.4s ease ${i * 60}ms both`,
            }}>
            <div className="text-xs mb-1" style={{ color: '#6a8aaa' }}>{c.label}</div>
            <div className="text-xl font-semibold" style={{ color: c.color }}>{c.value}</div>
          </div>
        ))}
      </div>

      {/* Cost breakdown */}
      <div className="p-4 border mb-6" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
        <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
          COST BREAKDOWN BY COMPONENT
        </div>
        {r.components.map((comp, i) => (
          <Bar key={comp.name} comp={comp} pct={comp.value / r.total * 100}
            delay={i * 80} animate={barsAnimate} />
        ))}
      </div>

      {/* Phased rollout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        {[
          { num: '01', name: 'Plan & Prepare', cost: r.phase1, dur: r.durations[0], acts: phaseActivities.ph1 },
          { num: '02', name: 'Deploy & Test', cost: r.phase2, dur: r.durations[1], acts: phaseActivities.ph2 },
          { num: '03', name: 'Migrate & Harden', cost: r.phase3, dur: r.durations[2], acts: phaseActivities.ph3 },
        ].map(ph => (
          <div key={ph.num} className="p-4 border" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
            <div className="text-xs mb-1" style={{ color: '#334a66' }}>PHASE {ph.num}</div>
            <div className="text-sm font-medium mb-2" style={{ color: '#dde8f5' }}>{ph.name}</div>
            <div className="text-xl font-semibold mb-1" style={{ color: '#0088ff' }}>{fmtL(ph.cost)}</div>
            <div className="text-xs mb-3" style={{ color: '#6a8aaa' }}>{ph.dur}</div>
            <ul className="text-xs space-y-1">
              {ph.acts.map(a => (
                <li key={a} style={{ color: '#6a8aaa' }}>· {a}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ROI panel */}
      <div className="p-4 border mb-4"
        style={{ background: 'rgba(0,212,170,0.05)', borderColor: 'rgba(0,212,170,0.2)' }}>
        <div className="text-xs mb-3 font-medium" style={{ color: '#00d4aa', letterSpacing: '0.08em' }}>
          ROI & COST-BENEFIT ANALYSIS
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: 'Annual NAT/CGNAT saving', value: fmtL(r.natSaving) + '/yr', color: '#00d4aa' },
            { label: 'Security cost reduction', value: fmtL(r.secSaving) + '/yr', color: '#00d4aa' },
            { label: 'IPv4 block market value', value: fmtL(r.ipLeaseVal) + '/yr', color: '#0088ff' },
            { label: 'Total annual benefit', value: fmtL(r.annualBenefit) + '/yr', color: '#00d4aa' },
            { label: 'Payback period', value: r.roiYears ? `${r.roiYears} years` : 'N/A', color: '#dde8f5' },
            { label: 'Net benefit (5 years)', value: fmtL(Math.abs(r.net5yr)), color: r.net5yr >= 0 ? '#00d4aa' : '#ff4050' },
          ].map(m => (
            <div key={m.label}>
              <div className="text-xs mb-1" style={{ color: '#6a8aaa' }}>{m.label}</div>
              <div className="text-base font-semibold" style={{ color: m.color }}>{m.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Delay cost panel */}
      <div className="p-4 border mb-6"
        style={{ background: 'rgba(255,64,80,0.05)', borderColor: 'rgba(255,64,80,0.2)' }}>
        <div className="text-xs mb-3 font-medium" style={{ color: '#ff4050', letterSpacing: '0.08em' }}>
          ⚠ COST OF NOT MIGRATING (PER YEAR)
        </div>
        {[
          ['CGNAT/NAT operational overhead', r.delayCGNAT],
          ['IPv4 address acquisition / lease cost', r.delayIPv4],
          ['Security risk premium', r.delayRisk],
        ].map(([label, val]) => (
          <div key={label} className="flex justify-between text-sm py-1 border-b"
            style={{ borderColor: 'rgba(255,64,80,0.15)' }}>
            <span style={{ color: '#6a8aaa' }}>{label}</span>
            <span style={{ color: '#dde8f5' }}>{fmtL(val)}/yr</span>
          </div>
        ))}
        <div className="flex justify-between text-base font-semibold pt-2">
          <span style={{ color: '#ff4050' }}>Total cost of delaying</span>
          <span style={{ color: '#ff4050' }}>{fmtL(r.totalDelay)}/yr</span>
        </div>
        <p className="text-xs mt-3" style={{ color: '#6a8aaa' }}>
          Every year of delay costs approximately <span style={{ color: '#ff4050' }}>{fmtL(r.totalDelay)}</span>.
          Over 3 years that's <span style={{ color: '#ff4050' }}>{fmtL(r.totalDelay * 3)}</span> —{' '}
          <span style={{ color: '#ff6b35' }}>{Math.round(r.totalDelay * 3 / r.total * 100)}%</span> of your migration budget wasted.
        </p>
      </div>

      {/* Compare modal */}
      {showCompare && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(8,13,22,0.85)', backdropFilter: 'blur(4px)' }}>
          <div className="p-6 border w-full max-w-xl mx-4" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
            <div className="text-xs mb-4 font-medium flex justify-between" style={{ color: '#6a8aaa' }}>
              <span>COMPARE SCENARIO</span>
              <button onClick={() => setShowCompare(false)} style={{ color: '#ff4050' }}>✕</button>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs mb-2" style={{ color: '#00d4aa' }}>CURRENT</div>
                <div className="text-2xl font-semibold" style={{ color: '#00d4aa' }}>{fmtL(r.total)}</div>
                <div className="text-xs mt-1" style={{ color: '#6a8aaa' }}>{state.timeline} · {state.implMode}</div>
              </div>
              <div>
                <div className="text-xs mb-2" style={{ color: '#0088ff' }}>ADJUSTED</div>
                <div className="text-2xl font-semibold" style={{ color: '#0088ff' }}>{fmtL(cmpResults.total)}</div>
                <div className="text-xs mt-1" style={{ color: delta <= 0 ? '#00d4aa' : '#ff4050' }}>
                  {delta <= 0 ? `Save ${fmtL(-delta)}` : `+${fmtL(delta)} more`}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>TIMELINE</label>
                <select value={cmpTimeline} onChange={e => setCmpTimeline(e.target.value)}
                  className="w-full px-3 py-2 text-sm"
                  style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
                  <option value="fast">Fast — 6 months</option>
                  <option value="medium">Moderate — 12–18 months</option>
                  <option value="slow">Gradual — 24–36 months</option>
                </select>
              </div>
              <div>
                <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>IMPLEMENTATION</label>
                <select value={cmpImpl} onChange={e => setCmpImpl(e.target.value)}
                  className="w-full px-3 py-2 text-sm"
                  style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
                  <option value="inhouse">In-house</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="outsourced">Fully outsourced</option>
                </select>
              </div>
            </div>
            <button onClick={() => setShowCompare(false)}
              className="w-full py-2 text-sm border"
              style={{ borderColor: '#1e3050', color: '#6a8aaa' }}>
              CLOSE
            </button>
          </div>
        </div>
      )}

      {/* Start Tracking CTA */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border mb-5"
        style={{ background: 'rgba(0,212,170,0.05)', borderColor: 'rgba(0,212,170,0.25)' }}>
        <div>
          <div className="text-sm font-medium mb-0.5" style={{ color: '#00d4aa' }}>
            Budget estimated — now track your execution
          </div>
          <div className="text-xs" style={{ color: '#6a8aaa' }}>
            Open the Project Tracker to manage your 25-task migration checklist across all 3 phases.
          </div>
        </div>
        <a href="/tracker"
          className="flex-shrink-0 px-5 py-2 text-sm font-medium tracking-widest uppercase"
          style={{ background: '#00d4aa', color: '#080d16', whiteSpace: 'nowrap' }}>
          START TRACKING →
        </a>
      </div>

      {/* Action bar */}
      <div className="flex flex-wrap gap-3 mb-6 no-print">
        <button onClick={() => window.print()}
          className="px-4 py-2 text-sm font-medium tracking-widest uppercase border"
          style={{ borderColor: '#1e3050', color: '#6a8aaa' }}>
          PRINT / EXPORT PDF
        </button>
        <button onClick={() => setShowCompare(true)}
          className="px-4 py-2 text-sm font-medium tracking-widest uppercase border"
          style={{ borderColor: '#0088ff', color: '#0088ff' }}>
          COMPARE SCENARIO
        </button>
        <button onClick={() => dispatch({ type: 'SET_STEP', step: 0 })}
          className="px-4 py-2 text-sm font-medium tracking-widest uppercase border"
          style={{ borderColor: '#1e3050', color: '#6a8aaa' }}>
          RECALCULATE
        </button>
        <CopyButton getText={getCopySummary}
          className="px-4 py-2 text-sm font-medium tracking-widest uppercase border"
          style={{ borderColor: '#00d4aa', color: '#00d4aa' }}>
          COPY SUMMARY
        </CopyButton>
      </div>

      {/* Footer */}
      <div className="border-t pt-4 text-xs" style={{ borderColor: '#1e3050', color: '#334a66' }}>
        <p>Estimates based on Indian market rates (2025). Hardware: Cisco/Juniper India distributor pricing.</p>
        <p>Training: NIXI Academy / APNIC IPv6 certification rates (training.nixi.in).</p>
        <p>Labor multiplier: metro 1.3× · tier-2 1.0× · tier-3 0.75×. IPv4 market: APNIC transfer market data.</p>
        <p>IRINN affiliation: irinn.in. This is a planning estimate. Final costs depend on vendor selection and procurement.</p>
      </div>
    </div>
  )
}
