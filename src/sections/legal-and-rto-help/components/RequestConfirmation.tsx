import { ArrowRight, CircleCheck } from 'lucide-react'
import type { Ticket } from '@/../product/sections/legal-and-rto-help/types'

interface RequestConfirmationProps {
  ticket: Ticket
  title: string
  /** What happens next, e.g. "A lawyer will call you" */
  nextStep: string
  onViewTickets?: () => void
  onDismiss?: () => void
  dismissLabel?: string
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "6:12 pm today" or "5:48 pm, 9 Dec", read straight from the ISO string so the shown time matches IST */
function formatExpected(expectedBy: string, createdAt: string) {
  const [h, m] = expectedBy.slice(11, 16).split(':').map(Number)
  const time = `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`
  if (expectedBy.slice(0, 10) === createdAt.slice(0, 10)) return `${time} today`
  const [, mo, d] = expectedBy.slice(0, 10).split('-').map(Number)
  return `${time}, ${d} ${MONTHS[mo - 1]}`
}

export function RequestConfirmation({
  ticket,
  title,
  nextStep,
  onViewTickets,
  onDismiss,
  dismissLabel = 'Raise another request',
}: RequestConfirmationProps) {
  return (
    <div role="status" className="flex flex-col items-start">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
        <CircleCheck className="h-6 w-6" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        {nextStep} by <span className="font-semibold text-slate-900 dark:text-white">{formatExpected(ticket.expectedBy, ticket.createdAt)}</span>.
      </p>

      <dl className="mt-4 flex w-full flex-wrap gap-x-6 gap-y-2 rounded-xl bg-slate-50 px-4 py-3 text-sm dark:bg-slate-800/60">
        <div>
          <dt className="text-xs text-slate-500 dark:text-slate-400">Ticket</dt>
          <dd className="font-semibold text-slate-900 tabular-nums dark:text-white">{ticket.ticketId}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500 dark:text-slate-400">Status</dt>
          <dd className="font-medium text-amber-700 dark:text-amber-400">Open</dd>
        </div>
        <div className="min-w-0 basis-full">
          <dt className="text-xs text-slate-500 dark:text-slate-400">Request</dt>
          <dd className="text-slate-700 dark:text-slate-300">{ticket.detail}</dd>
        </div>
      </dl>

      <div className="mt-5 flex w-full flex-col gap-2 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onViewTickets}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          View in My tickets
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="inline-flex h-11 items-center justify-center rounded-xl px-4 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {dismissLabel}
        </button>
      </div>
    </div>
  )
}
