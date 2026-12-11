/** One grey placeholder block that pulses while data loads */
export function Bone({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-slate-200 motion-reduce:animate-none ${className}`} aria-hidden />
}

const card = 'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6'

/** Legal & RTO help while it loads: title, tabs, the case-type grid and the How it works card */
export function LegalAndRtoHelpSkeleton() {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <span className="sr-only">Loading legal and RTO help</span>
      <Bone className="h-8 w-56" />
      <Bone className="mt-2 h-4 w-60" />

      <div className="mt-6 flex gap-2">
        <Bone className="h-11 w-36 rounded-full" />
        <Bone className="h-11 w-44 rounded-full" />
      </div>

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-3">
        <div className={`${card} lg:col-span-2`}>
          <Bone className="h-6 w-48" />
          <Bone className="mt-2 h-4 w-64" />
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                <Bone className="h-9 w-9 shrink-0 rounded-lg" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Bone className="h-4 w-3/4" />
                  <Bone className="hidden h-3 w-full sm:block" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={card}>
          <div className="flex items-start gap-3">
            <Bone className="h-10 w-10 shrink-0 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Bone className="h-5 w-32" />
              <Bone className="h-4 w-full" />
            </div>
          </div>
          <div className="mt-5 space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex gap-3">
                <Bone className="h-6 w-6 shrink-0 rounded-full" />
                <Bone className="h-4 flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
