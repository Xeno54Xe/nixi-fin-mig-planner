import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePlanner } from '../context/PlannerContext'
import Step0OrgType from '../components/planner/Step0OrgType'
import Step1Infrastructure from '../components/planner/Step1Infrastructure'
import Step2Readiness from '../components/planner/Step2Readiness'
import Step3Preferences from '../components/planner/Step3Preferences'
import Step4Results from '../components/planner/Step4Results'

const STEPS = [
  { label: 'Org Profile', short: 'Org' },
  { label: 'Infrastructure', short: 'Infra' },
  { label: 'Readiness', short: 'Ready' },
  { label: 'Parameters', short: 'Params' },
  { label: 'Results', short: 'Results' },
]

const stepComponents = [Step0OrgType, Step1Infrastructure, Step2Readiness, Step3Preferences, Step4Results]

export default function Planner() {
  const { state } = usePlanner()
  const step = state.step

  useEffect(() => { document.title = 'IPv6 Platform — Migration Planner' }, [])

  const StepComponent = stepComponents[step]

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto w-full">
      {/* Page header */}
      <div className="mb-5">
        <div className="text-xs mb-1" style={{ color: '#334a66', letterSpacing: '0.12em' }}>
          // MIGRATION PLANNER
        </div>
        <h1 className="text-xl md:text-2xl font-semibold" style={{ color: '#dde8f5' }}>
          IPv6 Budget <span style={{ color: '#00d4aa' }}>Calculator</span>
        </h1>
      </div>

      {/* Step progress bar */}
      <div className="mb-6 overflow-x-auto">
        <div className="flex min-w-max">
          {STEPS.map((s, i) => {
            const isDone = i < step
            const isActive = i === step
            return (
              <div key={i} className="flex items-center">
                <div className="flex flex-col items-center pb-2 px-3"
                  style={{
                    borderBottom: isActive ? '2px solid #00d4aa' : isDone ? '2px solid #0088ff' : '2px solid #1e3050',
                    minWidth: '80px',
                  }}>
                  <span className="text-xs font-medium"
                    style={{ color: isActive ? '#00d4aa' : isDone ? '#0088ff' : '#334a66' }}>
                    {String(i).padStart(2, '0')}
                  </span>
                  <span className="text-xs hidden sm:block"
                    style={{ color: isActive ? '#00d4aa' : isDone ? '#0088ff' : '#334a66' }}>
                    {s.label}
                  </span>
                  <span className="text-xs block sm:hidden"
                    style={{ color: isActive ? '#00d4aa' : isDone ? '#0088ff' : '#334a66' }}>
                    {s.short}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="h-px w-4 flex-shrink-0"
                    style={{ background: i < step ? '#0088ff' : '#1e3050' }} />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Step content with slide transition */}
      <div className="border p-5 md:p-6" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
        <AnimatePresence mode="wait">
          <motion.div key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}>
            <StepComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
