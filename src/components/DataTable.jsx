import { useState, useMemo } from 'react'
import { tableData, statusColors } from '../data/mockData'
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  MoreHorizontal,
  Table2,
} from 'lucide-react'

const PAGE_SIZE = 5

const statusBadge = {
  'Livré': 'badge-green',
  'En cours': 'badge-blue',
  'En attente': 'badge-yellow',
  'Annulé': 'badge-red',
}

const statusDot = {
  'Livré': 'bg-emerald-500',
  'En cours': 'bg-accent-violet',
  'En attente': 'bg-amber-500',
  'Annulé': 'bg-rose-500',
}

const columns = [
  { key: 'id', label: 'Commande', sortable: true },
  { key: 'customer', label: 'Client', sortable: true },
  { key: 'status', label: 'Statut', sortable: true },
  { key: 'category', label: 'Catégorie', sortable: true },
  { key: 'amount', label: 'Montant', sortable: true },
  { key: 'date', label: 'Date', sortable: true },
  { key: 'actions', label: '', sortable: false },
]

function SortIcon({ column, sortKey, sortDir }) {
  if (sortKey !== column) return <ChevronsUpDown size={12} className="text-text-muted opacity-50" />
  return sortDir === 'asc'
    ? <ChevronUp size={12} className="text-accent-violet" />
    : <ChevronDown size={12} className="text-accent-violet" />
}

export default function DataTable() {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState('date')
  const [sortDir, setSortDir] = useState('desc')
  const [page, setPage] = useState(1)

  const handleSort = (key) => {
    if (!columns.find(c => c.key === key)?.sortable) return
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setPage(1)
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return tableData.filter(row =>
      !q ||
      row.customer.toLowerCase().includes(q) ||
      row.id.toLowerCase().includes(q) ||
      row.status.toLowerCase().includes(q) ||
      row.category.toLowerCase().includes(q)
    )
  }, [search])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let av = a[sortKey] ?? ''
      let bv = b[sortKey] ?? ''
      // Sort amount numerically
      if (sortKey === 'amount') {
        av = parseFloat(av.replace(/[^0-9.]/g, ''))
        bv = parseFloat(bv.replace(/[^0-9.]/g, ''))
      }
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-border-subtle flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-accent-violet/15 flex items-center justify-center">
            <Table2 size={13} className="text-accent-violet" />
          </div>
          <div>
            <h3 className="font-display font-700 text-sm text-text-primary">Commandes récentes</h3>
            <p className="text-xs text-text-muted">{filtered.length} entrées</p>
          </div>
        </div>
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Filtrer..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="bg-bg-primary border border-border-subtle rounded-xl pl-8 pr-4 py-2 text-xs text-text-primary placeholder-text-muted outline-none focus:border-accent-violet/50 transition-colors w-48"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-subtle">
              {columns.map(col => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className={`
                    px-5 py-3 text-left text-[11px] font-semibold text-text-muted uppercase tracking-wider
                    ${col.sortable ? 'cursor-pointer hover:text-text-secondary select-none' : ''}
                  `}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && (
                      <SortIcon column={col.key} sortKey={sortKey} sortDir={sortDir} />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-5 py-10 text-center text-text-muted text-sm">
                  Aucun résultat pour « {search} »
                </td>
              </tr>
            ) : (
              paginated.map((row, i) => (
                <tr
                  key={row.id}
                  className="border-b border-border-subtle/50 hover:bg-bg-hover/50 transition-colors group"
                >
                  <td className="px-5 py-3.5">
                    <span className="font-mono text-xs text-accent-violet font-medium">{row.id}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div>
                      <p className="text-sm text-text-primary font-medium">{row.customer}</p>
                      <p className="text-[11px] text-text-muted">{row.email}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`badge ${statusBadge[row.status] || 'badge-blue'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusDot[row.status] || 'bg-accent-violet'}`} />
                      {row.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs text-text-secondary">{row.category}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-sm font-semibold text-text-primary">{row.amount}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs text-text-muted">{row.date}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg hover:bg-accent-violet/15 text-text-muted hover:text-accent-violet transition-colors">
                        <Eye size={13} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-bg-card text-text-muted hover:text-text-secondary transition-colors">
                        <MoreHorizontal size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-5 py-3 border-t border-border-subtle flex items-center justify-between flex-wrap gap-2">
        <p className="text-xs text-text-muted">
          {filtered.length === 0 ? 'Aucun résultat' : (
            <>
              Affichage {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} sur {filtered.length}
            </>
          )}
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-1.5 rounded-lg border border-border-subtle text-text-muted hover:text-text-primary hover:bg-bg-hover disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={13} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${
                p === page
                  ? 'bg-accent-violet text-white'
                  : 'text-text-muted hover:text-text-primary hover:bg-bg-hover border border-border-subtle'
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-1.5 rounded-lg border border-border-subtle text-text-muted hover:text-text-primary hover:bg-bg-hover disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}
