import { useState, useEffect } from 'react'
import SubnetCalculator from '../components/tools/SubnetCalculator'
import IRINNFeeEstimator from '../components/tools/IRINNFeeEstimator'
import AddressValidator from '../components/tools/AddressValidator'
import ReadinessQuiz from '../components/tools/ReadinessQuiz'
import { motion, AnimatePresence } from 'framer-motion'

const TABS = [
  { id: 'subnet', label: 'IPv6 Subnet Calculator' },
  { id: 'irinn', label: 'IRINN Fee Estimator' },
  { id: 'validator', label: 'Address Validator' },
  { id: 'quiz', label: 'Readiness Quiz' },
]

const components = {
  subnet: SubnetCalculator,
  irinn: IRINNFeeEstimator,
  validator: AddressValidator,
  quiz: ReadinessQuiz,
}

export default function Tools() {
  const [active, setActive] = useState('subnet')
  useEffect(() => { document.title = 'IPv6 Platform — Tools' }, [])

  const ActiveComponent = components[active]

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto w-full">
      <div className="mb-5">
        <div className="text-xs mb-1" style={{ color: '#334a66', letterSpacing: '0.12em' }}>
          // DEVELOPER TOOLS
        </div>
        <h1 className="text-xl md:text-2xl font-semibold" style={{ color: '#dde8f5' }}>
          IPv6 <span style={{ color: '#00d4aa' }}>Utilities</span>
        </h1>
      </div>

      {/* Tab bar */}
      <div className="flex overflow-x-auto border-b mb-6 gap-0"
        style={{ borderColor: '#1e3050' }}>
        {TABS.map(tab => (
          <button key={tab.id}
            onClick={() => setActive(tab.id)}
            className="px-4 py-2.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap flex-shrink-0 transition-colors cursor-pointer"
            style={{
              color: active === tab.id ? '#00d4aa' : '#6a8aaa',
              borderBottom: active === tab.id ? '2px solid #00d4aa' : '2px solid transparent',
              background: 'transparent',
              marginBottom: '-1px',
            }}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tool content */}
      <div className="border p-5" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}>
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
