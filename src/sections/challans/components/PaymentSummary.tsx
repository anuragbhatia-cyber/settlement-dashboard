import { BadgeCheck, BadgePercent, Sparkles } from 'lucide-react'
import type { PaymentBreakdown } from './format'
import { formatINR } from './format'

interface PaymentSummaryBarProps {
  breakdown: PaymentBreakdown
  freeLeft: number
  freeLimit: number
  onPay?: () => void
}

export function PaymentLines({ breakdown, convenienceFee }: { breakdown: PaymentBreakdown; convenienceFee: number }) {
  const groups = [
    { label: 'Online challans', ...breakdown.online },
    { label: 'Court challans', ...breakdown.court },
  ].filter((g) => g.count > 0)

  return (
    <div className="text-sm">
      {/* Challans and their fees, by type */}
      <dl className="rounded-2xl border border-slate-200 px-4 py-3.5 dark:border-slate-700">
        {groups.map((g, i) => (
          <div key={g.label} className={i > 0 ? 'mt-3' : ''}>
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-slate-900 dark:text-white">
                {g.label} ({g.count})
              </dt>
              <dd className="font-semibold text-slate-900 tabular-nums dark:text-white">{formatINR(g.amount)}</dd>
            </div>
            <div className="mt-1 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">
                Convenience fee{' '}
                <span className="text-slate-400">
                  ({g.count} × {formatINR(convenienceFee)})
                </span>
              </dt>
              <dd className="text-slate-500 tabular-nums dark:text-slate-400">{formatINR(g.count * convenienceFee)}</dd>
            </div>
          </div>
        ))}
        <div className="mt-3.5 flex justify-between gap-4 border-t border-slate-100 pt-3 dark:border-slate-800">
          <dt className="font-semibold text-slate-900 dark:text-white">Subtotal</dt>
          <dd className="font-semibold text-slate-900 tabular-nums dark:text-white">
            {formatINR(breakdown.challanAmount + breakdown.fee)}
          </dd>
        </div>
      </dl>

      {breakdown.waived > 0 && (
        <div className="mt-2.5 flex items-center justify-between gap-4 rounded-xl bg-emerald-50 px-4 py-3 font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
          <span className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            Waived under your plan
          </span>
          <span className="tabular-nums">−{formatINR(breakdown.waived)}</span>
        </div>
      )}

      {breakdown.couponDiscount > 0 && (
        <div className="mt-2.5 flex items-center justify-between gap-4 rounded-xl bg-emerald-50 px-4 py-3 font-semibold text-emerald-700">
          <span className="flex items-center gap-2">
            <BadgePercent className="h-4 w-4" />
            Coupon {breakdown.couponCode}
          </span>
          <span className="tabular-nums">−{formatINR(breakdown.couponDiscount)}</span>
        </div>
      )}

      <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-slate-200 pt-3 dark:border-slate-700">
        <span className="text-base font-semibold text-slate-900 dark:text-white">Grand total</span>
        <span className="text-xl font-semibold text-slate-900 tabular-nums dark:text-white">
          {formatINR(breakdown.total)}
        </span>
      </div>
      <p className="mt-1.5 text-xs text-slate-400 dark:text-slate-500">Fee is tentative and shown before GST.</p>
    </div>
  )
}

/**
 * Floating payment bar pinned to the bottom of the content area while the list scrolls:
 * selection count, fee-waiver challans left, total and "Pay and submit". The full breakdown is in the review sheet.
 */
export function PaymentSummaryBar({ breakdown, freeLeft, freeLimit, onPay }: PaymentSummaryBarProps) {
  const none = breakdown.count === 0

  return (
    <div className="sticky bottom-24 z-20 mt-6 md:bottom-[42px]">
      <div className="rounded-2xl border border-slate-200 bg-white/95 px-4 py-4 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.3)] backdrop-blur sm:px-6 sm:py-5 dark:border-slate-700 dark:bg-slate-900/95">
        <div className="flex items-center gap-3">
          <div className="flex min-h-11 min-w-0 flex-1 items-center gap-3">
            <span className="min-w-0">
              <span className="block truncate text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                {none
                  ? 'No challans selected'
                  : `${breakdown.count} challan${breakdown.count === 1 ? '' : 's'} selected`}
                <span className="hidden sm:inline">
                  {' '}
                  ·{' '}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {freeLeft} of {freeLimit} fee-waivers left
                  </span>
                </span>
              </span>
              <span className="mt-0.5 flex flex-wrap items-center gap-x-2 sm:mt-1 gap-y-1">
                <span className="text-xl leading-tight font-semibold text-slate-900 tabular-nums sm:text-2xl dark:text-white">
                  {formatINR(breakdown.total)}
                </span>
                {breakdown.waived > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                    {formatINR(breakdown.waived)} waived
                  </span>
                )}
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={onPay}
            disabled={none}
            className="h-12 shrink-0 rounded-xl bg-emerald-700 px-5 text-sm sm:h-14 sm:text-base font-semibold whitespace-nowrap text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 sm:px-6 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            Pay and submit
          </button>
        </div>
      </div>
    </div>
  )
}
