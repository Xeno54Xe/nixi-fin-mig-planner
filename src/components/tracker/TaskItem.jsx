import { useRef, useEffect } from 'react'
import { useTracker } from '../../context/TrackerContext'

const STATUS_CFG = {
  'todo':        { icon: '○', color: '#334a66', label: 'TODO',        bg: 'rgba(51,74,102,0.2)'  },
  'in-progress': { icon: '◑', color: '#0088ff', label: 'IN PROGRESS', bg: 'rgba(0,136,255,0.15)' },
  'done':        { icon: '✓', color: '#00d4aa', label: 'DONE',        bg: 'rgba(0,212,170,0.12)' },
  'blocked':     { icon: '⊘', color: '#ff4050', label: 'BLOCKED',     bg: 'rgba(255,64,80,0.12)' },
}

export default function TaskItem({ task, phaseId }) {
  const { dispatch } = useTracker()
  const textRef = useRef(null)

  // Auto-focus newly added empty tasks
  useEffect(() => {
    if (task._new && textRef.current) {
      textRef.current.focus()
      // Clear the _new flag after first focus so it doesn't re-trigger
      dispatch({ type: 'UPDATE_TASK', phaseId, taskId: task.id, field: '_new', value: false })
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const cfg = STATUS_CFG[task.status] || STATUS_CFG.todo
  const isDone = task.status === 'done'

  const cycleStatus = (e) => {
    e.stopPropagation()
    dispatch({ type: 'CYCLE_STATUS', phaseId, taskId: task.id })
  }
  const toggle = () => dispatch({ type: 'TOGGLE_TASK', phaseId, taskId: task.id })
  const del = (e) => {
    e.stopPropagation()
    dispatch({ type: 'DELETE_TASK', phaseId, taskId: task.id })
  }
  const update = (field, value) =>
    dispatch({ type: 'UPDATE_TASK', phaseId, taskId: task.id, field, value })

  return (
    <div style={{ borderBottom: '1px solid #1e3050' }}>
      {/* Main task row */}
      <div
        className="flex items-center gap-2 px-3 py-2"
        style={{ background: isDone ? 'rgba(0,212,170,0.02)' : 'transparent' }}
      >
        {/* Status badge — click to cycle */}
        <button
          onClick={cycleStatus}
          title={`${cfg.label} — click to cycle status`}
          className="flex-shrink-0 flex items-center justify-center w-7 h-7 border cursor-pointer transition-all"
          style={{ borderColor: cfg.color, color: cfg.color, background: cfg.bg, fontSize: '13px' }}
        >
          {cfg.icon}
        </button>

        {/* Task text */}
        <input
          ref={textRef}
          type="text"
          value={task.text}
          onChange={e => update('text', e.target.value)}
          placeholder="Task description…"
          className="flex-1 min-w-0 text-sm bg-transparent border-0 outline-none"
          style={{
            color: isDone ? '#334a66' : '#dde8f5',
            textDecoration: isDone ? 'line-through' : 'none',
            fontFamily: 'IBM Plex Mono, monospace',
          }}
        />

        {/* Collapsed meta previews */}
        {!task.expanded && task.assignee && (
          <span
            className="hidden sm:block text-xs px-1.5 py-0.5 flex-shrink-0"
            style={{ background: '#1a2535', color: '#6a8aaa', border: '1px solid #1e3050', maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
          >
            {task.assignee}
          </span>
        )}
        {!task.expanded && task.dueDate && (
          <span className="hidden sm:block text-xs flex-shrink-0" style={{ color: '#6a8aaa' }}>
            {task.dueDate}
          </span>
        )}

        {/* Status label pill (desktop) */}
        <span
          className="hidden md:block text-xs flex-shrink-0 px-2 py-0.5"
          style={{ color: cfg.color, background: cfg.bg, minWidth: '80px', textAlign: 'center' }}
        >
          {cfg.label}
        </span>

        {/* Expand toggle */}
        <button
          onClick={toggle}
          className="flex-shrink-0 w-6 h-6 flex items-center justify-center cursor-pointer text-xs transition-colors"
          style={{ color: task.expanded ? '#6a8aaa' : '#334a66' }}
          title={task.expanded ? 'Collapse' : 'Expand details'}
        >
          {task.expanded ? '▲' : '▼'}
        </button>

        {/* Delete */}
        <button
          onClick={del}
          className="flex-shrink-0 w-6 h-6 flex items-center justify-center cursor-pointer text-base transition-colors"
          style={{ color: '#334a66' }}
          title="Delete task"
          onMouseEnter={e => { e.currentTarget.style.color = '#ff4050' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#334a66' }}
        >
          ×
        </button>
      </div>

      {/* Expanded detail panel */}
      {task.expanded && (
        <div
          className="px-3 pb-3 pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3"
          style={{ background: '#080d16', borderTop: '1px solid #1e3050' }}
        >
          <div>
            <label className="text-xs block mb-1" style={{ color: '#334a66', letterSpacing: '0.06em' }}>
              ASSIGNEE
            </label>
            <input
              type="text"
              value={task.assignee}
              onChange={e => update('assignee', e.target.value)}
              placeholder="Name or team…"
              className="w-full px-2 py-1.5 text-xs outline-none"
              style={{
                background: '#1a2535',
                border: '1px solid #1e3050',
                color: '#dde8f5',
                fontFamily: 'IBM Plex Mono, monospace',
              }}
            />
          </div>

          <div>
            <label className="text-xs block mb-1" style={{ color: '#334a66', letterSpacing: '0.06em' }}>
              DUE DATE
            </label>
            <input
              type="date"
              value={task.dueDate}
              onChange={e => update('dueDate', e.target.value)}
              className="w-full px-2 py-1.5 text-xs outline-none"
              style={{
                background: '#1a2535',
                border: '1px solid #1e3050',
                color: task.dueDate ? '#dde8f5' : '#6a8aaa',
                fontFamily: 'IBM Plex Mono, monospace',
                colorScheme: 'dark',
              }}
            />
          </div>

          <div>
            <label className="text-xs block mb-1" style={{ color: '#334a66', letterSpacing: '0.06em' }}>
              NOTES
            </label>
            <textarea
              value={task.notes}
              onChange={e => update('notes', e.target.value)}
              placeholder="Optional notes…"
              rows={2}
              className="w-full px-2 py-1.5 text-xs outline-none"
              style={{
                background: '#1a2535',
                border: '1px solid #1e3050',
                color: '#dde8f5',
                fontFamily: 'IBM Plex Mono, monospace',
                resize: 'none',
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
