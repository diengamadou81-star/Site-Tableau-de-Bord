import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  defs,
  linearGradient,
  stop,
} from 'recharts'
import { revenueData } from '../data/mockData'
import { TrendingUp } from 'lucide-react'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-card border border-border rounded-xl p-3 shadow-card text-xs">
      <p className="font-semibold text-text-primary mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-text-secondary capitalize">{
            entry.dataKey === 'revenue' ? 'Revenus' :
            entry.dataKey === 'expenses' ? 'Dépenses' : 'Profit'
          }:</span>
          <span className="font-medium text-text-primary">
            €{entry.value.toLocaleString('fr-FR')}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function RevenueChart() {
  return (
    <div className="glass-card p-5 flex-1 min-w-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-lg bg-accent-violet/15 flex items-center justify-center">
              <TrendingUp size={13} className="text-accent-violet" />
            </div>
            <h3 className="font-display font-700 text-sm text-text-primary">Revenus annuels</h3>
          </div>
          <p className="text-xs text-text-muted">Évolution sur 12 mois — 2024</p>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-text-muted">
          {[
            { color: '#6366f1', label: 'Revenus' },
            { color: '#06b6d4', label: 'Dépenses' },
            { color: '#34d399', label: 'Profit' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={revenueData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2a45" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `€${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#253050', strokeWidth: 1 }} />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#6366f1"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#6366f1', stroke: '#0f1117', strokeWidth: 2 }}
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#06b6d4"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#06b6d4', stroke: '#0f1117', strokeWidth: 2 }}
            strokeDasharray="4 2"
          />
          <Line
            type="monotone"
            dataKey="profit"
            stroke="#34d399"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#34d399', stroke: '#0f1117', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
