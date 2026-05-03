import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart } from 'lucide-react'

const iconMap = {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
}

const colorConfig = {
  violet: {
    icon: 'text-accent-violet',
    iconBg: 'bg-accent-violet/15',
    sparkColor: '#6366f1',
    glow: 'hover:shadow-glow',
    border: 'hover:border-accent-violet/30',
  },
  cyan: {
    icon: 'text-accent-cyan',
    iconBg: 'bg-accent-cyan/15',
    sparkColor: '#06b6d4',
    glow: 'hover:shadow-glow-cyan',
    border: 'hover:border-accent-cyan/30',
  },
  amber: {
    icon: 'text-amber-400',
    iconBg: 'bg-amber-400/15',
    sparkColor: '#f59e0b',
    glow: '',
    border: 'hover:border-amber-400/30',
  },
  emerald: {
    icon: 'text-emerald-400',
    iconBg: 'bg-emerald-400/15',
    sparkColor: '#34d399',
    glow: '',
    border: 'hover:border-emerald-400/30',
  },
}

function Sparkline({ data, color }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const width = 80
  const height = 32
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((v - min) / range) * height
    return `${x},${y}`
  }).join(' ')

  return (
    <svg width={width} height={height} className="opacity-60">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Last point dot */}
      {(() => {
        const lastIdx = data.length - 1
        const x = (lastIdx / (data.length - 1)) * width
        const y = height - ((data[lastIdx] - min) / range) * height
        return <circle cx={x} cy={y} r="2.5" fill={color} />
      })()}
    </svg>
  )
}

function AnimatedValue({ value, duration = 1200 }) {
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    // Extract numeric part for animation
    const numeric = parseFloat(value.replace(/[^0-9.]/g, ''))
    const prefix = value.match(/^[^0-9]*/)?.[0] || ''
    const suffix = value.match(/[^0-9.]+$/)?.[0] || ''
    const hasDecimal = value.includes('.')
    const decimals = hasDecimal ? (value.split('.')[1]?.replace(/[^0-9]/g, '').length || 0) : 0

    if (isNaN(numeric)) {
      setDisplay(value)
      return
    }

    const start = Date.now()
    const step = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = numeric * eased
      const formatted = hasDecimal
        ? current.toFixed(decimals)
        : Math.floor(current).toLocaleString('fr-FR')

      setDisplay(`${prefix}${formatted}${suffix}`)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [value, duration])

  return <span>{display}</span>
}

export default function KPICard({ data, index = 0 }) {
  const Icon = iconMap[data.icon] || TrendingUp
  const colors = colorConfig[data.color] || colorConfig.violet
  const isUp = data.trend === 'up'

  return (
    <div
      className={`kpi-card animate-slide-up ${colors.glow} ${colors.border}`}
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
    >
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] rounded-2xl"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className={`w-9 h-9 rounded-xl ${colors.iconBg} flex items-center justify-center flex-shrink-0`}>
            <Icon size={17} className={colors.icon} />
          </div>
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            isUp
              ? 'bg-emerald-500/10 text-emerald-400'
              : 'bg-rose-500/10 text-rose-400'
          }`}>
            {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {data.change}
          </div>
        </div>

        {/* Value */}
        <div className="mb-1">
          <p className="font-display font-700 text-2xl text-text-primary tracking-tight leading-none">
            <AnimatedValue value={data.value} duration={1000 + index * 200} />
          </p>
        </div>

        {/* Label */}
        <p className="text-xs text-text-muted mb-3">{data.label}</p>

        {/* Footer */}
        <div className="flex items-end justify-between">
          <p className="text-[11px] text-text-muted">
            <span className={isUp ? 'text-emerald-400' : 'text-rose-400'}>
              {isUp ? '↑' : '↓'} {Math.abs(data.trendValue)}%
            </span>
            {' '}{data.description}
          </p>
          <Sparkline data={data.sparkline} color={colors.sparkColor} />
        </div>
      </div>
    </div>
  )
}
