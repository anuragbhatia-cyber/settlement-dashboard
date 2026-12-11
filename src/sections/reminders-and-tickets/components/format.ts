import type { Ticket, TicketStatus } from '@/../product/sections/reminders-and-tickets/types'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "20 Dec 2026" from an ISO string, read as written so IST is kept */
export function formatDate(iso: string, withYear = true) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return withYear ? `${d} ${MONTHS[m - 1]} ${y}` : `${d} ${MONTHS[m - 1]}`
}

/** "3:20 pm" from an ISO string */
export function formatTime(iso: string) {
  const [h, m] = iso.slice(11, 16).split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`
}

/** Whole days from `from` to `to` (ISO dates); negative when `to` is past */
export function daysBetween(from: string, to: string) {
  const parse = (iso: string) => {
    const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
    return Date.UTC(y, m - 1, d)
  }
  return Math.round((parse(to) - parse(from)) / 86_400_000)
}

export function todayIso() {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export const statusMeta: Record<TicketStatus, { label: string; chip: string; dot: string }> = {
  open: {
    label: 'Open',
    chip: 'bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300',
    dot: 'bg-amber-500',
  },
  inProgress: {
    label: 'In progress',
    chip: 'bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
    dot: 'bg-sky-500',
  },
  closed: {
    label: 'Closed',
    chip: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    dot: 'bg-slate-400',
  },
}

export const typeLabels: Record<Ticket['type'], string> = {
  callBack: 'Lawyer call-back',
  onsite: 'On-site lawyer',
  rtoGuidance: 'RTO guidance',
  challanResolution: 'Challan resolution',
  phone: 'Phone request',
}
