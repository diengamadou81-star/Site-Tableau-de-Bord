import { useState } from 'react'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import Dashboard from './pages/Dashboard'

const pageTitles = {
  dashboard: { title: 'Dashboard', subtitle: 'Vue d\'ensemble de vos métriques' },
  analytics: { title: 'Analytiques', subtitle: 'Analyse approfondie des données' },
  orders: { title: 'Commandes', subtitle: 'Gestion des commandes' },
  customers: { title: 'Clients', subtitle: 'Base de clients' },
  notifications: { title: 'Notifications', subtitle: 'Alertes et messages' },
  settings: { title: 'Paramètres', subtitle: 'Configuration de l\'application' },
  help: { title: 'Aide & Documentation', subtitle: 'Ressources et support' },
}

function ComingSoon({ section }) {
  const info = pageTitles[section] || { title: section, subtitle: '' }
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
      <div className="w-16 h-16 rounded-2xl bg-accent-violet/15 flex items-center justify-center mb-5">
        <span className="text-2xl">🚧</span>
      </div>
      <h2 className="font-display font-700 text-2xl text-text-primary mb-2">{info.title}</h2>
      <p className="text-text-muted text-sm max-w-sm">
        Cette section est en cours de développement. Revenez bientôt !
      </p>
    </div>
  )
}

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)

  const currentPage = pageTitles[activeSection] || pageTitles.dashboard

  return (
    <div className="min-h-screen bg-bg-primary flex">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main content */}
      <div className="flex-1 lg:ml-[240px] flex flex-col min-h-screen min-w-0">
        <TopBar
          title={currentPage.title}
          subtitle={currentPage.subtitle}
          onMenuClick={() => setMobileOpen(true)}
        />
        <main className="flex-1 overflow-x-hidden">
          {activeSection === 'dashboard'
            ? <Dashboard />
            : <ComingSoon section={activeSection} />
          }
        </main>
      </div>
    </div>
  )
}
