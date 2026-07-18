import { useState } from 'react'
import { validateIPv6 } from '../../utils/ipv6utils'

const EXAMPLES = ['2001:db8::1', 'fe80::1', '::1', 'ff02::1', '2404:6800:4009:823::200e']

export default function AddressValidator() {
  const [input, setInput] = useState('')
  const result = input.trim() ? validateIPv6(input.trim()) : null

  const rows = result?.valid ? [
    { label: 'FULL FORM', value: result.expanded, color: '#dde8f5' },
    { label: 'COMPRESSED', value: result.compressed, color: '#00d4aa' },
    { label: 'TYPE', value: result.type, color: '#9d6aff' },
    { label: 'SCOPE', value: result.scope, color: '#0088ff' },
    { label: 'PREFIX (/64)', value: result.prefix64, color: '#ffb340' },
    { label: 'PTR RECORD', value: result.ptr, color: '#6a8aaa', small: true },
  ] : []

  return (
    <div>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        // IPv6 ADDRESS VALIDATOR & FORMATTER
      </div>

      <div className="mb-3">
        <label className="text-xs block mb-1" style={{ color: '#6a8aaa' }}>ENTER IPv6 ADDRESS</label>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="e.g. 2001:db8::1 or fe80::1%eth0"
          className="w-full px-3 py-2 text-sm font-mono"
          style={{
            background: '#1a2535',
            border: `1px solid ${result ? (result.valid ? '#00d4aa' : '#ff4050') : '#1e3050'}`,
            color: '#dde8f5',
            outline: 'none',
          }}
          autoFocus
        />
      </div>

      {/* Example chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        <span className="text-xs" style={{ color: '#334a66' }}>Try:</span>
        {EXAMPLES.map(ex => (
          <button key={ex} onClick={() => setInput(ex)}
            className="text-xs px-2 py-0.5 border cursor-pointer transition-colors"
            style={{ borderColor: '#1e3050', color: '#6a8aaa', background: '#0f1724' }}
            onMouseEnter={e => e.target.style.borderColor = '#00d4aa'}
            onMouseLeave={e => e.target.style.borderColor = '#1e3050'}>
            {ex}
          </button>
        ))}
      </div>

      {result && (
        <div className="border" style={{ borderColor: result.valid ? '#00d4aa' : '#ff4050' }}>
          {/* Status header */}
          <div className="px-4 py-2 flex items-center gap-2"
            style={{ background: result.valid ? 'rgba(0,212,170,0.08)' : 'rgba(255,64,80,0.08)' }}>
            <span className="text-lg">{result.valid ? '✓' : '✗'}</span>
            <span className="text-sm font-medium" style={{ color: result.valid ? '#00d4aa' : '#ff4050' }}>
              {result.valid ? 'VALID IPv6 ADDRESS' : `INVALID — ${result.reason}`}
            </span>
          </div>

          {result.valid && (
            <div className="p-4">
              {rows.map(row => (
                <div key={row.label} className="flex gap-4 py-1.5 border-b"
                  style={{ borderColor: '#1e3050' }}>
                  <span className="text-xs w-24 flex-shrink-0" style={{ color: '#334a66' }}>
                    {row.label}
                  </span>
                  <span className="text-xs font-mono break-all"
                    style={{ color: row.color, fontSize: row.small ? '10px' : undefined }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Address type reference */}
      <div className="mt-5 p-4 border" style={{ background: '#0a1220', borderColor: '#1e3050' }}>
        <div className="text-xs mb-3" style={{ color: '#6a8aaa' }}>ADDRESS TYPE REFERENCE</div>
        {[
          ['::1', 'Loopback', '#00d4aa'],
          ['fe80::/10', 'Link-local', '#0088ff'],
          ['fc00::/7', 'Unique Local (ULA)', '#9d6aff'],
          ['ff00::/8', 'Multicast', '#ff6b35'],
          ['2000::/3', 'Global Unicast', '#ffb340'],
          ['::', 'Unspecified', '#334a66'],
        ].map(([prefix, type, color]) => (
          <div key={prefix} className="flex justify-between text-xs py-1">
            <span className="font-mono" style={{ color: '#6a8aaa' }}>{prefix}</span>
            <span style={{ color }}>{type}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
