import { useEffect } from 'react'
import { ArrowLeft, Clock3, Lock, X } from 'lucide-react'
import type { Challan, Coupon } from '@/../product/sections/challans/types'
import type { PaymentBreakdown } from './format'
import { formatINR, pendingSince } from './format'
import { PaymentLines } from './PaymentSummary'
import { CouponCard } from './CouponCard'

interface ReviewSheetProps {
  challans: Challan[]
  breakdown: PaymentBreakdown
  convenienceFee: number
  /** Date the pending age is measured to (ISO) */
  today: string
  coupons: Coupon[]
  appliedCouponCode?: string
  onApplyCoupon: (code: string) => void
  onRemoveCoupon: () => void
  onConfirm?: () => void
  onCancel?: () => void
}

/** Coupon card, shown above the payment summary when there are offers */
function Coupons({
  coupons,
  appliedCouponCode,
  breakdown,
  onApplyCoupon,
  onRemoveCoupon,
}: Pick<ReviewSheetProps, 'coupons' | 'appliedCouponCode' | 'breakdown' | 'onApplyCoupon' | 'onRemoveCoupon'>) {
  if (coupons.length === 0) return null
  return (
    <CouponCard
      coupons={coupons}
      appliedCode={appliedCouponCode}
      challanAmount={breakdown.challanAmount}
      onApply={onApplyCoupon}
      onRemove={onRemoveCoupon}
    />
  )
}

/** Online challans first, then court; each group numbered and totalled. `boxed` puts each group in its own card */
function ChallanGroups({ challans, today, boxed = false }: { challans: Challan[]; today: string; boxed?: boolean }) {
  const groups = [
    {
      label: 'Online challans',
      tone: 'text-sky-700',
      count: 'text-sky-500',
      list: challans.filter((c) => c.type === 'online'),
    },
    {
      label: 'Court challans',
      tone: 'text-rose-800',
      count: 'text-rose-500',
      list: challans.filter((c) => c.type === 'court'),
    },
  ].filter((g) => g.list.length > 0)

  return (
    <>
      {groups.map((g) => (
        <section
          key={g.label}
          aria-label={g.label}
          className={boxed ? 'mb-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6' : 'mb-5'}
        >
          <h3 className={`text-base font-semibold ${g.tone}`}>
            {g.label} <span className={`ml-1 ${g.count}`}>{g.list.length}</span>
          </h3>
          <ol className="mt-2.5 space-y-2.5">
            {g.list.map((c, i) => (
              <li
                key={c.id}
                className={`rounded-2xl border p-4 ${boxed ? 'border-slate-100 bg-slate-50' : 'border-slate-200 bg-white dark:border-slate-700'}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="min-w-0 truncate font-mono text-sm font-bold text-slate-900 dark:text-white">
                    <span className="font-normal text-slate-500">{i + 1}.</span> {c.challanNo}
                  </span>
                  <span className="shrink-0 text-base font-semibold text-slate-900 tabular-nums dark:text-white">
                    {formatINR(c.amount)}
                  </span>
                </div>
                <div className="mt-1.5 flex items-start justify-between gap-3">
                  <p className="min-w-0 text-sm text-slate-600 dark:text-slate-300">{c.offence}</p>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full ${boxed ? 'bg-white' : 'bg-slate-100'} px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300`}
                  >
                    <Clock3 className="h-3.5 w-3.5" />
                    {pendingSince(c.date, today)}
                  </span>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-3 flex items-center justify-between gap-4 border-t border-slate-200 pt-3 text-sm dark:border-slate-800">
            <span className="font-semibold text-slate-900 dark:text-white">Total {g.label.toLowerCase()}</span>
            <span className="font-semibold text-slate-900 tabular-nums dark:text-white">
              {formatINR(g.list.reduce((sum, c) => sum + c.amount, 0))}
            </span>
          </div>
        </section>
      ))}
    </>
  )
}

function PayButton({ total, onConfirm }: { total: number; onConfirm?: () => void }) {
  return (
    <>
      <button
        type="button"
        onClick={onConfirm}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 text-base font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
      >
        <Lock className="h-4 w-4" />
        Pay {formatINR(total)}
      </button>
      <p className="mt-2 text-center text-xs text-slate-400 dark:text-slate-500">
        Secure payment. You can track progress in My tickets.
      </p>
    </>
  )
}

const summaryLine = (count: number) => `${count} challan${count === 1 ? '' : 's'} will be submitted for resolution.`

/** Phones only: bottom sheet over the list. From md up the review opens as its own page (ReviewPage) */
export function ReviewSheet(props: ReviewSheetProps) {
  const { challans, breakdown, convenienceFee, today, onConfirm, onCancel } = props
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel?.()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onCancel])

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center sm:p-6 md:hidden">
      <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]" onClick={onCancel} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-title"
        className="relative flex max-h-[90vh] w-full flex-col rounded-t-2xl bg-white shadow-xl sm:max-w-md sm:rounded-2xl dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-6 sm:pt-6">
          <div>
            <span
              className="mx-auto mb-3 block h-1 w-10 rounded-full bg-slate-300 sm:hidden dark:bg-slate-700"
              aria-hidden
            />
            <h2 id="review-title" className="text-lg font-semibold text-slate-900 dark:text-white">
              Review and pay
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{summaryLine(breakdown.count)}</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="-mt-1 -mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 overflow-y-auto px-5 sm:px-6">
          <ChallanGroups challans={challans} today={today} />
          <div className="mb-5">
            <Coupons {...props} />
          </div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Payment summary</h3>
          <div className="mt-2.5">
            <PaymentLines breakdown={breakdown} convenienceFee={convenienceFee} />
          </div>
        </div>

        <div className="mt-5 border-t border-slate-100 px-5 pt-4 pb-5 sm:px-6 sm:pb-6 dark:border-slate-800">
          <PayButton total={breakdown.total} onConfirm={onConfirm} />
        </div>
      </div>
    </div>
  )
}

/**
 * Tablet and desktop: Review and pay as a page inside the app shell, with a back button to the list.
 * Selected challans on the left; payment summary and Pay on the right, kept in view while scrolling.
 */
export function ReviewPage(props: ReviewSheetProps) {
  const { challans, breakdown, convenienceFee, today, onConfirm, onCancel } = props
  return (
    <div>
      <header className="flex items-start gap-3">
        <button
          type="button"
          onClick={onCancel}
          aria-label="Back to challans"
          className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-200"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Review and pay</h1>
          <p className="mt-1 text-sm text-slate-500">{summaryLine(breakdown.count)}</p>
        </div>
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <ChallanGroups challans={challans} today={today} boxed />
        </div>
        <div className="min-w-0 space-y-5 lg:col-span-2">
          <Coupons {...props} />
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900">Payment summary</h2>
            <div className="mt-3">
              <PaymentLines breakdown={breakdown} convenienceFee={convenienceFee} />
            </div>
            <div className="mt-5">
              <PayButton total={breakdown.total} onConfirm={onConfirm} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
