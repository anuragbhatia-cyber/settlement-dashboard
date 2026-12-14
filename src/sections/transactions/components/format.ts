import type { LucideIcon } from 'lucide-react'
import { FileWarning, Gift, RotateCcw, ShieldCheck, ShieldPlus } from 'lucide-react'
import type {
  BenefitKind,
  Transaction,
  TransactionKind,
  TransactionStatus,
} from '@/../product/sections/transactions/types'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FULL_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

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

/** "December 2026" */
export function monthLabel(iso: string) {
  const [y, m] = iso.slice(0, 7).split('-').map(Number)
  return `${FULL_MONTHS[m - 1]} ${y}`
}

/** "₹10,200" in the Indian grouping */
export function rupees(amount: number) {
  return `₹${Math.abs(amount).toLocaleString('en-IN')}`
}

const benefitNames: Record<BenefitKind, [string, string]> = {
  freeChallan: ['fee-waiver challan', 'fee-waiver challans'],
  onsite: ['on-site visit', 'on-site visits'],
}

/** "+₹250", "−₹1,500", "+6 fee-waiver challans", "−1 on-site visit" */
export function amountLabel(t: Transaction) {
  const sign = t.direction === 'credit' ? '+' : '−'
  if (t.benefit) {
    const [one, many] = benefitNames[t.benefit.kind]
    return `${sign}${t.benefit.count} ${t.benefit.count === 1 ? one : many}`
  }
  return `${sign}${rupees(t.amount ?? 0)}`
}

export const kindMeta: Record<TransactionKind, { label: string; icon: LucideIcon }> = {
  challanPayment: { label: 'Challan payment', icon: FileWarning },
  refund: { label: 'Refund', icon: RotateCcw },
  cashback: { label: 'Cashback', icon: Gift },
  benefitAdded: { label: 'Plan credit added', icon: ShieldPlus },
  benefitUsed: { label: 'Plan credit used', icon: ShieldCheck },
}

export const statusMeta: Record<TransactionStatus, { label: string; chip: string; dot: string }> = {
  success: { label: 'Successful', chip: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  pending: { label: 'Pending', chip: 'bg-amber-50 text-amber-800', dot: 'bg-amber-500' },
  failed: { label: 'Failed', chip: 'bg-red-50 text-red-700', dot: 'bg-red-500' },
}

/** Icon tile colours: green for credits, slate for debits, red for failures */
export function tileClass(t: Transaction) {
  if (t.status === 'failed') return 'bg-red-50 text-red-600'
  return t.direction === 'credit' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
}

export function amountClass(t: Transaction) {
  if (t.status === 'failed') return 'text-slate-400 line-through'
  return t.direction === 'credit' ? 'text-emerald-700' : 'text-slate-900'
}
