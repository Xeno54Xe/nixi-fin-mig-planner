import { useState, useEffect } from 'react'

export default function ExhaustionPanel() {
  const [days, setDays] = useState(0)
  const [blink, setBlink] = useState(true)

  useEffect(() => {
    const exhausted = new Date('2011-04-15')
    const d = Math.floor((Date.now() - exhausted.getTime()) / 86400000)
    setDays(d)
    const id = setInterval(() => setBlink(p => !p), 600)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="p-4 border mb-4" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <div className="text-xs mb-3 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
            IPv4 EXHAUSTION STATUS
          </div>
          <div className="border-b mb-3" style={{ borderColor: '#1e3050' }} />
          {[
            ['APNIC last /8 allocated', 'April 2011'],
            ['IRINN IPv4 allocations', 'EXHAUSTED'],
            ['IPv4 transfer market price', '~$8–15 / IP'],
            ['IPv4 market (global pool)', '~4.2B IPs leased'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-sm py-1">
              <span style={{ color: '#6a8aaa' }}>{k}</span>
              <span style={{ color: '#dde8f5' }}>{v}</span>
            </div>
          ))}
          <div className="border-t mt-3 pt-3" style={{ borderColor: '#1e3050' }}>
            <p className="text-xs" style={{ color: '#6a8aaa' }}>
              Every IP you own is worth <span style={{ color: '#00d4aa' }}>₹600–1200/yr</span> in the transfer market.
              Migrating to IPv6 lets you monetise or return IPv4 allocations.
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center p-4 border" style={{ borderColor: '#ff4050', background: 'rgba(255,64,80,0.05)' }}>
          <div className="text-center">
            <div className="text-xs mb-2" style={{ color: '#ff4050' }}>DAYS SINCE APNIC EXHAUSTION</div>
            <div className="text-4xl font-semibold" style={{ color: blink ? '#ff4050' : '#ff6060' }}>
              {days.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
