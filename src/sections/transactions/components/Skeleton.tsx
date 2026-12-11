/** One grey placeholder block that pulses while data loads */
function Bone({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-slate-200 motion-reduce:animate-none ${className}`} aria-hidden />
}

const card = 'rounded-2xl border border-slate-200 bg-white'

/** Transactions while it loads: summary tiles, plan credits, filters and the list */
export function TransactionsSkeleton() {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <span className="sr-only">Loading your transactions</span>
      <div className="flex items-center justify-between">
        <Bone className="h-8 w-44" />
        <Bone className="h-11 w-11 rounded-xl sm:w-48" />
      </div>
      <div className="-mx-4 mt-5 flex gap-3 overflow-hidden px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`${card} w-60 shrink-0 space-y-3 p-5 sm:w-auto`}>
            <Bone className="h-3.5 w-24" />
            <Bone className="h-7 w-32" />
            <Bone className="h-3 w-28" />
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Bone className="h-12 w-full rounded-xl" />
          <div className="mt-4 flex gap-2">
            {[0, 1, 2].map((i) => (
              <Bone key={i} className="h-10 w-24 rounded-full" />
            ))}
          </div>
          <Bone className="mt-6 mb-3 h-4 w-28" />
          <div className={`${card} divide-y divide-slate-100`}>
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="flex items-center gap-4 px-4 py-4 sm:px-5">
                <div className="min-w-0 flex-1 space-y-2">
                  <Bone className="h-4 w-2/5" />
                  <Bone className="h-3.5 w-3/5" />
                </div>
                <Bone className="h-4 w-20" />
              </div>
            ))}
          </div>
        </div>
        <div className={`${card} h-fit space-y-5 p-5`}>
          <Bone className="h-5 w-32" />
          {[0, 1].map((i) => (
            <div key={i} className="space-y-2">
              <Bone className="h-4 w-3/4" />
              <Bone className="h-2 w-full rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
