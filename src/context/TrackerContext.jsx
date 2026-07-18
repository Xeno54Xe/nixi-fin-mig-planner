import { createContext, useContext, useReducer, useEffect } from 'react'

const STORAGE_KEY = 'nixi-tracker-state'

// Unique ID generator — timestamp + random suffix
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)

function makeTask(text) {
  return {
    id: uid(),
    text,
    status: 'todo',   // 'todo' | 'in-progress' | 'done' | 'blocked'
    assignee: '',
    dueDate: '',
    notes: '',
    expanded: false,
  }
}

// Called each time we need a fresh set (first load or reset)
function makeDefaultPhases() {
  return [
    {
      id: uid(),
      num: '01',
      name: 'Plan & Prepare',
      color: '#00d4aa',
      collapsed: false,
      tasks: [
        makeTask('Baseline network audit & device inventory'),
        makeTask('Apply for IRINN IPv6 block (app.myirinn.in)'),
        makeTask('Enroll IT staff in NIXI Academy IPv6 training'),
        makeTask('Set up IPv6 lab / test environment'),
        makeTask('Evaluate vendors for hardware upgrades'),
        makeTask('Draft IPv6 addressing plan & subnetting policy'),
        makeTask('Document current IPv4 addressing scheme'),
        makeTask('Obtain management sign-off on migration plan'),
      ],
    },
    {
      id: uid(),
      num: '02',
      name: 'Deploy & Test',
      color: '#0088ff',
      collapsed: false,
      tasks: [
        makeTask('Upgrade core routers & managed switches'),
        makeTask('Reconfigure firewalls for IPv6 traffic rules'),
        makeTask('Deploy DNS AAAA records for all services'),
        makeTask('Enable dual-stack on production network core'),
        makeTask('Coordinate IPv6 enablement with upstream ISP'),
        makeTask('Test all internal applications for IPv6 compatibility'),
        makeTask('Configure SNMP, syslog & NTP over IPv6'),
        makeTask('Conduct load & performance testing on dual-stack'),
        makeTask('Update NOC runbooks for IPv6 operations'),
      ],
    },
    {
      id: uid(),
      num: '03',
      name: 'Migrate & Harden',
      color: '#9d6aff',
      collapsed: false,
      tasks: [
        makeTask('Migrate end-user workstations to dual-stack'),
        makeTask('Rewrite security policies & ACLs for IPv6'),
        makeTask('Configure RPKI / ROA for IPv6 prefix announcements'),
        makeTask('Set up IPv6-aware monitoring & alerting dashboards'),
        makeTask('Plan & execute legacy IPv4 decommission timeline'),
        makeTask('Conduct post-migration security audit'),
        makeTask('Update all network topology documentation'),
        makeTask('Final sign-off & post-migration review meeting'),
      ],
    },
  ]
}

const STATUS_CYCLE = ['todo', 'in-progress', 'done', 'blocked']

function reducer(state, action) {
  switch (action.type) {

    case 'SET_META':
      return { ...state, ...action.payload }

    case 'CYCLE_STATUS':
      return {
        ...state,
        phases: state.phases.map(ph =>
          ph.id !== action.phaseId ? ph : {
            ...ph,
            tasks: ph.tasks.map(t => {
              if (t.id !== action.taskId) return t
              const next = STATUS_CYCLE[(STATUS_CYCLE.indexOf(t.status) + 1) % STATUS_CYCLE.length]
              return { ...t, status: next }
            }),
          }
        ),
      }

    case 'UPDATE_TASK':
      return {
        ...state,
        phases: state.phases.map(ph =>
          ph.id !== action.phaseId ? ph : {
            ...ph,
            tasks: ph.tasks.map(t =>
              t.id !== action.taskId ? t : { ...t, [action.field]: action.value }
            ),
          }
        ),
      }

    case 'TOGGLE_TASK':
      return {
        ...state,
        phases: state.phases.map(ph =>
          ph.id !== action.phaseId ? ph : {
            ...ph,
            tasks: ph.tasks.map(t =>
              t.id !== action.taskId ? t : { ...t, expanded: !t.expanded }
            ),
          }
        ),
      }

    case 'ADD_TASK':
      return {
        ...state,
        phases: state.phases.map(ph =>
          ph.id !== action.phaseId ? ph : {
            ...ph,
            tasks: [...ph.tasks, { ...makeTask(''), expanded: true, _new: true }],
          }
        ),
      }

    case 'DELETE_TASK':
      return {
        ...state,
        phases: state.phases.map(ph =>
          ph.id !== action.phaseId ? ph : {
            ...ph,
            tasks: ph.tasks.filter(t => t.id !== action.taskId),
          }
        ),
      }

    case 'TOGGLE_PHASE':
      return {
        ...state,
        phases: state.phases.map(ph =>
          ph.id !== action.phaseId ? ph : { ...ph, collapsed: !ph.collapsed }
        ),
      }

    case 'RESET':
      return {
        ...state,
        projectName: 'IPv6 Migration Project',
        startDate: new Date().toISOString().split('T')[0],
        phases: makeDefaultPhases(),
      }

    default:
      return state
  }
}

const TrackerContext = createContext(null)

function makeInitialState() {
  return {
    projectName: 'IPv6 Migration Project',
    orgName: '',
    startDate: new Date().toISOString().split('T')[0],
    phases: makeDefaultPhases(),
  }
}

export function TrackerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) return JSON.parse(saved)
    } catch {}
    return makeInitialState()
  })

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch {}
  }, [state])

  return (
    <TrackerContext.Provider value={{ state, dispatch }}>
      {children}
    </TrackerContext.Provider>
  )
}

export function useTracker() {
  return useContext(TrackerContext)
}
