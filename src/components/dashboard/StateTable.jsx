import { useState } from 'react'

const statesData = [
  { state: 'Maharashtra', adoption: 74, affiliates: 812, ixp: true },
  { state: 'Karnataka', adoption: 81, affiliates: 634, ixp: true },
  { state: 'Delhi NCR', adoption: 69, affiliates: 721, ixp: true },
  { state: 'Tamil Nadu', adoption: 67, affiliates: 489, ixp: true },
  { state: 'Telangana', adoption: 71, affiliates: 312, ixp: true },
  { state: 'Gujarat', adoption: 58, affiliates: 287, ixp: true },
  { state: 'West Bengal', adoption: 42, affiliates: 198, ixp: true },
  { state: 'Rajasthan', adoption: 31, affiliates: 112, ixp: false },
  { state: 'Bihar', adoption: 18, affiliates: 47, ixp: false },
  { state: 'Odisha', adoption: 22, affiliates: 63, ixp: false },
]

function adoptionColor(v) {
  if (v >= 60) return '#00d4aa'
  if (v >= 35) return '#ffb340'
  return '#ff4050'
}

export default function StateTable() {
  const [sortKey, setSortKey] = useState('adoption')
  const [sortDir, setSortDir] = useState(-1)

  function handleSort(key) {
    if (key === sortKey) setSortDir(d => -d)
    else { setSortKey(key); setSortDir(-1) }
  }

  const sorted = [...statesData].sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey]
    if (typeof av === 'boolean') return (bv - av) * sortDir
    return (av - bv) * sortDir
  })

  const cols = [
    { key: 'state', label: 'State' },
    { key: 'adoption', label: 'IPv6 Adoption' },
    { key: 'affiliates', label: 'IRINN Affiliates' },
    { key: 'ixp', label: 'IXP Present' },
  ]

  return (
    <div className="p-4 border mb-4" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        // STATE-WISE IPv6 ADOPTION
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b" style={{ borderColor: '#1e3050' }}>
              {cols.map(c => (
                <th key={c.key} className="pb-2 text-left cursor-pointer select-none pr-4"
                  style={{ color: sortKey === c.key ? '#00d4aa' : '#6a8aaa', fontSize: '11px' }}
                  onClick={() => handleSort(c.key)}>
                  {c.label} {sortKey === c.key ? (sortDir === -1 ? '↓' : '↑') : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => (
              <tr key={i} className="border-b" style={{ borderColor: '#1e3050' }}>
                <td className="py-2 pr-4" style={{ color: '#dde8f5' }}>{row.state}</td>
                <td className="py-2 pr-4">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5" style={{ background: '#1e3050' }}>
                      <div className="h-full" style={{ width: `${row.adoption}%`, background: adoptionColor(row.adoption) }} />
                    </div>
                    <span style={{ color: adoptionColor(row.adoption) }}>{row.adoption}%</span>
                  </div>
                </td>
                <td className="py-2 pr-4" style={{ color: '#dde8f5' }}>{row.affiliates}</td>
                <td className="py-2">
                  <span className="px-2 py-0.5 rounded-full text-xs"
                    style={{ background: row.ixp ? 'rgba(0,212,170,0.1)' : 'rgba(255,64,80,0.1)',
                      color: row.ixp ? '#00d4aa' : '#ff4050', border: `1px solid ${row.ixp ? 'rgba(0,212,170,0.3)' : 'rgba(255,64,80,0.3)'}` }}>
                    {row.ixp ? 'YES' : 'NO'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
