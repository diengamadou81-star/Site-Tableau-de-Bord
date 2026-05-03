import { useState } from 'react'
import { Search, Bell, Menu, RefreshCw, Download } from 'lucide-react'

export default function TopBar({ title, subtitle, onMenuClick }) {
  const [searchFocused, setSearchFocused] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-border-subtle bg-bg-secondary/80 backdrop-blur-sm sticky top-0 z-10">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-bg-hover text-text-secondary transition-colors"
        >
          <Menu size={18} />
        </button>
        <div className="hidden sm:block">
          <h1 className="font-display font-700 text-base text-text-primary leading-none">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-text-muted mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-xs mx-4 hidden md:block">
        <div
          className={`
            relative flex items-center transition-all duration-200
            ${searchFocused ? 'scale-[1.01]' : ''}
          `}
        >
          <Search
            size={14}
            className={`absolute left-3 transition-colors ${searchFocused ? 'text-accent-violet' : 'text-text-muted'}`}
          />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className={`
              w-full bg-bg-card border rounded-xl pl-9 pr-4 py-2 text-sm text-text-primary placeholder-text-muted
              outline-none transition-all duration-200
              ${searchFocused ? 'border-accent-violet/50 shadow-glow' : 'border-border-subtle hover:border-border'}
            `}
          />
          {searchValue && (
            <kbd className="absolute right-3 text-[10px] text-text-muted bg-bg-hover px-1.5 py-0.5 rounded font-mono">
              ↵
            </kbd>
          )}
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-xl hover:bg-bg-hover text-text-muted hover:text-text-secondary transition-colors hidden sm:flex">
          <RefreshCw size={15} />
        </button>
        <button className="p-2 rounded-xl hover:bg-bg-hover text-text-muted hover:text-text-secondary transition-colors hidden sm:flex">
          <Download size={15} />
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl hover:bg-bg-hover text-text-muted hover:text-text-secondary transition-colors">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />
        </button>

        {/* Date badge */}
        <div className="hidden lg:flex items-center gap-2 pl-3 ml-1 border-l border-border-subtle">
          <div className="text-right">
            <p className="text-xs font-medium text-text-primary">
              {new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
            </p>
            <p className="text-[10px] text-text-muted">
              {new Date().toLocaleDateString('fr-FR', { weekday: 'long' })}
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
