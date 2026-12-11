const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Formats an ISO date as "14 Mar 2027" */
export function formatDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** Whole days from `from` to `to` (both ISO dates); negative when `to` is in the past */
export function daysBetween(from: string, to: string) {
  const a = Date.UTC(...ymd(from))
  const b = Date.UTC(...ymd(to))
  return Math.round((b - a) / 86_400_000)
}

function ymd(iso: string): [number, number, number] {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return [y, m - 1, d]
}

/** Formats rupees with Indian digit grouping, e.g. ₹1,24,500 */
export function formatINR(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function todayIso() {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** Splits DL01AB1234 into "DL 01 AB 1234" for the plate */
export function plateText(reg: string) {
  const m = reg.match(/^([A-Z]{2})(\d{2})([A-Z]{1,3})(\d{4})$/)
  return m ? m.slice(1).join(' ') : reg
}
