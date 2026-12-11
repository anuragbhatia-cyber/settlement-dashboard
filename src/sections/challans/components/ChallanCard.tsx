import { useState } from 'react'
import type { MouseEvent } from 'react'
import { ArrowRight, BadgeCheck, Check, Clock3, Copy, MapPin } from 'lucide-react'
import type { Challan } from '@/../product/sections/challans/types'
import { formatDate, formatINR, pendingSince } from './format'

interface ChallanCardProps {
  challan: Challan
  /** Date used for "Pending since" (ISO) */
  today: string
  selected?: boolean
  onToggle?: () => void
  onViewDetails?: () => void
}

const shadow = 'shadow-[0_1px_2px_rgba(15,23,42,0.05),0_6px_16px_-4px_rgba(15,23,42,0.1)]'

export function ChallanCard({ challan, today, selected = false, onToggle, onViewDetails }: ChallanCardProps) {
  const [copied, setCopied] = useState(false)
  const isCourt = challan.type === 'court'
  const isPending = challan.state === 'pending'
  const selectable = isPending

  const copy = (e: MouseEvent) => {
    e.stopPropagation()
    navigator.clipboard?.writeText(challan.challanNo).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <article
      onClick={selectable ? onToggle : undefined}
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition dark:bg-slate-900 ${shadow} ${
        selected
          ? 'border-emerald-600 ring-1 ring-emerald-600 dark:border-emerald-500 dark:ring-emerald-500'
          : 'border-slate-200 dark:border-slate-800'
      } ${selectable ? 'cursor-pointer hover:border-slate-300 hover:shadow-md dark:hover:border-slate-700' : ''}`}
    >
      {/* Type tab */}
      <span
        className={`self-start rounded-br-lg px-3 py-1 text-xs font-medium ${
          isCourt
            ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300'
            : 'bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300'
        }`}
      >
        {isCourt ? 'Court challan' : 'Online challan'}
      </span>

      <div className="flex flex-1 flex-col px-5 pt-1.5 pb-2">
        <div className="flex items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
            <span className="truncate tabular-nums">#{challan.challanNo}</span>
            <button
              type="button"
              onClick={copy}
              aria-label={copied ? 'Challan number copied' : 'Copy challan number'}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </p>

          {isPending && (
            <button
              type="button"
              role="checkbox"
              aria-checked={selected}
              aria-label={`Select challan ${challan.challanNo}`}
              disabled={!selectable}
              onClick={(e) => {
                e.stopPropagation()
                onToggle?.()
              }}
              className="-my-2 -mr-2.5 flex h-11 w-11 shrink-0 items-center justify-center disabled:cursor-not-allowed"
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-md border-2 transition-colors ${
                  !selectable
                    ? 'border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800'
                    : selected
                      ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500'
                      : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                }`}
              >
                {selected && <Check className="h-4 w-4" strokeWidth={3} />}
              </span>
            </button>
          )}
        </div>

        <p className="mt-0.5 text-xl font-medium text-slate-900 tabular-nums dark:text-white">{formatINR(challan.amount)}</p>

        <p className="mt-0.5 truncate text-sm leading-snug text-slate-800 dark:text-slate-200" title={challan.offence}>
          {challan.offence}
        </p>

        <p className="mt-1 mb-3 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {formatDate(challan.date)} · {challan.location}
          </span>
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 border-t border-slate-100 pt-1 dark:border-slate-800">
          <span className="flex flex-wrap items-center gap-2">
            {isPending && (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                <Clock3 className="h-3 w-3" />
                Pending {pendingSince(challan.date, today)}
              </span>
            )}
            {challan.state === 'submitted' && (
              <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
                <Clock3 className="h-3 w-3" />
                In progress
              </span>
            )}
            {challan.state === 'paid' && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <Check className="h-3 w-3" strokeWidth={3} />
                Paid
              </span>
            )}
            {challan.resolvedByLawyered && (
              <span className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                <BadgeCheck className="h-3 w-3" />
                Resolved by Lawyered
              </span>
            )}
          </span>

          <span className="-mr-2 ml-auto flex items-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onViewDetails?.()
              }}
              className="group inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/10"
            >
              Details
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </span>
        </div>
      </div>
    </article>
  )
}
