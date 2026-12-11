import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { BellOff, BellRing, CheckCheck, ChevronLeft, FileWarning, ShieldCheck, Ticket } from 'lucide-react'
import type {
  AppNotification,
  NotificationKind,
  NotificationsProps,
} from '@/../product/sections/reminders-and-tickets/types'
import { daysBetween, formatDate, formatTime, todayIso } from './format'
import { NotificationsSkeleton } from './Skeleton'

// Typography: Poppins (heading and body) is applied by the app shell.

type Filter = 'all' | 'unread'

const kindMeta: Record<NotificationKind, { label: string; icon: LucideIcon; tile: string }> = {
  ticket: { label: 'Tickets', icon: Ticket, tile: 'bg-sky-50 text-sky-700' },
  challan: { label: 'Challans', icon: FileWarning, tile: 'bg-red-50 text-red-600' },
  reminder: { label: 'Reminders', icon: BellRing, tile: 'bg-amber-50 text-amber-700' },
  plan: { label: 'Plan', icon: ShieldCheck, tile: 'bg-emerald-50 text-emerald-700' },
}

const filters: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
]

const matches = (n: AppNotification, f: Filter) => f === 'all' || !n.read

const cardClass = 'rounded-2xl border border-slate-200 bg-white'

function NotificationRow({
  notification: n,
  today,
  onOpen,
}: {
  notification: AppNotification
  today: string
  onOpen: () => void
}) {
  const meta = kindMeta[n.kind]
  const Icon = meta.icon
  const days = daysBetween(n.createdAt, today)
  const when = days === 0 ? formatTime(n.createdAt) : `${formatDate(n.createdAt, false)}, ${formatTime(n.createdAt)}`

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`flex w-full items-start gap-3.5 px-4 py-4 text-left transition-colors hover:bg-slate-50 sm:px-5 ${
        n.read ? '' : 'bg-emerald-50/40'
      }`}
    >
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${meta.tile}`}>
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-3">
          <span className={`text-sm text-slate-900 ${n.read ? 'font-medium' : 'font-semibold'}`}>{n.title}</span>
          <span className="shrink-0 text-xs text-slate-400 tabular-nums">{when}</span>
        </span>
        <span className="mt-1 block text-sm text-slate-600">{n.body}</span>
        {n.actionLabel && (
          <span className="mt-2 inline-block text-sm font-semibold text-emerald-700">{n.actionLabel}</span>
        )}
      </span>
      {!n.read && <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-red-500" aria-label="Unread" />}
    </button>
  )
}

function NotificationsContent({
  notifications,
  today = todayIso(),
  onOpenNotification,
  onMarkAllRead,
  onBack,
  onOpenReminders,
}: NotificationsProps) {
  const [readIds, setReadIds] = useState<Set<string>>(
    () => new Set(notifications.filter((n) => n.read).map((n) => n.id)),
  )
  const [filter, setFilter] = useState<Filter>('all')

  const items = notifications.map((n) => ({ ...n, read: readIds.has(n.id) }))
  const unread = items.filter((n) => !n.read).length
  const visible = items.filter((n) => matches(n, filter))

  // Today, Yesterday, then everything older
  const groups = [
    { title: 'Today', items: visible.filter((n) => daysBetween(n.createdAt, today) <= 0) },
    { title: 'Yesterday', items: visible.filter((n) => daysBetween(n.createdAt, today) === 1) },
    { title: 'Earlier', items: visible.filter((n) => daysBetween(n.createdAt, today) > 1) },
  ].filter((g) => g.items.length > 0)

  const open = (id: string) => {
    setReadIds((prev) => new Set(prev).add(id))
    onOpenNotification?.(id)
  }

  const markAllRead = () => {
    setReadIds(new Set(notifications.map((n) => n.id)))
    onMarkAllRead?.()
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <header className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-1">
          {/* Phones have no header bar off Home, so the page brings its own way back */}
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-700 hover:bg-slate-200 md:hidden"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Notifications</h1>
            <p className="mt-0.5 text-sm text-slate-500">
              {unread > 0 ? `${unread} unread` : "You're all caught up"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={markAllRead}
          disabled={unread === 0}
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 disabled:text-slate-400 disabled:hover:bg-transparent"
        >
          <CheckCheck className="h-4 w-4" />
          <span className="hidden sm:inline">Mark all as read</span>
          <span className="sm:hidden">Read all</span>
        </button>
      </header>

      {/* Filter chips */}
      <div
        role="tablist"
        aria-label="Notification type"
        className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0"
      >
        {filters.map((f) => {
          const on = filter === f.id
          const count = items.filter((n) => matches(n, f.id)).length
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setFilter(f.id)}
              className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors ${
                on
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {f.label}
              <span className={`text-xs tabular-nums ${on ? 'text-emerald-100' : 'text-slate-400'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-3 lg:items-start">
        <div className="space-y-6 lg:col-span-2">
          {groups.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <BellOff className="h-6 w-6" />
              </span>
              <p className="mt-4 text-sm font-semibold text-slate-900">
                {filter === 'unread' ? 'No unread notifications' : 'Nothing here yet'}
              </p>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Updates on your tickets, challans and reminders will show up here.
              </p>
              {filter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="mt-3 min-h-11 text-sm font-semibold text-emerald-700 hover:underline"
                >
                  Show all notifications
                </button>
              )}
            </div>
          ) : (
            groups.map((g) => (
              <section key={g.title}>
                <h2 className="mb-2 px-1 text-xs font-semibold tracking-wide text-slate-500 uppercase">{g.title}</h2>
                <div className={`${cardClass} divide-y divide-slate-100 overflow-hidden`}>
                  {g.items.map((n) => (
                    <NotificationRow key={n.id} notification={n} today={today} onOpen={() => open(n.id)} />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>

        {/* Alerts card: beside the list on desktop, below it on phones */}
        <aside className={`${cardClass} p-5 lg:mt-6`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <BellRing className="h-5 w-5" />
          </span>
          <h2 className="mt-3 text-base font-semibold text-slate-900">PUC and insurance alerts</h2>
          <p className="mt-1 text-sm text-slate-600">
            Choose SMS or WhatsApp, and how many days before expiry you hear from us.
          </p>
          <button
            type="button"
            onClick={onOpenReminders}
            className="mt-4 h-11 w-full rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            Manage reminders
          </button>
        </aside>
      </div>
    </div>
  )
}

/** Shows a skeleton of this screen while its data loads */
export function Notifications(props: NotificationsProps) {
  return props.isLoading ? <NotificationsSkeleton /> : <NotificationsContent {...props} />
}
