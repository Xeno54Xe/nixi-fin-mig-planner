import { createContext, useContext, useReducer, useEffect } from 'react'

const STORAGE_KEY = 'nixi-planner-state'

const defaultState = {
  step: 0,
  orgType: '',
  orgName: '',
  city: 'metro',
  routers: 10,
  firewalls: 4,
  servers: 50,
  devices: 500,
  iot: 0,
  apps: 20,
  itStaffSelect: '6-20',
  infraAge: 'mid',
  ipv6Status: 'none',
  ispSupport: 'full',
  itBudgetLakhs: 50,
  ipv4Block: 'small',
  natUsage: 'heavy',
  timeline: 'medium',
  strategy: 'dualstack',
  implMode: 'hybrid',
  irinnBlock: 'yes',
  results: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET': return { ...state, [action.key]: action.value }
    case 'SET_MANY': return { ...state, ...action.payload }
    case 'SET_STEP': return { ...state, step: action.step }
    case 'SET_RESULTS': return { ...state, results: action.results }
    case 'RESET': return { ...defaultState }
    default: return state
  }
}

const PlannerContext = createContext(null)

export function PlannerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, defaultState, (init) => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? { ...init, ...JSON.parse(saved) } : init
    } catch { return init }
  })

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch {}
  }, [state])

  return (
    <PlannerContext.Provider value={{ state, dispatch }}>
      {children}
    </PlannerContext.Provider>
  )
}

export function usePlanner() {
  return useContext(PlannerContext)
}
