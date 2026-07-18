import { useEffect } from 'react'
import HeroStats from '../components/dashboard/HeroStats'
import AdoptionChart from '../components/dashboard/AdoptionChart'
import ISPChart from '../components/dashboard/ISPChart'
import SectorDonut from '../components/dashboard/SectorDonut'
import ExhaustionPanel from '../components/dashboard/ExhaustionPanel'
import StateTable from '../components/dashboard/StateTable'

export default function Dashboard() {
  useEffect(() => { document.title = 'IPv6 Platform — Dashboard' }, [])

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto w-full">
      {/* Page header */}
      <div className="mb-6">
        <div className="text-xs mb-1" style={{ color: '#334a66', letterSpacing: '0.12em' }}>
          // NIXI / IRINN IPv6 PLATFORM
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold" style={{ color: '#dde8f5' }}>
          India IPv6 <span style={{ color: '#00d4aa' }}>Landscape</span>
        </h1>
        <p className="text-sm mt-1" style={{ color: '#6a8aaa' }}>
          Live data snapshot — APNIC / NIXI / IRINN sources
        </p>
      </div>

      <HeroStats />

      {/* Two-column layout for charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-0">
        <AdoptionChart />
        <div>
          <ISPChart />
          <SectorDonut />
        </div>
      </div>

      <ExhaustionPanel />
      <StateTable />

      {/* Bottom CTA */}
      <div className="mt-6 p-4 border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        style={{ background: 'rgba(0,212,170,0.04)', borderColor: 'rgba(0,212,170,0.15)' }}>
        <div>
          <div className="text-sm font-medium" style={{ color: '#dde8f5' }}>
            Ready to plan your migration?
          </div>
          <div className="text-xs mt-0.5" style={{ color: '#6a8aaa' }}>
            Get a detailed cost model, phased rollout plan, and ROI analysis.
          </div>
        </div>
        <a href="/planner"
          className="px-5 py-2 text-sm font-medium tracking-widest uppercase flex-shrink-0"
          style={{ background: '#00d4aa', color: '#080d16' }}>
          START PLANNER →
        </a>
      </div>
    </div>
  )
}
