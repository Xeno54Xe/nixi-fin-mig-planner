import { useEffect, useState, useRef } from 'react'
import { useTracker } from '../context/TrackerContext'
import { usePlanner } from '../context/PlannerContext'
import PhaseCard from '../components/tracker/PhaseCard'

// ── helpers ──────────────────────────────────────────────────────────────────

const STATUS_ICON = { todo: '○', 'in-progress': '◑', done: '✓', blocked: '⊘' }

function buildExportText(state, stats) {
  const { total, done, inProg, blocked, pct } = stats
  const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
  const sep = '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'

  const phaseLines = state.phases.flatMap(ph => {
    const phDone = ph.tasks.filter(t => t.status === 'done').length
    const phPct  = ph.tasks.length > 0 ? Math.round(phDone / ph.tasks.length * 100) : 0
    return [
      '',
      `PHASE ${ph.num} — ${ph.name.toUpperCase()}: ${phDone}/${ph.tasks.length} complete (${phPct}%)`,
      ...ph.tasks.map(t => {
        const icon     = STATUS_ICON[t.status] || '○'
        const assignee = t.assignee ? ` [${t.assignee}]` : ''
        const due      = t.dueDate  ? ` · Due: ${t.dueDate}` : ''
        const notes    = t.notes    ? `\n        Notes: ${t.notes}` : ''
        return `  [${icon}] ${t.text}${assignee}${due}${notes}`
      }),
    ]
  })

  return [
    'IPv6 MIGRATION PROJECT TRACKER',
    sep,
    `Project:      ${state.projectName}`,
    `Organisation: ${state.orgName || '(not set)'}`,
    `Started:      ${state.startDate}`,
    `Exported:     ${today}`,
    sep,
    `OVERALL: ${done}/${total} tasks complete (${pct}%)  |  ${inProg} active  |  ${blocked} blocked`,
    ...phaseLines,
    '',
    sep,
    'Source: NIXI/IRINN IPv6 Migration Platform',
    'irinn.in  |  training.nixi.in',
  ].join('\n')
}

// ── stat card ────────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, color }) {
  return (
    <div className="p-4 border" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
      <div className="text-3xl font-semibold" style={{ color }}>{value}</div>
      <div className="text-xs mt-1" style={{ color: '#6a8aaa' }}>{label}</div>
      {sub !== undefined && (
        <div className="text-xs mt-0.5" style={{ color: '#334a66' }}>{sub}</div>
      )}
    </div>
  )
}

// ── main page ─────────────────────────────────────────────────────────────────

export default function Tracker() {
  const { state, dispatch } = useTracker()
  const { state: plannerState } = usePlanner()

  const [editingName, setEditingName]     = useState(false)
  const [copied, setCopied]               = useState(false)
  const [resetConfirm, setResetConfirm]   = useState(false)
  const [importFlash, setImportFlash]     = useState(false)
  const nameInputRef = useRef(null)

  useEffect(() => { document.title = 'IPv6 Platform — Project Tracker' }, [])

  // Focus name input when entering edit mode
  useEffect(() => {
    if (editingName && nameInputRef.current) nameInputRef.current.focus()
  }, [editingName])

  // ── aggregate stats ──
  const allTasks = state.phases.flatMap(ph => ph.tasks)
  const total   = allTasks.length
  const done    = allTasks.filter(t => t.status === 'done').length
  const inProg  = allTasks.filter(t => t.status === 'in-progress').length
  const blocked = allTasks.filter(t => t.status === 'blocked').length
  const pct     = total > 0 ? Math.round((done / total) * 100) : 0
  const stats   = { total, done, inProg, blocked, pct }

  // ── handlers ──
  function importFromPlanner() {
    const name = plannerState.orgName
    if (!name) return
    dispatch({ type: 'SET_META', payload: { orgName: name } })
    setImportFlash(true)
    setTimeout(() => setImportFlash(false), 2000)
  }

  function handleExport() {
    const text = buildExportText(state, stats)
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {})
  }

  function handleReset() {
    if (!resetConfirm) {
      setResetConfirm(true)
      // Auto-cancel confirmation after 3s if user doesn't click again
      setTimeout(() => setResetConfirm(false), 3000)
      return
    }
    dispatch({ type: 'RESET' })
    setResetConfirm(false)
  }

  const hasPlannerOrg = !!plannerState.orgName
  const isComplete = pct === 100 && total > 0

  // Stacked bar widths
  const donePct  = total > 0 ? (done  / total) * 100 : 0
  const progPct  = total > 0 ? (inProg / total) * 100 : 0

  return (
    <div
      className="p-4 md:p-6 w-full pb-20 md:pb-6"
      style={{ maxWidth: '900px', margin: '0 auto' }}
    >

      {/* ── Page header ── */}
      <div className="mb-5">
        <div className="text-xs mb-1" style={{ color: '#334a66', letterSpacing: '0.12em' }}>
          // MIGRATION PROJECT TRACKER
        </div>

        {/* Editable project name */}
        {editingName ? (
          <input
            ref={nameInputRef}
            type="text"
            value={state.projectName}
            onChange={e => dispatch({ type: 'SET_META', payload: { projectName: e.target.value } })}
            onBlur={() => setEditingName(false)}
            onKeyDown={e => { if (e.key === 'Enter') setEditingName(false) }}
            className="text-xl md:text-2xl font-semibold bg-transparent outline-none border-b w-full"
            style={{
              color: '#dde8f5',
              borderColor: '#00d4aa',
              fontFamily: 'IBM Plex Mono, monospace',
              maxWidth: '480px',
            }}
          />
        ) : (
          <h1
            className="text-xl md:text-2xl font-semibold cursor-pointer inline-flex items-center gap-2"
            style={{ color: '#dde8f5' }}
            onClick={() => setEditingName(true)}
            title="Click to rename project"
          >
            {state.projectName}
            <span className="text-sm" style={{ color: '#334a66' }}>✎</span>
          </h1>
        )}

        {/* Org + date meta */}
        <div className="flex flex-wrap items-center gap-2 mt-1 text-xs">
          {state.orgName
            ? <span style={{ color: '#6a8aaa' }}>{state.orgName}</span>
            : <span style={{ color: '#334a66' }}>No organisation linked</span>
          }
          <span style={{ color: '#334a66' }}>·</span>
          <span style={{ color: '#334a66' }}>
            Started:
            <input
              type="date"
              value={state.startDate}
              onChange={e => dispatch({ type: 'SET_META', payload: { startDate: e.target.value } })}
              className="ml-1 bg-transparent border-0 outline-none text-xs"
              style={{ color: '#334a66', fontFamily: 'IBM Plex Mono, monospace', colorScheme: 'dark' }}
            />
          </span>
        </div>
      </div>

      {/* ── Action bar ── */}
      <div className="flex flex-wrap gap-2 mb-5">
        {hasPlannerOrg && (
          <button
            onClick={importFromPlanner}
            className="text-xs px-3 py-2 border uppercase tracking-wider cursor-pointer transition-all"
            style={{
              borderColor: importFlash ? '#00d4aa' : '#1e3050',
              color: importFlash ? '#00d4aa' : '#6a8aaa',
            }}
          >
            {importFlash ? 'IMPORTED ✓' : 'IMPORT ORG FROM PLANNER'}
          </button>
        )}
        <button
          onClick={handleExport}
          className="text-xs px-3 py-2 border uppercase tracking-wider cursor-pointer transition-all"
          style={{
            borderColor: copied ? '#00d4aa' : '#1e3050',
            color: copied ? '#00d4aa' : '#6a8aaa',
          }}
        >
          {copied ? 'COPIED ✓' : 'COPY EXPORT SUMMARY'}
        </button>
        <button
          onClick={handleReset}
          className="text-xs px-3 py-2 border uppercase tracking-wider cursor-pointer transition-all"
          style={{
            borderColor: resetConfirm ? '#ff4050' : '#1e3050',
            color: resetConfirm ? '#ff4050' : '#6a8aaa',
          }}
        >
          {resetConfirm ? 'CONFIRM RESET ?' : 'RESET TO DEFAULTS'}
        </button>
        <a
          href="/planner"
          className="text-xs px-3 py-2 border uppercase tracking-wider"
          style={{ borderColor: '#1e3050', color: '#6a8aaa' }}
        >
          ← BACK TO PLANNER
        </a>
      </div>

      {/* ── Banner: prompt to complete planner first ── */}
      {!state.orgName && !hasPlannerOrg && (
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 border mb-5 text-xs"
          style={{ background: 'rgba(0,136,255,0.05)', borderColor: 'rgba(0,136,255,0.2)' }}
        >
          <span style={{ color: '#6a8aaa' }}>
            Complete the{' '}
            <strong style={{ color: '#0088ff' }}>Migration Planner</strong>{' '}
            to auto-import your organisation profile and link budget estimates.
          </span>
          <a
            href="/planner"
            className="flex-shrink-0 px-3 py-1.5 border uppercase tracking-wider text-xs"
            style={{ borderColor: '#0088ff', color: '#0088ff' }}
          >
            OPEN PLANNER →
          </a>
        </div>
      )}

      {/* ── Completion banner ── */}
      {isComplete && (
        <div
          className="flex items-center gap-3 p-3 border mb-5 text-sm"
          style={{ background: 'rgba(0,212,170,0.08)', borderColor: 'rgba(0,212,170,0.4)' }}
        >
          <span className="text-xl">✓</span>
          <span style={{ color: '#00d4aa' }}>
            All {total} tasks complete — migration project finished!
          </span>
        </div>
      )}

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <StatCard label="TOTAL TASKS"  value={total}   color="#dde8f5" />
        <StatCard label="DONE"         value={done}    color="#00d4aa" sub={`${pct}% complete`} />
        <StatCard label="IN PROGRESS"  value={inProg}  color="#0088ff" />
        <StatCard label="BLOCKED"      value={blocked} color={blocked > 0 ? '#ff4050' : '#334a66'} />
      </div>

      {/* ── Overall progress bar ── */}
      <div
        className="p-4 border mb-6"
        style={{ background: '#0f1724', borderColor: '#1e3050' }}
      >
        <div className="flex justify-between items-center mb-2 text-xs">
          <span style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>OVERALL PROGRESS</span>
          <div className="flex items-center gap-3">
            <span style={{ color: '#00d4aa' }}>{done} done</span>
            {inProg > 0 && <span style={{ color: '#0088ff' }}>{inProg} active</span>}
            {blocked > 0 && <span style={{ color: '#ff4050' }}>{blocked} blocked</span>}
            <span
              className="text-xl font-semibold"
              style={{ color: isComplete ? '#00d4aa' : '#dde8f5' }}
            >
              {pct}%
            </span>
          </div>
        </div>

        {/* Stacked bar: done (green) | in-progress (blue) | remaining (dim) */}
        <div className="relative h-3 w-full" style={{ background: '#1e3050' }}>
          {/* Done segment */}
          <div
            className="absolute left-0 top-0 h-full transition-all duration-700"
            style={{ width: `${donePct}%`, background: '#00d4aa' }}
          />
          {/* In-progress segment */}
          <div
            className="absolute top-0 h-full transition-all duration-700"
            style={{ left: `${donePct}%`, width: `${progPct}%`, background: '#0088ff' }}
          />
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-2 text-xs" style={{ color: '#334a66' }}>
          <span style={{ color: '#00d4aa' }}>■ Done</span>
          <span style={{ color: '#0088ff' }}>■ Active</span>
          <span>■ Remaining</span>
          {blocked > 0 && <span style={{ color: '#ff4050' }}>⊘ {blocked} blocked — needs attention</span>}
        </div>
      </div>

      {/* ── Per-phase cards ── */}
      {state.phases.map(phase => (
        <PhaseCard key={phase.id} phase={phase} />
      ))}

      {/* ── Footer tip ── */}
      <div className="mt-4 p-3 border text-xs" style={{ borderColor: '#1e3050', color: '#334a66' }}>
        <div className="mb-1" style={{ color: '#6a8aaa' }}>HOW TO USE</div>
        <div>
          <span style={{ color: '#334a66' }}>○ TODO</span>
          {' → '}
          <span style={{ color: '#0088ff' }}>◑ IN PROGRESS</span>
          {' → '}
          <span style={{ color: '#00d4aa' }}>✓ DONE</span>
          {' → '}
          <span style={{ color: '#ff4050' }}>⊘ BLOCKED</span>
          {' — click any status badge to cycle through states.'}
        </div>
        <div className="mt-1">
          Click <strong style={{ color: '#6a8aaa' }}>▼</strong> on a task to expand assignee, due date, and notes.
          Click a phase header to collapse/expand it.
          All changes auto-save to browser storage.
        </div>
      </div>

    </div>
  )
}
