import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { year: '2017', adoption: 13.5 },
  { year: '2018', adoption: 22.1 },
  { year: '2019', adoption: 35.8 },
  { year: '2020', adoption: 47.2 },
  { year: '2021', adoption: 55.9 },
  { year: '2022', adoption: 61.4 },
  { year: '2023', adoption: 68.7 },
  { year: '2024', adoption: 72.4 },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 border text-sm" style={{ background: '#1a2535', borderColor: '#1e3050' }}>
        <div style={{ color: '#6a8aaa' }}>{label}</div>
        <div style={{ color: '#00d4aa' }}>{payload[0].value}%</div>
      </div>
    )
  }
  return null
}

export default function AdoptionChart() {
  return (
    <div className="p-4 border mb-4" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        // INDIA IPv6 ADOPTION 2017–2024
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00d4aa" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#00d4aa" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e3050" vertical={false} />
          <XAxis dataKey="year" tick={{ fill: '#6a8aaa', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
            axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6a8aaa', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
            axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="adoption" stroke="#00d4aa" strokeWidth={2}
            fill="url(#greenGradient)" dot={{ fill: '#00d4aa', r: 3 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
