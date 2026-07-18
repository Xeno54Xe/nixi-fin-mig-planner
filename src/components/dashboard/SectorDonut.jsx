import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Mobile/Telecom', value: 78, color: '#00d4aa' },
  { name: 'Enterprise', value: 31, color: '#0088ff' },
  { name: 'Government', value: 18, color: '#ffb340' },
  { name: 'Academic', value: 44, color: '#9d6aff' },
  { name: 'ISP', value: 52, color: '#ff6b35' },
]

const avg = Math.round(data.reduce((s, d) => s + d.value, 0) / data.length)

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 border text-sm" style={{ background: '#1a2535', borderColor: '#1e3050' }}>
        <div style={{ color: '#6a8aaa' }}>{payload[0].name}</div>
        <div style={{ color: payload[0].payload.color }}>{payload[0].value}%</div>
      </div>
    )
  }
  return null
}

export default function SectorDonut() {
  return (
    <div className="p-4 border mb-4" style={{ background: '#0f1724', borderColor: '#1e3050' }}>
      <div className="text-xs mb-4 font-medium" style={{ color: '#6a8aaa', letterSpacing: '0.08em' }}>
        // IPv6 ADOPTION BY SECTOR
      </div>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative" style={{ width: 180, height: 180 }}>
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie data={data} cx={85} cy={85} innerRadius={55} outerRadius={80}
                dataKey="value" startAngle={90} endAngle={-270} strokeWidth={0}>
                {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <div className="text-2xl font-semibold" style={{ color: '#00d4aa' }}>{avg}%</div>
            <div className="text-xs" style={{ color: '#6a8aaa' }}>avg</div>
          </div>
        </div>
        <div className="flex-1 space-y-2">
          {data.map((d, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
              <span style={{ color: '#dde8f5', minWidth: '130px' }}>{d.name}</span>
              <span style={{ color: d.color }}>{d.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
