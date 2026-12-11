import { useState } from 'react'
import { ChevronDown, ChevronRight, Inbox, Phone, Search } from 'lucide-react'
import type { Ticket, TicketStatus, TicketsProps } from '@/../product/sections/reminders-and-tickets/types'
import { TicketDetail } from './TicketDetail'
import { formatDate, statusMeta, typeLabels } from './format'
import { TicketsSkeleton } from './Skeleton'

// Typography: Poppins (heading and body) is applied by the app shell.

type StatusFilter = 'all' | TicketStatus
type Sort = 'newest' | 'oldest' | 'updated'

const sorts: Array<{ id: Sort; label: string }> = [
  { id: 'newest', label: 'Date (Newest)' },
  { id: 'oldest', label: 'Date (Oldest)' },
  { id: 'updated', label: 'Last updated' },
]

// Category chips above the list; each ticket type belongs to one category
type Category = 'all' | 'legal' | 'challans' | 'rto'
const categories: Array<{ id: Category; label: string; types: Ticket['type'][] }> = [
  { id: 'all', label: 'All', types: [] },
  { id: 'legal', label: 'Legal', types: ['callBack', 'onsite', 'phone'] },
  { id: 'challans', label: 'Challans', types: ['challanResolution'] },
  { id: 'rto', label: 'RTO', types: ['rtoGuidance'] },
]
const inCategory = (t: Ticket, c: Category) =>
  c === 'all' || (categories.find((x) => x.id === c)?.types.includes(t.type) ?? false)

const cardClass = 'rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
const controlClass =
  'h-12 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'

function StatusChip({ status }: { status: TicketStatus }) {
  const meta = statusMeta[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.chip}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden />
      {meta.label}
    </span>
  )
}

function SelectControl({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: Array<{ value: string; label: string }>
}) {
  return (
    <div className="relative flex-1 sm:flex-none">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${controlClass} w-full appearance-none pr-10 pl-4 sm:w-44`}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
    </div>
  )
}

function TicketsContent({ tickets, vehicle, initialTicketId, onOpenTicket, onGetHelp }: TicketsProps) {
  const [category, setCategory] = useState<Category>('all')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [sort, setSort] = useState<Sort>('newest')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | undefined>(initialTicketId)

  const openTicket = tickets.find((t) => t.id === openId)

  const q = query.trim().toLowerCase()
  const visible = tickets
    .filter((t) => inCategory(t, category))
    .filter((t) => status === 'all' || t.status === status)
    .filter(
      (t) =>
        !q ||
        [t.ticketId, t.title, t.detail, typeLabels[t.type], vehicle?.registrationNo ?? '']
          .join(' ')
          .toLowerCase()
          .includes(q),
    )
    .sort((a, b) =>
      sort === 'oldest'
        ? a.createdAt.localeCompare(b.createdAt)
        : sort === 'updated'
          ? b.updatedAt.localeCompare(a.updatedAt)
          : b.createdAt.localeCompare(a.createdAt),
    )

  const open = (t: Ticket) => {
    setOpenId(t.id)
    onOpenTicket?.(t.id)
    window.scrollTo({ top: 0 })
  }

  // A clicked ticket replaces the list with its full page
  if (openTicket) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
        <TicketDetail ticket={openTicket} vehicle={vehicle} onBack={() => setOpenId(undefined)} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            My tickets
          </h1>
        </div>
      </header>

      {tickets.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center dark:border-slate-700">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800">
            <Inbox className="h-6 w-6" />
          </span>
          <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">No tickets yet</p>
          <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">
            When you request a call back, RTO guidance or pay a challan, you can track it here.
          </p>
          <button
            type="button"
            onClick={onGetHelp}
            className="mt-5 h-11 rounded-xl bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            Get help
          </button>
        </div>
      ) : (
        <>
          {/* Search, status and sort */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search tickets</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by ID, request or details…"
                className={`${controlClass} w-full pr-4 pl-11 placeholder:text-slate-400`}
              />
            </label>
            <div className="flex gap-3">
              <SelectControl
                label="Filter by status"
                value={status}
                onChange={(v) => setStatus(v as StatusFilter)}
                options={[
                  { value: 'all', label: 'All statuses' },
                  { value: 'open', label: 'Open' },
                  { value: 'inProgress', label: 'In progress' },
                  { value: 'closed', label: 'Closed' },
                ]}
              />
              <SelectControl
                label="Sort tickets"
                value={sort}
                onChange={(v) => setSort(v as Sort)}
                options={sorts.map((s) => ({ value: s.id, label: s.label }))}
              />
            </div>
          </div>

          {/* Category chips */}
          <div
            role="tablist"
            aria-label="Ticket category"
            className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0"
          >
            {categories.map((c) => {
              const on = category === c.id
              const count = tickets.filter((t) => inCategory(t, c.id)).length
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setCategory(c.id)}
                  className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors ${
                    on
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {c.label}
                  <span className={`text-xs tabular-nums ${on ? 'text-emerald-100' : 'text-slate-400'}`}>{count}</span>
                </button>
              )
            })}
          </div>

          {visible.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center dark:border-slate-700">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">No tickets match</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setStatus('all')
                  setCategory('all')
                }}
                className="mt-2 min-h-11 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                Clear search and filters
              </button>
            </div>
          ) : (
            <>
              {/* Tablet and desktop: table; each row opens the ticket page */}
              <div className={`${cardClass} mt-5 hidden overflow-hidden md:block`}>
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs tracking-wide text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                    <tr>
                      <th scope="col" className="px-5 py-3.5 font-medium">
                        Ticket ID
                      </th>
                      <th scope="col" className="px-5 py-3.5 font-medium">
                        Request
                      </th>
                      <th scope="col" className="hidden px-5 py-3.5 font-medium lg:table-cell">
                        Type
                      </th>
                      <th scope="col" className="px-5 py-3.5 font-medium">
                        Status
                      </th>
                      <th scope="col" className="hidden px-5 py-3.5 font-medium lg:table-cell">
                        Last update
                      </th>
                      <th scope="col" className="w-12 px-5 py-3.5">
                        <span className="sr-only">Open</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {visible.map((t) => (
                      <tr
                        key={t.id}
                        onClick={() => open(t)}
                        className="group cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                      >
                        <td className="px-5 py-4 align-top">
                          {/* Real button so keyboard users can open the row */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              open(t)
                            }}
                            className="text-left font-semibold text-slate-900 tabular-nums focus:outline-none focus-visible:underline dark:text-white"
                          >
                            {t.ticketId}
                          </button>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{formatDate(t.createdAt)}</p>
                        </td>
                        <td className="max-w-xs px-5 py-4 align-top">
                          <p className="font-medium text-slate-900 dark:text-white">{t.title}</p>
                          <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">{t.detail}</p>
                        </td>
                        <td className="hidden px-5 py-4 align-top text-slate-600 lg:table-cell dark:text-slate-300">
                          <span className="inline-flex items-center gap-1.5">
                            {typeLabels[t.type]}
                            {t.channel === 'phone' && (
                              <Phone className="h-3.5 w-3.5 text-slate-400" aria-label="Raised by phone" />
                            )}
                          </span>
                        </td>
                        <td className="px-5 py-4 align-top">
                          <StatusChip status={t.status} />
                        </td>
                        <td className="hidden px-5 py-4 align-top text-slate-600 tabular-nums lg:table-cell dark:text-slate-300">
                          {formatDate(t.updatedAt)}
                        </td>
                        <td className="px-5 py-4 align-top">
                          <ChevronRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500 dark:text-slate-600" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Phones: cards */}
              <ul className="mt-5 space-y-3 md:hidden">
                {visible.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => open(t)}
                      className={`${cardClass} flex w-full items-start gap-3 px-4 py-4 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                            {t.ticketId}
                          </span>
                          <StatusChip status={t.status} />
                        </span>
                        <span className="mt-1 block text-sm font-medium text-slate-900 dark:text-white">{t.title}</span>
                        <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-slate-400">
                          {t.detail}
                        </span>
                        <span className="mt-1.5 block text-xs text-slate-400 dark:text-slate-500">
                          {formatDate(t.createdAt)} · {typeLabels[t.type]}
                        </span>
                      </span>
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </div>
  )
}

/** Shows a skeleton of this screen while its data loads */
export function Tickets(props: TicketsProps) {
  return props.isLoading ? <TicketsSkeleton /> : <TicketsContent {...props} />
}
