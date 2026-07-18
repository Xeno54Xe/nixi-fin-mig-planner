import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/shared/Sidebar'
import Dashboard from './pages/Dashboard'
import Planner from './pages/Planner'
import Tools from './pages/Tools'
import Resources from './pages/Resources'
import Tracker from './pages/Tracker'
import { PlannerProvider } from './context/PlannerContext'
import { TrackerProvider } from './context/TrackerContext'

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.22 }}
        style={{ flex: 1, minWidth: 0, overflowY: 'auto', minHeight: '100vh' }}
      >
        <Routes location={location}>
          <Route path="/"          element={<Dashboard />} />
          <Route path="/planner"   element={<Planner />} />
          <Route path="/tools"     element={<Tools />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/tracker"   element={<Tracker />} />
          <Route path="*"          element={<Dashboard />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <PlannerProvider>
      <TrackerProvider>
        <div style={{ display: 'flex', minHeight: '100vh', background: '#080d16' }}>
          <Sidebar />
          <AnimatedRoutes />
        </div>
      </TrackerProvider>
    </PlannerProvider>
  )
}
