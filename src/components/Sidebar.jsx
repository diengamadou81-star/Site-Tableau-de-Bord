import { useState } from 'react'
import {
  LayoutDashboard,
  BarChart3,
  ShoppingCart,
  Users,
  Settings,
  Bell,
  HelpCircle,
  Zap,
  ChevronRight,
  X,
} from 'lucide-react'

const navSections = [
  {
    title: 'Principal',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, id: 'dashboard', badge: null },
      { label: 'Analytiques', icon: BarChart3, id: 'analytics', badge: null },
    ],
  },
  {
    title: 'Commerce',
    items: [
      { label: 'Commandes', icon: ShoppingCart, id: 'orders', badge: '12' },
      { label: 'Clients', icon: Users, id: 'customers', badge: null },
    ],
  },
  {
    title: 'Système',
    items: [
      { label: 'Notifications', icon: Bell, id: 'notifications', badge: '3' },
      { label: 'Paramètres', icon: Settings, id: 'settings', badge: null },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Aide & Docs', icon: HelpCircle, id: 'help', badge: null },
    ],
  },
]

export default function Sidebar({ activeSection, onSectionChange, mobileOpen, onMobileClose }) {
  return (
    <>
      {/* Overlay mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-[240px] bg-bg-secondary border-r border-border-subtle z-30
          flex flex-col transition-transform duration-300
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-border-subtle flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-violet to-accent-cyan flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display font-700 text-base text-text-primary tracking-tight">
              Apex<span className="gradient-text">IO</span>
            </span>
          </div>
          <button
            onClick={onMobileClose}
            className="lg:hidden p-1 rounded-lg hover:bg-bg-hover text-text-muted"
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {navSections.map((section) => (
            <div key={section.title} className="mb-5">
              <p className="text-xs font-semibold text-text-muted uppercase tracking-widest px-4 mb-2">
                {section.title}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon
                  const isActive = activeSection === item.id
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          onSectionChange(item.id)
                          onMobileClose()
                        }}
                        className={`nav-item w-full ${isActive ? 'active' : ''}`}
                      >
                        <Icon size={16} className="flex-shrink-0" />
                        <span className="flex-1 text-left">{item.label}</span>
                        {item.badge && (
                          <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-accent-violet/20 text-accent-violet leading-none">
                            {item.badge}
                          </span>
                        )}
                        {isActive && (
                          <ChevronRight size={12} className="text-accent-violet" />
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-border-subtle flex-shrink-0">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-bg-hover transition-colors cursor-pointer group">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-violet to-accent-cyan flex items-center justify-center text-xs font-bold text-white">
                AL
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-bg-secondary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">Alex Leblanc</p>
              <p className="text-xs text-text-muted truncate">Admin</p>
            </div>
            <Settings
              size={14}
              className="text-text-muted group-hover:text-text-secondary transition-colors flex-shrink-0"
            />
          </div>
        </div>
      </aside>
    </>
  )
}
