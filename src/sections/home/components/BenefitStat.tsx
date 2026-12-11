import type { LucideIcon } from 'lucide-react'
import { ChevronRight } from 'lucide-react'

interface BenefitStatProps {
  icon: LucideIcon
  label: string
  /** Main figure, e.g. 1 */
  value: number
  /** Text after the figure, e.g. "of 2 left" */
  unit: string
  caption: string
  /** Fraction of the allowance still available (0–1); shows a meter when set */
  remaining?: number
  accent: 'teal' | 'green' | 'slate'
  className?: string
  onClick?: () => void
}

const accents = {
  teal: { icon: 'text-teal-600 dark:text-teal-400', bar: 'bg-teal-500' },
  green: { icon: 'text-green-600 dark:text-green-400', bar: 'bg-green-500' },
  slate: { icon: 'text-slate-500 dark:text-slate-400', bar: 'bg-slate-500' },
}

export function BenefitStat({ icon: Icon, label, value, unit, caption, remaining, accent, className = '', onClick }: BenefitStatProps) {
  const a = accents[accent]
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-slate-300 focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:outline-none dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 ${className}`}
    >
      <span className="flex items-start gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
        <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${a.icon}`} />
        <span className="leading-snug">{label}</span>
        <ChevronRight className="mt-0.5 ml-auto h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500 dark:text-slate-600" />
      </span>
      <span className="mt-3 flex items-baseline gap-1.5">
        <span className="text-3xl font-semibold text-slate-900 tabular-nums dark:text-white">{value}</span>
        <span className="text-sm text-slate-500 dark:text-slate-400">{unit}</span>
      </span>
      {remaining !== undefined && (
        <span className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" aria-hidden>
          <span className={`block h-full rounded-full ${a.bar}`} style={{ width: `${Math.round(remaining * 100)}%` }} />
        </span>
      )}
      <span className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">{caption}</span>
    </button>
  )
}
