import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useTracker } from '../../context/TrackerContext'

const navItems = [
  { path: '/',          label: 'Dashboard',         icon: '▸', short: 'Dash'    },
  { path: '/planner',   label: 'Migration Planner',  icon: '▸', short: 'Planner' },
  { path: '/tracker',   label: 'Project Tracker',    icon: '▸', short: 'Tracker' },
  { path: '/tools',     label: 'Tools',              icon: '▸', short: 'Tools'   },
  { path: '/resources', label: 'Resources',          icon: '▸', short: 'More'    },
]

export default function Sidebar() {
  const [blinkDot, setBlinkDot] = useState(true)
  const { state: trackerState } = useTracker()

  useEffect(() => {
    const id = setInterval(() => setBlinkDot(p => !p), 900)
    return () => clearInterval(id)
  }, [])

  // Live tracker summary for the sidebar badge
  const allTasks  = trackerState.phases.flatMap(ph => ph.tasks)
  const totalTasks = allTasks.length
  const doneTasks  = allTasks.filter(t => t.status === 'done').length
  const blockedTasks = allTasks.filter(t => t.status === 'blocked').length
  const trackerPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside
        className="sidebar w-56 min-h-screen border-r flex-col flex-shrink-0 hidden md:flex"
        style={{ background: '#0f1724', borderColor: '#1e3050' }}
      >
        {/* Logo / brand */}
        <div className="p-4 border-b" style={{ borderColor: '#1e3050' }}>
          <span
            className="text-xs px-2 py-0.5 rounded-full border font-medium tracking-wider"
            style={{ borderColor: '#00d4aa', color: '#00d4aa', fontSize: '10px' }}
          >
            NIXI / IRINN
          </span>
          <div className="flex items-center gap-2 mt-2">
            <span style={{ color: '#00d4aa', fontSize: '9px' }}>
              {blinkDot ? '●' : '○'}
            </span>
            <span style={{ color: '#6a8aaa', fontSize: '10px' }}>SYSTEM READY</span>
          </div>
          <div className="text-sm font-medium mt-1.5" style={{ color: '#dde8f5' }}>
            IPv6 Platform
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3">
          <div className="mb-2 text-xs" style={{ color: '#334a66', letterSpacing: '0.1em', fontSize: '10px' }}>
            NAVIGATION
          </div>

          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className="flex items-center justify-between px-3 py-2 text-sm w-full cursor-pointer block transition-colors"
              style={({ isActive }) =>
                isActive
                  ? { borderLeft: '2px solid #00d4aa', color: '#00d4aa', background: 'rgba(0,212,170,0.05)', paddingLeft: '10px' }
                  : { color: '#6a8aaa', borderLeft: '2px solid transparent', paddingLeft: '10px' }
              }
            >
              <span>{item.icon} {item.label}</span>

              {/* Tracker progress badge in sidebar */}
              {item.path === '/tracker' && totalTasks > 0 && (
                <span
                  className="text-xs px-1.5 py-0.5 rounded-full flex-shrink-0"
                  style={{
                    background: trackerPct === 100
                      ? 'rgba(0,212,170,0.15)'
                      : blockedTasks > 0
                        ? 'rgba(255,64,80,0.15)'
                        : 'rgba(0,136,255,0.15)',
                    color: trackerPct === 100
                      ? '#00d4aa'
                      : blockedTasks > 0
                        ? '#ff4050'
                        : '#0088ff',
                    fontSize: '10px',
                  }}
                >
                  {trackerPct}%
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* System status + tracker mini-summary */}
        <div className="p-4 border-t text-xs" style={{ borderColor: '#1e3050', color: '#334a66' }}>
          <div className="mb-2" style={{ color: '#6a8aaa', fontSize: '10px', letterSpacing: '0.1em' }}>
            SYSTEM STATUS
          </div>
          <div className="space-y-1" style={{ fontSize: '11px' }}>
            <div><span style={{ color: '#00d4aa' }}>•</span> 78 IXPs active</div>
            <div><span style={{ color: '#00d4aa' }}>•</span> 4.07M .IN domains</div>
            <div><span style={{ color: '#00d4aa' }}>•</span> IRINN affiliates: 4,494</div>
          </div>

          {/* Mini tracker progress */}
          {totalTasks > 0 && (
            <div className="mt-3 pt-3 border-t" style={{ borderColor: '#1e3050' }}>
              <div className="flex justify-between mb-1" style={{ fontSize: '10px' }}>
                <span style={{ color: '#6a8aaa' }}>PROJECT</span>
                <span style={{ color: trackerPct === 100 ? '#00d4aa' : '#6a8aaa' }}>
                  {doneTasks}/{totalTasks}
                </span>
              </div>
              <div className="h-1 w-full" style={{ background: '#1e3050' }}>
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: `${trackerPct}%`,
                    background: trackerPct === 100 ? '#00d4aa' : '#0088ff',
                  }}
                />
              </div>
              {blockedTasks > 0 && (
                <div className="mt-1" style={{ color: '#ff4050', fontSize: '10px' }}>
                  ⊘ {blockedTasks} blocked
                </div>
              )}
            </div>
          )}
        </div>
      </aside>

      {/* ── Mobile bottom tab bar ── */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex border-t"
        style={{ background: '#0f1724', borderColor: '#1e3050' }}
      >
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className="flex-1 py-2.5 text-center relative"
            style={({ isActive }) => ({ color: isActive ? '#00d4aa' : '#6a8aaa', fontSize: '10px' })}
          >
            {item.short}
            {/* Blocked badge on tracker tab */}
            {item.path === '/tracker' && blockedTasks > 0 && (
              <span
                className="absolute top-1 right-1 text-xs w-4 h-4 flex items-center justify-center rounded-full"
                style={{ background: '#ff4050', color: '#fff', fontSize: '9px' }}
              >
                {blockedTasks}
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </>
  )
}
