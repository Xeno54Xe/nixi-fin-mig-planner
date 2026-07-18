import { useState } from 'react'

const feeTable = {
  isp: { reg: 15000, annualMin: 100000, annualMax: 150000, alloc: { '/32': 35000, '/36': 25000, '/40': 20000, '/44': 15000, '/48': 10000 } },
  enterprise: { reg: 15000, annualMin: 50000, annualMax: 75000, alloc: { '/32': 25000, '/36': 20000, '/40': 15000, '/44': 12000, '/48': 10000 } },
  academic: { reg: 10000, annualMin: 25000, annualMax: 40000, alloc: { '/32': 15000, '/36': 12000, '/40': 10000, '/44': 8000, '/48': 6000 } },
  government: { reg: 10000, annualMin: 30000, annualMax: 60000, alloc: { '/32': 20000, '/36': 15000, '/40': 12000, '/44': 10000, '/48': 8000 } },
}

export default function IRINNFeeEstimator() {
  const [orgType, setOrgType] = useState('enterprise')
  const [blockSize, setBlockSize] = useState('/48')
  const [isNew, setIsNew] = useState('new')
  const [show, setShow] = useState(false)

  function calculate() {
    const fees = feeTable[orgType]
    const regFee = isNew === 'new' ? fees.reg : 0
    const allocFee = fees.alloc[blockSize]
    const annualMin = fees.annualMin
    const annualMax = fees.annualMax
    const firstYearMin = regFee + allocFee + annualMin
    const firstYearMax = regFee + allocFee + annualMax
    return { regFee, allocFee, annualMin, annualMax, firstYearMin, firstYearMax }
  }

  const r = calculate()

  const fmt = (n) => `₹${n.toLocaleString('en-IN')}`

  return (
    <div>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        // IRINN AFFILIATION FEE ESTIMATOR
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>ORGANISATION TYPE</label>
          <select value={orgType} onChange={e => setOrgType(e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="isp">ISP / Telecom</option>
            <option value="enterprise">Enterprise</option>
            <option value="academic">Academic / Research</option>
            <option value="government">Government / PSU</option>
          </select>
        </div>

        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>IPv6 BLOCK SIZE NEEDED</label>
          <select value={blockSize} onChange={e => setBlockSize(e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="/32">/32 — for ISPs (65k+ /48 subnets)</option>
            <option value="/36">/36 — large enterprise</option>
            <option value="/40">/40 — medium enterprise</option>
            <option value="/44">/44 — small enterprise</option>
            <option value="/48">/48 — single site</option>
          </select>
        </div>

        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>AFFILIATE STATUS</label>
          <select value={isNew} onChange={e => setIsNew(e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }}>
            <option value="new">New affiliate — first registration</option>
            <option value="existing">Existing IRINN affiliate</option>
          </select>
        </div>
      </div>

      {/* Output panel */}
      <div className="p-4 border font-mono text-sm" style={{ background: '#0a1220', borderColor: '#00d4aa' }}>
        <div className="font-medium mb-2" style={{ color: '#00d4aa', letterSpacing: '0.08em' }}>
          IRINN AFFILIATION FEE ESTIMATE
        </div>
        <div style={{ borderTop: '1px solid #1e3050', marginBottom: '12px' }} />

        {[
          ['Initial registration fee', isNew === 'new' ? fmt(r.regFee) : 'Waived (existing)'],
          ['Annual membership fee', `${fmt(r.annualMin)} – ${fmt(r.annualMax)}`],
          [`IPv6 allocation fee (${blockSize})`, fmt(r.allocFee)],
        ].map(([label, val]) => (
          <div key={label} className="flex justify-between py-1.5 border-b"
            style={{ borderColor: '#1e3050' }}>
            <span style={{ color: '#6a8aaa' }}>{label}</span>
            <span style={{ color: '#dde8f5' }}>{val}</span>
          </div>
        ))}

        <div style={{ borderTop: '1px solid #1e3050', margin: '12px 0 8px' }} />

        <div className="flex justify-between py-1">
          <span style={{ color: '#6a8aaa' }}>ESTIMATED FIRST YEAR TOTAL</span>
          <span style={{ color: '#00d4aa', fontWeight: 600 }}>
            {fmt(r.firstYearMin)} – {fmt(r.firstYearMax)}
          </span>
        </div>
        <div className="flex justify-between py-1">
          <span style={{ color: '#6a8aaa' }}>ESTIMATED ANNUAL ONGOING</span>
          <span style={{ color: '#0088ff' }}>
            {fmt(r.annualMin)} – {fmt(r.annualMax)}
          </span>
        </div>

        <div style={{ borderTop: '1px solid #1e3050', margin: '12px 0 8px' }} />
        <div className="text-xs" style={{ color: '#334a66' }}>
          Contact: <span style={{ color: '#6a8aaa' }}>irinn@nixi.in</span>
          {' | '}
          <a href="https://irinn.in" target="_blank" rel="noopener noreferrer"
            style={{ color: '#00d4aa' }}>irinn.in</a>
          {' | '}
          <a href="https://app.myirinn.in" target="_blank" rel="noopener noreferrer"
            style={{ color: '#00d4aa' }}>app.myirinn.in</a>
        </div>
      </div>

      <div className="mt-3 text-xs p-3 border" style={{ borderColor: '#1e3050', color: '#334a66' }}>
        ⚠ These are estimates based on IRINN's published fee policy. Actual fees may vary based on
        allocation size, membership category, and current IRINN tariff schedule. Contact IRINN directly
        for a precise quote before applying.
      </div>
    </div>
  )
}
