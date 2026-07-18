import { useEffect, useState } from 'react'

const ecosystemCards = [
  { title: 'IRINN', desc: 'IPv6/IPv4 allocation authority for Indian organisations. Submit applications, manage allocations.', url: 'https://irinn.in', color: '#00d4aa' },
  { title: 'NIXI Academy', desc: 'Free IPv6 training courses and certifications. APNIC-aligned curriculum.', url: 'https://training.nixi.in', color: '#0088ff' },
  { title: '.IN Registry', desc: "India's ccTLD — register .in, .co.in, .net.in domains for Indian entities.", url: 'https://registry.in', color: '#9d6aff' },
  { title: 'IX NIXI', desc: '78 internet exchange points across India. Peer locally, reduce latency and transit costs.', url: 'https://ix.nixi.in', color: '#ffb340' },
  { title: 'BhashaNet', desc: 'IDN and multilingual internet portal. Supports Devanagari, Tamil, and 20+ Indian scripts.', url: 'https://bhashanet.in', color: '#ff6b35' },
  { title: 'NIXI IPv6 Index', desc: "India's IPv6 adoption tracker. Real-time stats on ISP and sector-level deployment.", url: 'https://nixi.in', color: '#4fc3f7' },
]

const rfcs = [
  { num: 'RFC 8200', name: 'IPv6 Specification', desc: 'The core IPv6 standard — obsoletes RFC 2460' },
  { num: 'RFC 4291', name: 'IPv6 Addressing Architecture', desc: 'Address types, formats, and scopes' },
  { num: 'RFC 4862', name: 'SLAAC', desc: 'IPv6 Stateless Address Autoconfiguration' },
  { num: 'RFC 4443', name: 'ICMPv6', desc: 'Internet Control Message Protocol for IPv6' },
  { num: 'RFC 6434', name: 'IPv6 Node Requirements', desc: 'Minimum implementation requirements' },
  { num: 'RFC 7084', name: 'IPv6 CE Router Requirements', desc: 'Customer edge router behaviour' },
  { num: 'RFC 6877', name: '464XLAT', desc: 'Combination of stateful and stateless translation' },
  { num: 'RFC 6146', name: 'Stateful NAT64', desc: 'IPv6-to-IPv4 stateful translation' },
  { num: 'RFC 6147', name: 'DNS64', desc: 'DNS extensions for NAT64 environments' },
  { num: 'RFC 8028', name: 'First-Hop Router Selection', desc: 'Host behaviour in multi-prefix networks' },
]

// Flowchart nodes
const flowNodes = [
  { label: 'ORGANISATION', sub: 'Your entity', type: 'start' },
  { label: 'CHECK ELIGIBILITY', sub: 'ISP / Enterprise / Govt / Academic', type: 'step' },
  { label: 'CREATE myIRINN ACCOUNT', sub: 'app.myirinn.in', type: 'step', link: 'https://app.myirinn.in' },
  { label: 'SUBMIT APPLICATION', sub: 'Block size · justification · usage plan', type: 'step' },
  { label: 'EVALUATION', sub: 'IRINN reviews — 5–10 working days', type: 'step' },
  { label: 'APPROVAL', sub: 'Or request for more info', type: 'decision' },
  { label: 'PAY AFFILIATION FEE', sub: 'Annual, based on allocation size', type: 'step' },
  { label: 'ALLOCATION ISSUED', sub: 'IPv6 block assigned to your AS', type: 'step' },
  { label: 'CONFIGURE & ANNOUNCE', sub: 'BGP announcement via NIXI IXP', type: 'step' },
  { label: 'UPDATE WHOIS + RPKI/ROA', sub: 'whois.irinn.in', type: 'end', link: 'https://whois.irinn.in' },
]

function RFCRow({ rfc }) {
  const [copied, setCopied] = useState(false)
  function copy() {
    navigator.clipboard.writeText(rfc.num).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className="flex items-start gap-4 py-2.5 border-b cursor-pointer group"
      style={{ borderColor: '#1e3050' }}
      onClick={copy}>
      <span className="text-xs font-medium flex-shrink-0 w-20"
        style={{ color: '#00d4aa' }}>{rfc.num}</span>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium" style={{ color: '#dde8f5' }}>{rfc.name}</div>
        <div className="text-xs" style={{ color: '#6a8aaa' }}>{rfc.desc}</div>
      </div>
      <span className="text-xs flex-shrink-0"
        style={{ color: copied ? '#00d4aa' : '#334a66' }}>
        {copied ? 'COPIED' : 'COPY'}
      </span>
    </div>
  )
}

export default function Resources() {
  useEffect(() => { document.title = 'IPv6 Platform — Resources' }, [])

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto w-full">
      <div className="mb-6">
        <div className="text-xs mb-1" style={{ color: '#334a66', letterSpacing: '0.12em' }}>
          // ECOSYSTEM & REFERENCES
        </div>
        <h1 className="text-xl md:text-2xl font-semibold" style={{ color: '#dde8f5' }}>
          Resources & <span style={{ color: '#00d4aa' }}>Guides</span>
        </h1>
      </div>

      {/* NIXI Ecosystem Cards */}
      <div className="text-xs mb-3 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        NIXI ECOSYSTEM
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        {ecosystemCards.map(card => (
          <div key={card.title} className="p-4 border flex flex-col"
            style={{ background: '#0f1724', borderColor: '#1e3050' }}>
            <div className="text-sm font-medium mb-1" style={{ color: card.color }}>{card.title}</div>
            <p className="text-xs flex-1 mb-3" style={{ color: '#6a8aaa', lineHeight: 1.6 }}>{card.desc}</p>
            <a href={card.url} target="_blank" rel="noopener noreferrer"
              className="text-xs border px-3 py-1.5 inline-block text-center uppercase tracking-widest transition-colors"
              style={{ borderColor: card.color, color: card.color }}
              onMouseEnter={e => { e.target.style.background = card.color; e.target.style.color = '#080d16' }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = card.color }}>
              VISIT →
            </a>
          </div>
        ))}
      </div>

      {/* RFCs */}
      <div className="text-xs mb-3 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        KEY RFCs FOR IPv6 <span style={{ color: '#334a66' }}>— click to copy RFC number</span>
      </div>
      <div className="border p-4 mb-8" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
        {rfcs.map(r => <RFCRow key={r.num} rfc={r} />)}
      </div>

      {/* Flowchart */}
      <div className="text-xs mb-3 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        IRINN IPv6 ALLOCATION PROCESS
      </div>
      <div className="border p-5 mb-6" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
        <div className="flex flex-col items-center gap-0 max-w-sm mx-auto">
          {flowNodes.map((node, i) => (
            <div key={i} className="flex flex-col items-center w-full">
              {/* Node box */}
              <div className="w-full py-2.5 px-4 border text-center"
                style={{
                  borderColor: node.type === 'start' ? '#00d4aa'
                    : node.type === 'end' ? '#00d4aa'
                    : node.type === 'decision' ? '#ffb340' : '#1e3050',
                  background: node.type === 'start' ? 'rgba(0,212,170,0.08)'
                    : node.type === 'end' ? 'rgba(0,212,170,0.08)'
                    : node.type === 'decision' ? 'rgba(255,179,64,0.06)' : '#0a1220',
                }}>
                {node.link ? (
                  <a href={node.link} target="_blank" rel="noopener noreferrer"
                    className="text-xs font-medium block"
                    style={{ color: node.type === 'decision' ? '#ffb340' : '#00d4aa' }}>
                    {node.label}
                  </a>
                ) : (
                  <div className="text-xs font-medium"
                    style={{ color: node.type === 'decision' ? '#ffb340' : node.type === 'start' || node.type === 'end' ? '#00d4aa' : '#dde8f5' }}>
                    {node.label}
                  </div>
                )}
                {node.sub && (
                  <div className="text-xs mt-0.5" style={{ color: '#6a8aaa' }}>{node.sub}</div>
                )}
              </div>
              {/* Arrow */}
              {i < flowNodes.length - 1 && (
                <div className="flex flex-col items-center py-1">
                  <div className="w-px h-4" style={{ background: '#1e3050' }} />
                  <div style={{ color: '#1e3050', fontSize: '10px', lineHeight: 1 }}>▼</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t pt-4 text-xs" style={{ borderColor: '#1e3050', color: '#334a66' }}>
        <p>Data sourced from NIXI, IRINN, and APNIC. Fee estimates based on published tariff schedules.</p>
        <p>For accurate and current fees, always consult <a href="https://irinn.in" target="_blank" rel="noopener noreferrer" style={{ color: '#6a8aaa' }}>irinn.in</a> directly.</p>
      </div>
    </div>
  )
}
