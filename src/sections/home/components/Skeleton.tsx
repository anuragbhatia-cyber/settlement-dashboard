import type { ReactNode } from 'react'

/** One grey placeholder block that pulses while data loads */
export function Bone({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-slate-200 motion-reduce:animate-none ${className}`} aria-hidden />
}

const card = 'rounded-2xl border border-slate-200 bg-white'

function Loading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  )
}

/** Home while it loads: quick actions, emergency card, attention rows and benefits beside the cover card */
export function HomeSkeleton() {
  return (
    <Loading label="Loading your dashboard">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-2">
          <div>
            <Bone className="mb-4 h-7 w-44" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`${card} flex items-center gap-3 p-3`}>
                  <Bone className="h-14 w-14 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <Bone className="h-4 w-full" />
                    <Bone className="h-4 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Bone className="h-36 rounded-2xl sm:h-40" />

          <div>
            <div className="mb-3 flex items-center justify-between">
              <Bone className="h-7 w-56" />
              <Bone className="h-5 w-16" />
            </div>
            <div className={`${card} divide-y divide-slate-100`}>
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                  <div className="min-w-0 flex-1 space-y-2">
                    <Bone className="h-4 w-3/5" />
                    <Bone className="h-3.5 w-4/5" />
                  </div>
                  <Bone className="hidden h-4 w-24 sm:block" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <Bone className="mb-4 h-7 w-40" />
            <div className="grid grid-cols-2 gap-3">
              {[0, 1].map((i) => (
                <div key={i} className={`${card} space-y-3 p-4`}>
                  <Bone className="h-4 w-3/4" />
                  <Bone className="h-8 w-1/3" />
                  <Bone className="h-1.5 w-full rounded-full" />
                  <Bone className="h-3.5 w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cover card: first on phones, right column on desktop */}
        <div className={`${card} order-first overflow-hidden lg:order-none`}>
          <Bone className="h-20 rounded-none" />
          <div className="flex items-center gap-3 px-4 py-3 sm:px-5 lg:flex-col lg:items-start lg:gap-2">
            <Bone className="h-8 w-36" />
            <Bone className="h-4 w-32" />
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-slate-100 p-4 sm:px-5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="space-y-1.5">
                <Bone className="h-3 w-16" />
                <Bone className="h-4 w-24" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-slate-100 p-3 sm:px-5 lg:grid-cols-1">
            <Bone className="h-11 rounded-xl" />
            <Bone className="h-11 rounded-xl" />
          </div>
        </div>
      </div>
    </Loading>
  )
}
