import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts'

const data = [
  { name: 'Reliance Jio', pct: 98.2 },
  { name: 'Airtel', pct: 71.5 },
  { name: 'BSNL', pct: 34.2 },
  { name: 'Vodafone Idea', pct: 28.7 },
  { name: 'ACT Fibernet', pct: 19.4 },
  { name: 'Hathway', pct: 14.1 },
  { name: 'MTNL', pct: 8.6 },
]

function getColor(pct) {
  if (pct >= 70) return '#00d4aa'
  if (pct >= 40) return '#ffb340'
  if (pct >= 20) return '#ff6b35'
  return '#ff4050'
}

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 border text-sm" style={{ background: '#1a2535', borderColor: '#1e3050' }}>
        <div style={{ color: '#6a8aaa' }}>{payload[0].payload.name}</div>
        <div style={{ color: '#00d4aa' }}>{payload[0].value}%</div>
      </div>
    )
  }
  return null
}

export default function ISPChart() {
  return (
    <div className="p-4 border mb-4" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        // TOP ISPs BY IPv6 DEPLOYMENT
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 60, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e3050" horizontal={false} />
          <XAxis type="number" tick={{ fill: '#6a8aaa', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
            axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[0, 100]} />
          <YAxis type="category" dataKey="name" width={90}
            tick={{ fill: '#dde8f5', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
            axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="pct" radius={0}>
            {data.map((entry, i) => (
              <Cell key={i} fill={getColor(entry.pct)} />
            ))}
            <LabelList dataKey="pct" position="right" formatter={v => `${v}%`}
              style={{ fill: '#6a8aaa', fontSize: 10, fontFamily: 'IBM Plex Mono' }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
