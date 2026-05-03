import KPICard from '../components/KPICard'
import RevenueChart from '../components/RevenueChart'
import TrafficChart from '../components/TrafficChart'
import DonutChart from '../components/DonutChart'
import DataTable from '../components/DataTable'
import { kpiData } from '../data/mockData'
import { Sparkles } from 'lucide-react'

export default function Dashboard() {
  return (
    <div className="p-5 lg:p-6 space-y-6 max-w-[1400px]">
      {/* Page title */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={14} className="text-accent-violet" />
            <p className="text-xs text-text-muted font-medium uppercase tracking-widest">Vue d'ensemble</p>
          </div>
          <h2 className="font-display font-800 text-2xl text-text-primary tracking-tight">
            Tableau de bord
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-bg-card border border-border-subtle rounded-xl px-3 py-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-slow" />
          <span className="text-xs text-text-secondary">Données en temps réel</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiData.map((kpi, i) => (
          <KPICard key={kpi.id} data={kpi} index={i} />
        ))}
      </div>

      {/* Charts row */}
      <div className="flex flex-col lg:flex-row gap-4">
        <RevenueChart />
        <TrafficChart />
      </div>

      {/* Donut + Table */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-1">
          <DonutChart />
        </div>
        <div className="xl:col-span-2">
          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: 'Panier moyen', value: '€ 43.84', change: '+5.2%', up: true },
              { label: 'Retour clients', value: '64.3%', change: '+2.1%', up: true },
              { label: 'Délai livraison', value: '2.4 jours', change: '-0.3j', up: true },
            ].map(stat => (
              <div key={stat.label} className="glass-card px-4 py-3">
                <p className="text-[11px] text-text-muted mb-1">{stat.label}</p>
                <p className="text-sm font-display font-700 text-text-primary">{stat.value}</p>
                <p className={`text-[11px] mt-0.5 ${stat.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {stat.change}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <DataTable />

      {/* Footer */}
      <div className="text-center py-2">
        <p className="text-xs text-text-muted">
          ApexIO Analytics · Données simulées · Dernière mise à jour : {new Date().toLocaleString('fr-FR')}
        </p>
      </div>
    </div>
  )
}
