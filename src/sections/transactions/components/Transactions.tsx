import { useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, ChevronDown, ChevronRight, Download, Receipt, Search, Sparkles } from 'lucide-react'
import type { Transaction, TransactionsProps } from '@/../product/sections/transactions/types'
import { TransactionDetail } from './TransactionDetail'
import {
  amountClass,
  amountLabel,
  formatDate,
  formatTime,
  kindMeta,
  monthLabel,
  rupees,
  statusMeta,
} from './format'
import { TransactionsSkeleton } from './Skeleton'

// Typography: Poppins (heading and body) is applied by the app shell.

type Direction = 'all' | 'credit' | 'debit'
type TypeFilter = 'all' | 'payments' | 'returns' | 'plan'

const directions: Array<{ id: Direction; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'credit', label: 'Credits' },
  { id: 'debit', label: 'Debits' },
]

const typeFilters: Array<{ id: TypeFilter; label: string; kinds: Transaction['kind'][] }> = [
  { id: 'all', label: 'All types', kinds: [] },
  { id: 'payments', label: 'Payments', kinds: ['challanPayment'] },
  { id: 'returns', label: 'Refunds and cashback', kinds: ['refund', 'cashback'] },
  { id: 'plan', label: 'Plan credits', kinds: ['benefitAdded', 'benefitUsed'] },
]
const ofType = (t: Transaction, f: TypeFilter) =>
  f === 'all' || (typeFilters.find((x) => x.id === f)?.kinds.includes(t.kind) ?? false)

const cardClass = 'rounded-2xl border border-slate-200 bg-white'
const controlClass =
  'h-12 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none'

function SummaryTile({
  label,
  value,
  sub,
  icon: Icon,
  tone,
}: {
  label: string
  value: string
  sub: string
  icon: typeof ArrowUpRight
  tone: string
}) {
  return (
    <div className={`${cardClass} w-60 shrink-0 p-5 sm:w-auto`}>
      <p className="flex items-center gap-2 text-sm text-slate-500">
        <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${tone}`}>
          <Icon className="h-4 w-4" />
        </span>
        {label}
      </p>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{sub}</p>
    </div>
  )
}

/** One transaction in the list: title and detail on the left, amount on the right */
function Row({ t, onOpen }: { t: Transaction; onOpen: () => void }) {
  const status = statusMeta[t.status]
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-full items-center gap-3.5 px-4 py-4 text-left transition-colors hover:bg-slate-50 sm:px-5"
    >
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-slate-900">{t.title}</span>
        <span className="mt-0.5 block truncate text-xs text-slate-500">
          {t.detail ?? kindMeta[t.kind].label}
        </span>
        <span className="mt-1 block text-xs text-slate-400">
          {formatDate(t.createdAt, false)} · {formatTime(t.createdAt)}
          <span className="hidden sm:inline">{t.method && ` · ${t.method}`}</span>
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        <span className={`text-sm font-semibold tabular-nums ${amountClass(t)}`}>{amountLabel(t)}</span>
        {t.status !== 'success' ? (
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${status.chip}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} aria-hidden />
            {status.label}
          </span>
        ) : (
          t.benefit?.worth !== undefined && (
            <span className="text-xs text-slate-400 tabular-nums">Worth {rupees(t.benefit.worth)}</span>
          )
        )}
      </span>
      <ChevronRight className="hidden h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500 sm:block" />
    </button>
  )
}

function TransactionsContent({
  transactions,
  planCredits,
  planName,
  vehicle,
  initialTransactionId,
  onOpenTransaction,
  onOpenTicket,
  onDownloadReceipt,
  onDownloadStatement,
  onOpenChallans,
}: TransactionsProps) {
  const [direction, setDirection] = useState<Direction>('all')
  const [type, setType] = useState<TypeFilter>('all')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | undefined>(initialTransactionId)

  const open = (id: string) => {
    setOpenId(id)
    onOpenTransaction?.(id)
    window.scrollTo({ top: 0 })
  }

  const openTxn = transactions.find((t) => t.id === openId)
  if (openTxn) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
        <TransactionDetail
          transaction={openTxn}
          related={transactions.find((t) => t.id === openTxn.relatedId)}
          vehicle={vehicle}
          onBack={() => setOpenId(undefined)}
          onOpenRelated={open}
          onOpenTicket={onOpenTicket}
          onDownloadReceipt={onDownloadReceipt}
        />
      </div>
    )
  }

  // Summary: only successful money counts; a pending refund is called out separately
  const money = (t: Transaction) => (t.status === 'success' ? (t.amount ?? 0) : 0)
  const paid = transactions.filter((t) => t.kind === 'challanPayment').reduce((s, t) => s + money(t), 0)
  const credited = transactions.filter((t) => t.kind === 'refund' || t.kind === 'cashback').reduce((s, t) => s + money(t), 0)
  const onTheWay = transactions
    .filter((t) => t.kind === 'refund' && t.status === 'pending')
    .reduce((s, t) => s + (t.amount ?? 0), 0)
  const saved = transactions
    .filter((t) => t.kind === 'benefitUsed' && t.status === 'success')
    .reduce((s, t) => s + (t.benefit?.worth ?? 0), 0)
  const usedCount = transactions.filter((t) => t.kind === 'benefitUsed' && t.status === 'success').length

  const q = query.trim().toLowerCase()
  const matchesSearchAndType = (t: Transaction) =>
    ofType(t, type) &&
    (!q ||
      [t.txnId, t.title, t.detail ?? '', t.ticketId ?? '', ...(t.challanNos ?? [])].join(' ').toLowerCase().includes(q))
  const filtered = transactions.filter(matchesSearchAndType)
  const visible = filtered.filter((t) => direction === 'all' || t.direction === direction)

  // Group by month, keeping newest first
  const groups: Array<{ month: string; items: Transaction[] }> = []
  for (const t of [...visible].sort((a, b) => b.createdAt.localeCompare(a.createdAt))) {
    const month = monthLabel(t.createdAt)
    const last = groups[groups.length - 1]
    if (last?.month === month) last.items.push(t)
    else groups.push({ month, items: [t] })
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Transactions</h1>
        {transactions.length > 0 && (
          <button
            type="button"
            onClick={onDownloadStatement}
            aria-label="Download statement"
            className="flex h-11 w-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:w-auto sm:px-4"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Download statement</span>
          </button>
        )}
      </header>

      {transactions.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <Receipt className="h-6 w-6" />
          </span>
          <p className="mt-4 text-sm font-semibold text-slate-900">No transactions yet</p>
          <p className="mt-1 max-w-xs text-sm text-slate-500">
            Challan payments, refunds, cashback and the plan credits you use will show here.
          </p>
          <button
            type="button"
            onClick={onOpenChallans}
            className="mt-5 h-11 rounded-xl bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
          >
            Check challans
          </button>
        </div>
      ) : (
        <>
          {/* Summary: scrolls sideways on phones */}
          <div className="-mx-4 mt-5 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
            <SummaryTile
              label="Paid"
              value={rupees(paid)}
              sub="Successful challan payments"
              icon={ArrowUpRight}
              tone="bg-slate-100 text-slate-600"
            />
            <SummaryTile
              label="Credited to you"
              value={rupees(credited)}
              sub={onTheWay > 0 ? `${rupees(onTheWay)} refund on the way` : 'Refunds and cashback'}
              icon={ArrowDownLeft}
              tone="bg-emerald-50 text-emerald-700"
            />
            <SummaryTile
              label="Saved with your plan"
              value={rupees(saved)}
              sub={`${usedCount} plan ${usedCount === 1 ? 'credit' : 'credits'} used`}
              icon={Sparkles}
              tone="bg-amber-50 text-amber-700"
            />
          </div>

          <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
            {/* Plan credits: above the list on phones, beside it on desktop */}
            <aside className={`${cardClass} lg:sticky lg:top-20 lg:order-last`}>
              <div className="border-b border-slate-100 px-5 py-4">
                <h2 className="text-base font-semibold text-slate-900">Plan credits</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {planName} · {planCredits[0]?.period ?? ''}
                </p>
              </div>
              <ul className="space-y-5 px-5 py-5">
                {planCredits.map((c) => {
                  const left = Math.max(c.limit - c.used, 0)
                  return (
                    <li key={c.kind}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium text-slate-900">{c.label}</span>
                        <span className="text-sm text-slate-500 tabular-nums">
                          <span className="font-semibold text-slate-900">{left}</span> of {c.limit} left
                        </span>
                      </div>
                      <div
                        className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
                        role="meter"
                        aria-label={`${c.label} left`}
                        aria-valuemin={0}
                        aria-valuemax={c.limit}
                        aria-valuenow={left}
                      >
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(left / c.limit) * 100}%` }} />
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400 tabular-nums">{c.used} used</p>
                    </li>
                  )
                })}
              </ul>
            </aside>

            <div className="lg:col-span-2">
              {/* Search and type */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <label className="relative flex-1">
                  <span className="sr-only">Search transactions</span>
                  <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by ID, challan or ticket…"
                    className={`${controlClass} w-full pr-4 pl-11 placeholder:text-slate-400`}
                  />
                </label>
                <div className="relative">
                  <select
                    aria-label="Filter by type"
                    value={type}
                    onChange={(e) => setType(e.target.value as TypeFilter)}
                    className={`${controlClass} w-full appearance-none pr-10 pl-4 sm:w-52`}
                  >
                    {typeFilters.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* Credit and debit chips */}
              <div role="tablist" aria-label="Credits or debits" className="mt-4 flex gap-2">
                {directions.map((d) => {
                  const on = direction === d.id
                  const count = filtered.filter((t) => d.id === 'all' || t.direction === d.id).length
                  return (
                    <button
                      key={d.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setDirection(d.id)}
                      className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors ${
                        on
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {d.label}
                      <span className={`text-xs tabular-nums ${on ? 'text-emerald-100' : 'text-slate-400'}`}>{count}</span>
                    </button>
                  )
                })}
              </div>

              {groups.length === 0 ? (
                <div className="mt-5 rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center">
                  <p className="text-sm font-semibold text-slate-900">No transactions match</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      setType('all')
                      setDirection('all')
                    }}
                    className="mt-2 min-h-11 text-sm font-semibold text-emerald-700 hover:underline"
                  >
                    Clear search and filters
                  </button>
                </div>
              ) : (
                <div className="mt-5 space-y-6">
                  {groups.map((g) => (
                    <section key={g.month}>
                      <h2 className="mb-2 px-1 text-xs font-semibold tracking-wide text-slate-500 uppercase">{g.month}</h2>
                      <ul className={`${cardClass} divide-y divide-slate-100 overflow-hidden`}>
                        {g.items.map((t) => (
                          <li key={t.id}>
                            <Row t={t} onOpen={() => open(t.id)} />
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

/** Shows a skeleton of this screen while its data loads */
export function Transactions(props: TransactionsProps) {
  return props.isLoading ? <TransactionsSkeleton /> : <TransactionsContent {...props} />
}
