import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { trafficData } from '../data/mockData'
import { Activity } from 'lucide-react'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-card border border-border rounded-xl p-3 shadow-card text-xs">
      <p className="font-semibold text-text-primary mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-text-secondary">
            {entry.dataKey === 'visitors' ? 'Visiteurs' :
             entry.dataKey === 'pageViews' ? 'Pages vues' : 'Sessions'}:
          </span>
          <span className="font-medium text-text-primary">
            {entry.value.toLocaleString('fr-FR')}
          </span>
        </div>
      ))}
    </div>
  )
}

const CustomBar = (props) => {
  const { x, y, width, height, fill } = props
  const radius = 4
  return (
    <path
      d={`M${x + radius},${y} h${width - radius * 2} a${radius},${radius} 0 0 1 ${radius},${radius} v${height - radius} h-${width} v-${height - radius} a${radius},${radius} 0 0 1 ${radius},-${radius}z`}
      fill={fill}
    />
  )
}

export default function TrafficChart() {
  const maxVal = Math.max(...trafficData.map(d => d.visitors))

  return (
    <div className="glass-card p-5 w-full lg:w-72 flex-shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-lg bg-accent-cyan/15 flex items-center justify-center">
              <Activity size={13} className="text-accent-cyan" />
            </div>
            <h3 className="font-display font-700 text-sm text-text-primary">Trafic hebdo</h3>
          </div>
          <p className="text-xs text-text-muted">Visiteurs — 7 derniers jours</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-text-primary">
            {trafficData.reduce((a, b) => a + b.visitors, 0).toLocaleString('fr-FR')}
          </p>
          <p className="text-[11px] text-emerald-400">+14.2%</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={trafficData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2a45" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="visitors" radius={[4, 4, 0, 0]}>
            {trafficData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.visitors === maxVal ? '#06b6d4' : '#253050'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Stats row */}
      <div className="mt-4 grid grid-cols-2 gap-2 pt-4 border-t border-border-subtle">
        <div>
          <p className="text-[11px] text-text-muted mb-0.5">Pages vues</p>
          <p className="text-sm font-semibold text-text-primary">
            {trafficData.reduce((a, b) => a + b.pageViews, 0).toLocaleString('fr-FR')}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-text-muted mb-0.5">Sessions</p>
          <p className="text-sm font-semibold text-text-primary">
            {trafficData.reduce((a, b) => a + b.sessions, 0).toLocaleString('fr-FR')}
          </p>
        </div>
      </div>
    </div>
  )
}
