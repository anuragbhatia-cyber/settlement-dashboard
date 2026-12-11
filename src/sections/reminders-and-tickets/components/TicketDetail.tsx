import type { LucideIcon } from 'lucide-react'
import { Activity, ArrowLeft, CalendarDays, Car, FileText, Info, MessageSquareText, Phone, Tag } from 'lucide-react'
import type { Ticket, Vehicle } from '@/../product/sections/reminders-and-tickets/types'
import { formatDate, formatTime, statusMeta, typeLabels } from './format'

interface TicketDetailProps {
  ticket: Ticket
  /** The policy's vehicle, shown in the details */
  vehicle?: Vehicle
  onBack?: () => void
}

const cardClass = 'rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'

function CardHeader({ icon: Icon, title, count }: { icon: LucideIcon; title: string; count?: number }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4 sm:px-6 dark:border-slate-800">
      <Icon className="h-[18px] w-[18px] text-slate-400" />
      <h2 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h2>
      {count !== undefined && (
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500 tabular-nums dark:bg-slate-800 dark:text-slate-400">
          {count}
        </span>
      )}
    </div>
  )
}

function DetailItem({
  icon: Icon,
  label,
  value,
  sub,
  wide,
}: {
  icon: LucideIcon
  label: string
  value: string
  sub?: string
  wide?: boolean
}) {
  return (
    <div className={`flex gap-3.5 ${wide ? 'sm:col-span-2' : ''}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">{label}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-slate-900 dark:text-white">{value}</p>
        {sub && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{sub}</p>}
      </div>
    </div>
  )
}

/** Full-page ticket view: header, details and timeline */
export function TicketDetail({ ticket, vehicle, onBack }: TicketDetailProps) {
  const status = statusMeta[ticket.status]
  const events = [...ticket.timeline].reverse()

  return (
    <div>
      {/* Header */}
      <div className={`${cardClass} flex flex-wrap items-start gap-3 px-4 py-5 sm:gap-4 sm:px-6`}>
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to tickets"
          className="-ml-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-w-0 flex-1 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white">
              {ticket.ticketId}
            </h1>
            <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${status.chip}`}>
              {status.label}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {typeLabels[ticket.type]} · Raised {formatDate(ticket.createdAt)}
          </p>
        </div>
        <div className="w-full pl-14 sm:w-auto sm:pt-1 sm:pl-0 sm:text-right">
          <p className="text-xs text-slate-500 dark:text-slate-400">Last update</p>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {formatDate(ticket.updatedAt)}, {formatTime(ticket.updatedAt)}
          </p>
        </div>
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-3">
        {/* Details */}
        <section aria-label="Ticket details" className={`${cardClass} lg:col-span-2`}>
          <CardHeader icon={Info} title="Ticket details" />
          <div className="px-5 py-5 sm:px-6">
            <p className="text-xl leading-snug font-semibold text-slate-900 sm:text-2xl dark:text-white">{ticket.title}</p>
            <div className="mt-5 grid gap-6 border-t border-slate-100 pt-5 sm:grid-cols-2 dark:border-slate-800">
              <DetailItem icon={Tag} label="Request type" value={typeLabels[ticket.type]} />
              {vehicle && (
                <DetailItem icon={Car} label="Vehicle" value={vehicle.registrationNo} sub={vehicle.makeModel} />
              )}
              <DetailItem
                icon={CalendarDays}
                label="Raised on"
                value={formatDate(ticket.createdAt)}
                sub={formatTime(ticket.createdAt)}
              />
              <DetailItem
                icon={Phone}
                label="Raised via"
                value={ticket.channel === 'phone' ? 'Phone call' : 'LOTS247 portal'}
              />
              <DetailItem icon={FileText} label="What was requested" value={ticket.detail} wide />
            </div>
          </div>
        </section>

        {/* Timeline, newest first */}
        <section aria-label="Timeline" className={cardClass}>
          <CardHeader icon={Activity} title="Timeline" count={events.length} />
          <ol className="px-5 py-5 sm:px-6">
            {events.map((ev, i) => {
              const last = i === events.length - 1
              const isNote = ev.kind === 'note'
              return (
                <li key={ev.id} className="relative flex gap-3.5 pb-6 last:pb-0">
                  {!last && (
                    <span className="absolute top-5 bottom-0 left-[5px] w-px bg-slate-200 dark:bg-slate-700" aria-hidden />
                  )}
                  <span
                    className={`relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full ${
                      isNote ? 'bg-emerald-500' : statusMeta[ev.status ?? 'open'].dot
                    }`}
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {isNote && <MessageSquareText className="h-3.5 w-3.5 text-slate-400" />}
                      {isNote ? 'Note' : statusMeta[ev.status ?? 'open'].label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{ev.text}</p>
                    <p className="mt-1.5 text-xs text-slate-400 dark:text-slate-500">
                      {formatDate(ev.at)}, {formatTime(ev.at)}
                      {ev.by && ` · ${ev.by}`}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    </div>
  )
}
