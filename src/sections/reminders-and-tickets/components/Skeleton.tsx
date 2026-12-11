import type { ReactNode } from 'react'

/** One grey placeholder block that pulses while data loads */
export function Bone({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-slate-200 motion-reduce:animate-none ${className}`} aria-hidden />
}

const card = 'rounded-2xl border border-slate-200 bg-white'

function Loading({ label, width = 'max-w-6xl', children }: { label: string; width?: string; children: ReactNode }) {
  return (
    <div role="status" aria-live="polite" className={`mx-auto ${width} px-4 py-6 sm:px-5 lg:px-6 lg:py-8`}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  )
}

/** Rows of title, detail and an action on the right */
function ListBones({ rows, icon = false }: { rows: number; icon?: boolean }) {
  return (
    <div className={`${card} divide-y divide-slate-100`}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-4 px-5 py-4 sm:px-6">
          {icon && <Bone className="h-10 w-10 shrink-0 rounded-xl" />}
          <div className="min-w-0 flex-1 space-y-2">
            <Bone className="h-4 w-2/5" />
            <Bone className="h-3.5 w-3/5" />
          </div>
          <Bone className="h-4 w-16" />
        </div>
      ))}
    </div>
  )
}

/** My vehicle while it loads: the green hero (kept green so the page doesn't flash) and the Alerts list */
export function MyVehicleSkeleton() {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-6xl pb-6 sm:px-5 sm:pt-6 lg:px-6 lg:pt-8">
      <span className="sr-only">Loading your vehicle</span>
      <div className="bg-gradient-to-b from-emerald-800 to-emerald-600 px-4 pt-5 pb-4 sm:rounded-3xl sm:px-6">
        <div className="h-6 w-28 animate-pulse rounded-md bg-white/20 motion-reduce:animate-none" />
        <div className="mx-auto mt-5 h-5 w-56 animate-pulse rounded-md bg-white/20 motion-reduce:animate-none" />
        <div className="mx-auto mt-4 h-16 w-64 animate-pulse rounded-xl bg-white/30 motion-reduce:animate-none" />
        <div className="mt-6 grid grid-cols-4 gap-2 lg:flex lg:gap-10 lg:px-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2 lg:w-28">
              <div className="h-16 w-16 animate-pulse rounded-full bg-white/25 motion-reduce:animate-none" />
              <div className="h-3.5 w-14 animate-pulse rounded-md bg-white/20 motion-reduce:animate-none" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 px-4 sm:px-0">
        <Bone className="mb-4 h-7 w-28" />
        <ListBones rows={4} />
      </div>
    </div>
  )
}

/** Reminders while they load: one card per document */
export function RemindersSkeleton() {
  return (
    <Loading label="Loading reminders" width="max-w-3xl">
      <Bone className="h-8 w-40" />
      <Bone className="mt-2 h-4 w-60" />
      <div className="mt-6 space-y-4">
        {[0, 1].map((i) => (
          <div key={i} className={`${card} p-5`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <Bone className="h-5 w-40" />
                <Bone className="h-4 w-56" />
              </div>
              <Bone className="h-7 w-12 rounded-full" />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Bone className="h-12 rounded-xl" />
              <Bone className="h-12 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </Loading>
  )
}

/** My tickets while they load: search and filters, category chips, then the table (cards on phones) */
export function TicketsSkeleton() {
  return (
    <Loading label="Loading tickets">
      <Bone className="h-8 w-40" />
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Bone className="h-12 flex-1 rounded-xl" />
        <div className="flex gap-3">
          <Bone className="h-12 flex-1 rounded-xl sm:w-44" />
          <Bone className="h-12 flex-1 rounded-xl sm:w-44" />
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {['w-16', 'w-24', 'w-28', 'w-20'].map((w) => (
          <Bone key={w} className={`h-10 ${w} rounded-full`} />
        ))}
      </div>
      <div className="mt-5">
        <ListBones rows={6} />
      </div>
    </Loading>
  )
}

/** Notifications while they load: filters, grouped list and the alerts card */
export function NotificationsSkeleton() {
  return (
    <Loading label="Loading notifications">
      <Bone className="h-8 w-48" />
      <Bone className="mt-2 h-4 w-24" />
      <div className="mt-5 flex gap-2">
        {['w-16', 'w-24'].map((w, i) => (
          <Bone key={i} className={`h-10 ${w} shrink-0 rounded-full`} />
        ))}
      </div>
      <div className="mt-5 grid gap-6 lg:grid-cols-3 lg:items-start">
        <div className="space-y-6 lg:col-span-2">
          <div>
            <Bone className="mb-2 h-3.5 w-16" />
            <ListBones rows={2} icon />
          </div>
          <div>
            <Bone className="mb-2 h-3.5 w-20" />
            <ListBones rows={3} icon />
          </div>
        </div>
        <div className={`${card} space-y-3 p-5 lg:mt-6`}>
          <Bone className="h-10 w-10 rounded-xl" />
          <Bone className="h-5 w-48" />
          <Bone className="h-4 w-full" />
          <Bone className="h-11 w-full rounded-xl" />
        </div>
      </div>
    </Loading>
  )
}
