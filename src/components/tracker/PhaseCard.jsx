import { useTracker } from '../../context/TrackerContext'
import TaskItem from './TaskItem'

export default function PhaseCard({ phase }) {
  const { dispatch } = useTracker()

  const total   = phase.tasks.length
  const done    = phase.tasks.filter(t => t.status === 'done').length
  const inProg  = phase.tasks.filter(t => t.status === 'in-progress').length
  const blocked = phase.tasks.filter(t => t.status === 'blocked').length
  const pct     = total > 0 ? Math.round((done / total) * 100) : 0

  function addTask() {
    dispatch({ type: 'ADD_TASK', phaseId: phase.id })
    // Ensure phase is not collapsed when we add a task
    if (phase.collapsed) dispatch({ type: 'TOGGLE_PHASE', phaseId: phase.id })
  }

  function togglePhase() {
    dispatch({ type: 'TOGGLE_PHASE', phaseId: phase.id })
  }

  return (
    <div className="border mb-4" style={{ borderColor: '#1e3050', background: '#0f1724' }}>

      {/* ── Phase header (click to collapse/expand) ── */}
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer select-none"
        style={{ borderBottom: phase.collapsed ? 'none' : '1px solid #1e3050' }}
        onClick={togglePhase}
      >
        {/* Phase label */}
        <div className="flex-shrink-0" style={{ minWidth: '140px' }}>
          <div className="text-xs" style={{ color: '#334a66', letterSpacing: '0.1em' }}>
            PHASE {phase.num}
          </div>
          <div className="text-sm font-medium" style={{ color: phase.color }}>
            {phase.name}
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex-1 hidden sm:block">
          <div className="h-1 w-full" style={{ background: '#1e3050' }}>
            <div
              className="h-full transition-all duration-500"
              style={{ width: `${pct}%`, background: phase.color }}
            />
          </div>
        </div>

        {/* Counters */}
        <div className="flex items-center gap-3 flex-shrink-0 text-xs">
          {inProg > 0 && (
            <span style={{ color: '#0088ff' }}>{inProg} active</span>
          )}
          {blocked > 0 && (
            <span style={{ color: '#ff4050' }}>{blocked} blocked</span>
          )}
          <span style={{ color: '#6a8aaa' }}>{done}/{total} tasks</span>
          <span className="font-semibold" style={{ color: phase.color }}>{pct}%</span>
          <span className="text-xs" style={{ color: '#334a66' }}>
            {phase.collapsed ? '▼' : '▲'}
          </span>
        </div>
      </div>

      {/* ── Task list (hidden when collapsed) ── */}
      {!phase.collapsed && (
        <>
          {phase.tasks.length === 0 ? (
            <div
              className="px-4 py-6 text-xs text-center"
              style={{ color: '#334a66' }}
            >
              No tasks yet — click ADD TASK below
            </div>
          ) : (
            phase.tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                phaseId={phase.id}
              />
            ))
          )}

          {/* Add task footer */}
          <div className="px-3 py-2.5" style={{ borderTop: '1px solid #1e3050' }}>
            <button
              onClick={addTask}
              className="text-xs px-3 py-1.5 border cursor-pointer tracking-wider uppercase transition-all"
              style={{ borderColor: '#1e3050', color: '#6a8aaa' }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = phase.color
                e.currentTarget.style.color = phase.color
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#1e3050'
                e.currentTarget.style.color = '#6a8aaa'
              }}
            >
              + ADD TASK
            </button>
          </div>
        </>
      )}
    </div>
  )
}
