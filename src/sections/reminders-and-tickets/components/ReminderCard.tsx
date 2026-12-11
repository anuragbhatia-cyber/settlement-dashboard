import { AlertTriangle, BellOff, BellRing, ChevronDown, Leaf, ShieldCheck } from 'lucide-react'
import type { Reminder, ReminderChannel } from '@/../product/sections/reminders-and-tickets/types'
import { daysBetween, formatDate } from './format'

interface ReminderCardProps {
  reminder: Reminder
  today: string
  onToggle?: (enabled: boolean) => void
  onChangeChannels?: (channels: ReminderChannel[]) => void
  onChangeTiming?: (activeDays: number[]) => void
}

const selectClass =
  'h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white pr-10 pl-4 text-sm font-medium text-slate-800 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'

// Send-by choices; at least one channel stays on while the reminder is on
const channelChoices: Array<{ value: string; label: string; channels: ReminderChannel[] }> = [
  { value: 'both', label: 'SMS and WhatsApp', channels: ['sms', 'whatsapp'] },
  { value: 'whatsapp', label: 'WhatsApp only', channels: ['whatsapp'] },
  { value: 'sms', label: 'SMS only', channels: ['sms'] },
]

// When-to-remind choices, as days before expiry
const timingChoices: Array<{ value: string; label: string; days: number[] }> = [
  { value: '30-7-1', label: '30, 7 and 1 days before', days: [30, 7, 1] },
  { value: '7-1', label: '7 and 1 days before', days: [7, 1] },
  { value: '1', label: '1 day before', days: [1] },
]

export function ReminderCard({ reminder, today, onToggle, onChangeChannels, onChangeTiming }: ReminderCardProps) {
  const days = daysBetween(today, reminder.expiry)
  const tone = days < 0 ? 'expired' : days <= 30 ? 'soon' : 'ok'
  const Icon = reminder.kind === 'pucc' ? Leaf : ShieldCheck
  const activeDays = reminder.activeDays ?? reminder.schedule.map((s) => s.daysBefore)
  const timingValue = [...activeDays].sort((a, b) => b - a).join('-')
  const timingLabel = timingChoices.find((c) => c.value === timingValue)?.label ?? 'Before expiry'
  const nextStep = reminder.schedule.find(
    (s) => activeDays.includes(s.daysBefore) && !s.sent && daysBetween(today, s.date) >= 0,
  )

  const channelValue =
    reminder.channels.includes('sms') && reminder.channels.includes('whatsapp')
      ? 'both'
      : reminder.channels.includes('sms')
        ? 'sms'
        : 'whatsapp'

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {/* Expiry */}
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
            tone === 'expired'
              ? 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300'
              : tone === 'soon'
                ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300'
                : 'bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300'
          }`}
        >
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{reminder.documentName}</h2>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                reminder.enabled
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
                  : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              {reminder.enabled ? <BellRing className="h-3 w-3" /> : <BellOff className="h-3 w-3" />}
              {reminder.enabled ? 'Reminder on' : 'Reminder off'}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {days < 0 ? 'Expired on' : 'Valid up to'}{' '}
            <span className="font-medium text-slate-800 dark:text-slate-200">{formatDate(reminder.expiry)}</span>
          </p>
        </div>
        <div className="text-right">
          <p
            className={`text-2xl leading-none font-semibold tabular-nums ${
              tone === 'expired'
                ? 'text-red-700 dark:text-red-400'
                : tone === 'soon'
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-slate-900 dark:text-white'
            }`}
          >
            {Math.abs(days)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {days < 0 ? 'days ago' : days === 1 ? 'day left' : 'days left'}
          </p>
        </div>
      </div>

      {tone !== 'ok' && (
        <p
          className={`mx-5 mb-5 flex items-center gap-2 rounded-lg px-3 py-2 text-sm sm:mx-6 ${
            tone === 'expired'
              ? 'bg-red-50 text-red-800 dark:bg-red-500/10 dark:text-red-300'
              : 'bg-amber-50 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200'
          }`}
        >
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {tone === 'expired'
            ? `Your ${reminder.documentName.toLowerCase()} has expired. Renew it to avoid a fine.`
            : `Renew before ${formatDate(reminder.expiry, false)} to avoid a fine.`}
        </p>
      )}

      {/* Controls */}
      <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:px-6 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">Remind me</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {reminder.enabled ? `${timingLabel} expiry` : "You won't be reminded before this expires."}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={reminder.enabled}
            aria-label={`Reminders for ${reminder.documentName}`}
            onClick={() => onToggle?.(!reminder.enabled)}
            className="flex h-11 w-14 shrink-0 items-center justify-center"
          >
            <span
              className={`relative h-7 w-12 rounded-full transition-colors ${
                reminder.enabled ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                  reminder.enabled ? 'translate-x-5' : ''
                }`}
              />
            </span>
          </button>
        </div>

        {reminder.enabled && (
          <>
            <label className="mt-4 flex items-center gap-3">
              <span className="w-14 shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">Send by</span>
              <span className="relative flex-1 sm:max-w-60">
                <select
                  value={channelValue}
                  onChange={(e) => onChangeChannels?.(channelChoices.find((c) => c.value === e.target.value)!.channels)}
                  className={selectClass}
                >
                  {channelChoices.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </span>
            </label>

            {/* When to remind */}
            <label className="mt-3 flex items-center gap-3">
              <span className="w-14 shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">When</span>
              <span className="relative flex-1 sm:max-w-60">
                <select
                  value={timingValue}
                  onChange={(e) => onChangeTiming?.(timingChoices.find((c) => c.value === e.target.value)!.days)}
                  className={selectClass}
                >
                  {timingChoices.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </span>
            </label>
            {nextStep && (
              <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                Next reminder{' '}
                <span className="font-medium text-violet-700 dark:text-violet-300">
                  {formatDate(nextStep.date, false)}
                </span>
              </p>
            )}
          </>
        )}
      </div>
    </article>
  )
}
