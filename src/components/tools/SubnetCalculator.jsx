import { useState } from 'react'
import { expandIPv6 } from '../../utils/ipv6utils'

function incrementAddress(expanded, count) {
  // Treat address as a big integer and add count
  const parts = expanded.split(':').map(g => parseInt(g, 16))
  let carry = count
  for (let i = 7; i >= 0 && carry > 0; i--) {
    const sum = parts[i] + carry
    parts[i] = sum & 0xffff
    carry = sum >> 16
  }
  return parts.map(p => p.toString(16).padStart(4, '0')).join(':')
}

export default function SubnetCalculator() {
  const [base, setBase] = useState('2001:0db8::/32')
  const [subnetLen, setSubnetLen] = useState(48)
  const [error, setError] = useState('')
  const [results, setResults] = useState(null)

  function calculate() {
    setError(''); setResults(null)
    const match = base.trim().match(/^(.+?)(?:\/(\d+))?$/)
    if (!match) { setError('Invalid format. Use e.g. 2001:db8::/32'); return }
    const addr = match[1]
    const prefixLen = parseInt(match[2] || '32')
    const expanded = expandIPv6(addr)
    if (!expanded) { setError('Invalid IPv6 address'); return }
    const sl = parseInt(subnetLen)
    if (sl <= prefixLen || sl > 128) { setError(`Subnet /${sl} must be larger than base /${prefixLen} and ≤ /128`); return }

    const bitsAvail = sl - prefixLen
    const totalSubnets = bitsAvail <= 32 ? Math.pow(2, bitsAvail) : '> 4 billion'
    const hostBits = 128 - sl
    const hostsPerSubnet = hostBits > 63 ? '1.8 × 10¹⁹' : hostBits > 32 ? `${(Math.pow(2, hostBits) / 1e18).toFixed(1)} × 10¹⁸` : Math.pow(2, hostBits).toLocaleString()

    const subnets = []
    for (let i = 0; i < Math.min(typeof totalSubnets === 'number' ? totalSubnets : 20, 20); i++) {
      const subAddr = incrementAddress(expanded, i * Math.pow(2, 128 - sl))
      subnets.push(subAddr)
    }

    setResults({ expanded, prefixLen, sl, totalSubnets, hostsPerSubnet, subnets, bitsAvail })
  }

  return (
    <div>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        // IPv6 SUBNET CALCULATOR
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div className="sm:col-span-2">
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>BASE PREFIX</label>
          <input type="text" value={base} onChange={e => setBase(e.target.value)}
            placeholder="2001:0db8::/32" className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }} />
        </div>
        <div>
          <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>SUBNET PREFIX LENGTH</label>
          <input type="number" min="1" max="128" value={subnetLen}
            onChange={e => setSubnetLen(e.target.value)}
            onFocus={e => e.target.select()}
            className="w-full px-3 py-2 text-sm"
            style={{ background: '#1a2535', border: '1px solid #1e3050', color: '#dde8f5' }} />
        </div>
      </div>
      <button onClick={calculate}
        className="px-6 py-2 text-sm font-medium tracking-widest uppercase mb-4"
        style={{ background: '#00d4aa', color: '#080d16', cursor: 'pointer' }}>
        CALCULATE
      </button>
      {error && <div className="text-sm mb-4" style={{ color: '#ff4050' }}>{error}</div>}
      {results && (
        <div className="border" style={{ borderColor: '#1e3050' }}>
          <div className="p-3 border-b text-xs" style={{ borderColor: '#1e3050', color: '#6a8aaa' }}>
            <span style={{ color: '#dde8f5' }}>/{results.sl}</span> subnets from{' '}
            <span style={{ color: '#00d4aa' }}>{results.expanded}/{results.prefixLen}</span> ·{' '}
            Total: <span style={{ color: '#0088ff' }}>{typeof results.totalSubnets === 'number' ? results.totalSubnets.toLocaleString() : results.totalSubnets}</span> ·{' '}
            Hosts each: <span style={{ color: '#9d6aff' }}>{results.hostsPerSubnet}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b" style={{ borderColor: '#1e3050' }}>
                  {['#', 'Subnet Address', `Hosts (/${results.sl})`].map(h => (
                    <th key={h} className="text-left px-3 py-2" style={{ color: '#6a8aaa' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.subnets.map((s, i) => (
                  <tr key={i} className="border-b" style={{ borderColor: '#1e3050' }}>
                    <td className="px-3 py-1.5" style={{ color: '#334a66' }}>{String(i + 1).padStart(3, '0')}</td>
                    <td className="px-3 py-1.5 font-mono" style={{ color: '#00d4aa' }}>{s}/{results.sl}</td>
                    <td className="px-3 py-1.5" style={{ color: '#6a8aaa' }}>{results.hostsPerSubnet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {typeof results.totalSubnets === 'number' && results.totalSubnets > 20 && (
            <div className="px-3 py-2 text-xs" style={{ color: '#334a66' }}>
              Showing 20 of {results.totalSubnets.toLocaleString()} subnets
            </div>
          )}
        </div>
      )}
    </div>
  )
}
