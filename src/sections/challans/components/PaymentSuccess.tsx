import { ArrowRight, CircleCheck, Sparkles } from 'lucide-react'
import type { Challan, PaymentResult } from '@/../product/sections/challans/types'
import { formatINR } from './format'

interface PaymentSuccessProps {
  result: PaymentResult
  challans: Challan[]
  onViewTickets?: () => void
  onBack?: () => void
}

export function PaymentSuccess({ result, challans, onViewTickets, onBack }: PaymentSuccessProps) {
  const paid = challans.filter((c) => result.challanIds.includes(c.id))
  return (
    <div role="status" className="mx-auto max-w-lg py-6 text-center sm:py-10">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 ring-8 ring-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-500/5">
        <CircleCheck className="h-8 w-8" />
      </span>
      <h2 className="mt-6 text-2xl font-semibold text-slate-900 dark:text-white">{formatINR(result.amountPaid)} paid</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        {paid.length} challan{paid.length === 1 ? '' : 's'} submitted. We&apos;ll update you as each one is resolved.
      </p>
      {result.feeWaived > 0 && (
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          You saved {formatINR(result.feeWaived)} in convenience fees
        </p>
      )}

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.05),0_6px_16px_-4px_rgba(15,23,42,0.1)] text-left dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400">Ticket</span>
          <span className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">{result.ticketId}</span>
            <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
              In progress
            </span>
          </span>
        </div>
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {paid.map((c) => (
            <li key={c.id} className="flex items-start justify-between gap-3 px-5 py-3">
              <span className="text-sm text-slate-700 dark:text-slate-300">{c.offence}</span>
              <span className="shrink-0 text-sm font-medium text-slate-900 tabular-nums dark:text-white">{formatINR(c.amount)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onViewTickets}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          View in My tickets
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-12 items-center justify-center rounded-xl px-6 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Back to challans
        </button>
      </div>
    </div>
  )
}
