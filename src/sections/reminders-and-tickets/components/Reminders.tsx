import { Info } from 'lucide-react'
import type { RemindersProps } from '@/../product/sections/reminders-and-tickets/types'
import { ReminderCard } from './ReminderCard'
import { daysBetween, todayIso } from './format'
import { RemindersSkeleton } from './Skeleton'

// Typography: Poppins (heading and body) is applied by the app shell.

function RemindersContent({ vehicle, reminders, today = todayIso(), onToggleReminder, onChangeChannels, onChangeTiming }: RemindersProps) {
  // Soonest expiry first
  const sorted = [...reminders].sort((a, b) => daysBetween(today, a.expiry) - daysBetween(today, b.expiry))

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">Reminders</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          For <span className="font-medium text-slate-700 tabular-nums dark:text-slate-200">{vehicle.registrationNo}</span> ·{' '}
          {vehicle.makeModel}
        </p>
      </header>

      <div className="mt-6 space-y-4">
        {sorted.map((r) => (
          <ReminderCard
            key={r.id}
            reminder={r}
            today={today}
            onToggle={(enabled) => onToggleReminder?.(r.id, enabled)}
            onChangeChannels={(channels) => onChangeChannels?.(r.id, channels)}
            onChangeTiming={(days) => onChangeTiming?.(r.id, days)}
          />
        ))}
      </div>

      <p className="mt-6 flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Expiry dates come from your vehicle&apos;s RC record. If you renew early, the new date shows here once it is updated.
      </p>
    </div>
  )
}

/** Shows a skeleton of this screen while its data loads */
export function Reminders(props: RemindersProps) {
  return props.isLoading ? <RemindersSkeleton /> : <RemindersContent {...props} />
}
