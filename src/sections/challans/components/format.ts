import type { Challan, Coupon } from '@/../product/sections/challans/types'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** ₹1,24,500 — Indian digit grouping */
export function formatINR(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

/** "29 Nov 2026" from an ISO string, read as written so IST is kept */
export function formatDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** "10:14 pm" from an ISO string */
export function formatTime(iso: string) {
  const [h, m] = iso.slice(11, 16).split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`
}

/** "11 days", "1 month", "6 months 7 days" between two ISO dates */
export function pendingSince(fromIso: string, toIso: string) {
  const [fy, fm, fd] = fromIso.slice(0, 10).split('-').map(Number)
  const [ty, tm, td] = toIso.slice(0, 10).split('-').map(Number)
  let months = (ty - fy) * 12 + (tm - fm)
  let days = td - fd
  if (days < 0) {
    months -= 1
    // Days in the month before `to`
    days += new Date(Date.UTC(ty, tm - 1, 0)).getUTCDate()
  }
  months = Math.max(months, 0)
  const parts: string[] = []
  if (months > 0) parts.push(`${months} month${months === 1 ? '' : 's'}`)
  if (days > 0 || months === 0) parts.push(`${days} day${days === 1 ? '' : 's'}`)
  return parts.join(' ')
}

export interface PaymentBreakdown {
  count: number
  /** Selected challans of each type and their amount, for the summary rows */
  online: { count: number; amount: number }
  court: { count: number; amount: number }
  challanAmount: number
  fee: number
  waived: number
  /** Saving from the applied coupon, capped so the total never goes below zero */
  couponDiscount: number
  couponCode?: string
  total: number
}

/** Total rupees a coupon takes off */
export const couponValue = (coupon: Coupon) => coupon.parts.reduce((sum, p) => sum + p.amount, 0)

/** Why a coupon can't be used on this payment, or null when it can */
export function couponBlocker(coupon: Coupon, challanAmount: number) {
  return coupon.minAmount && challanAmount < coupon.minAmount
    ? `Add ${formatINR(coupon.minAmount - challanAmount)} more in challans to use this`
    : null
}

/** Fee is charged per challan; the plan waives it on as many as still have a fee waiver */
export function computeBreakdown(
  selected: Challan[],
  convenienceFee: number,
  freeLeft: number,
  coupon?: Coupon,
): PaymentBreakdown {
  const count = selected.length
  const challanAmount = selected.reduce((sum, c) => sum + c.amount, 0)
  const fee = count * convenienceFee
  const waived = Math.min(count, freeLeft) * convenienceFee
  const ofType = (type: Challan['type']) => {
    const list = selected.filter((c) => c.type === type)
    return { count: list.length, amount: list.reduce((sum, c) => sum + c.amount, 0) }
  }
  const beforeCoupon = challanAmount + fee - waived
  const usable = coupon && !couponBlocker(coupon, challanAmount) ? coupon : undefined
  const couponDiscount = usable ? Math.min(couponValue(usable), beforeCoupon) : 0
  return {
    count,
    online: ofType('online'),
    court: ofType('court'),
    challanAmount,
    fee,
    waived,
    couponDiscount,
    couponCode: usable?.code,
    total: beforeCoupon - couponDiscount,
  }
}

export function todayIso() {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}
