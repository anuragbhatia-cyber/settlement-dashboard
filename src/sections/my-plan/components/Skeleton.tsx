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

/** My plan while it loads: plan hero, service cards and the side column */
export function MyPlanSkeleton() {
  return (
    <Loading label="Loading your plan">
      <Bone className="h-8 w-32" />
      <Bone className="mt-2 h-4 w-72 max-w-full" />
      <Bone className="mt-6 h-56 rounded-2xl" />

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Bone className="h-7 w-44" />
          {[0, 1, 2].map((i) => (
            <div key={i} className={`${card} p-5`}>
              <div className="flex items-center gap-3">
                <Bone className="h-12 w-12 rounded-xl" />
                <Bone className="h-5 w-40" />
              </div>
              <div className="mt-4 space-y-3">
                <Bone className="h-4 w-full" />
                <Bone className="h-4 w-5/6" />
                <Bone className="h-4 w-2/3" />
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-5">
          <Bone className="h-36 rounded-2xl" />
          <div className={`${card} space-y-3 p-5`}>
            <Bone className="h-5 w-36" />
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="flex justify-between gap-4">
                <Bone className="h-4 w-24" />
                <Bone className="h-4 w-28" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Loading>
  )
}

function SectionBones({ rows }: { rows: number }) {
  return (
    <div>
      <Bone className="mb-2 h-3.5 w-24" />
      <div className={`${card} divide-y divide-slate-100`}>
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-3.5 px-4 py-3.5 sm:px-5">
            <Bone className="h-10 w-10 shrink-0 rounded-xl" />
            <div className="flex-1 space-y-1.5">
              <Bone className="h-3 w-20" />
              <Bone className="h-4 w-40" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Profile while it loads: identity card, then vehicles, account and help */
export function ProfileSkeleton() {
  return (
    <Loading label="Loading your profile">
      <div className={`${card} flex items-center gap-4 p-5 sm:p-6`}>
        <Bone className="h-16 w-16 shrink-0 rounded-full" />
        <div className="flex-1 space-y-2">
          <Bone className="h-6 w-40" />
          <Bone className="h-4 w-32" />
          <Bone className="h-5 w-28 rounded-full" />
        </div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-start">
        <SectionBones rows={4} />
        <SectionBones rows={4} />
        <SectionBones rows={2} />
        <SectionBones rows={3} />
      </div>
    </Loading>
  )
}
