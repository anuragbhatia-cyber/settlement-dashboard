/** One grey placeholder block that pulses while data loads */
export function Bone({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-slate-200 motion-reduce:animate-none ${className}`} aria-hidden />
}

/** Challans while they load: title and Refresh, status menu, type chips and challan cards */
export function ChallansSkeleton() {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <span className="sr-only">Loading challans</span>
      <div className="flex items-center justify-between gap-4">
        <Bone className="h-8 w-36" />
        <Bone className="h-11 w-28 rounded-xl" />
      </div>
      <Bone className="mt-2 h-4 w-64" />

      <div className="mt-6 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start lg:gap-8">
        {/* Status tabs: a pill row on phones, a side menu on desktop */}
        <div className="grid grid-cols-3 gap-1 rounded-full border border-slate-200 bg-white p-1 lg:flex lg:flex-col lg:rounded-2xl lg:p-2">
          {[0, 1, 2].map((i) => (
            <Bone key={i} className="h-10 rounded-full lg:h-11 lg:rounded-lg" />
          ))}
        </div>

        <div className="mt-6 min-w-0 lg:mt-0">
          <div className="mb-4 flex gap-2">
            <Bone className="h-10 w-16 rounded-full" />
            <Bone className="h-10 w-36 rounded-full" />
            <Bone className="h-10 w-36 rounded-full" />
          </div>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <li key={i} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start justify-between">
                  <Bone className="h-4 w-48" />
                  <Bone className="h-6 w-6 rounded-md" />
                </div>
                <Bone className="h-7 w-24" />
                <Bone className="h-4 w-3/4" />
                <Bone className="h-4 w-5/6" />
                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <Bone className="h-6 w-32 rounded-full" />
                  <Bone className="h-4 w-16" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
