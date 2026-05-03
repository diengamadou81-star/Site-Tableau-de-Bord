import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { donutData } from '../data/mockData'
import { PieChart as PieIcon } from 'lucide-react'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value, color } = payload[0].payload
  return (
    <div className="bg-bg-card border border-border rounded-xl p-3 shadow-card text-xs">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <span className="text-text-primary font-medium">{name}</span>
      </div>
      <p className="text-text-secondary mt-1">{value}% des ventes</p>
    </div>
  )
}

const RADIAN = Math.PI / 180
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  if (value < 8) return null
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" style={{ fontSize: 11, fontWeight: 600 }}>
      {value}%
    </text>
  )
}

export default function DonutChart() {
  const total = donutData.reduce((a, b) => a + b.value, 0)

  return (
    <div className="glass-card p-5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-6 h-6 rounded-lg bg-accent-violet/15 flex items-center justify-center">
          <PieIcon size={13} className="text-accent-violet" />
        </div>
        <div>
          <h3 className="font-display font-700 text-sm text-text-primary">Ventes par catégorie</h3>
          <p className="text-xs text-text-muted">Répartition des revenus</p>
        </div>
      </div>

      <div className="flex items-center gap-6 flex-wrap">
        {/* Donut */}
        <div className="relative flex-shrink-0">
          <ResponsiveContainer width={160} height={160}>
            <PieChart>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
                labelLine={false}
                label={renderCustomizedLabel}
                strokeWidth={0}
              >
                {donutData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-lg font-display font-700 text-text-primary leading-none">{total}%</p>
            <p className="text-[10px] text-text-muted mt-0.5">Total</p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 min-w-0 space-y-2.5">
          {donutData.map((item) => (
            <div key={item.name} className="flex items-center gap-2.5">
              <div className="relative flex-shrink-0">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <p className="text-xs text-text-secondary truncate">{item.name}</p>
                  <p className="text-xs font-semibold text-text-primary ml-2 flex-shrink-0">{item.value}%</p>
                </div>
                {/* Progress bar */}
                <div className="h-1 bg-bg-primary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${item.value}%`,
                      backgroundColor: item.color,
                      opacity: 0.8,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
