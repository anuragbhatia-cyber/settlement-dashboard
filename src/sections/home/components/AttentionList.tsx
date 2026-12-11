import { ChevronRight, CircleCheck } from 'lucide-react'

export interface AttentionItem {
  id: string
  title: string
  detail: string
  actionLabel: string
  onAction?: () => void
}

/** Shown on Home: at most this many rows; "View all" opens every alert on My vehicle */
const MAX_ROWS = 3

export function AttentionList({ items, onViewAll }: { items: AttentionItem[]; onViewAll?: () => void }) {
  const shown = items.slice(0, MAX_ROWS)

  return (
    <section aria-labelledby="attention-heading">
      {/* Heading sits above the card, like Quick actions and Your benefits */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="attention-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
          Needs your attention
        </h2>
        <div className="flex items-center gap-2">
          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="-mr-2 inline-flex min-h-11 items-center gap-0.5 rounded-lg px-2 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {items.length === 0 ? (
          <div className="flex items-center gap-3 px-5 py-5 sm:px-6">
            <CircleCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              You&apos;re all set. Nothing needs action right now.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {shown.map(({ id, title, detail, actionLabel, onAction }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={onAction}
                  className="group flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-slate-50 sm:px-6 dark:hover:bg-slate-800/50"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white">{title}</span>
                    <span className="mt-0.5 block text-sm text-slate-500 dark:text-slate-400">{detail}</span>
                  </span>
                  <span className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-emerald-700 sm:flex dark:text-emerald-400">
                    {actionLabel}
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 sm:hidden" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
