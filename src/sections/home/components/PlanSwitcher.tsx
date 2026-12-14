import { useEffect } from 'react'
import { Check, X } from 'lucide-react'
import type { Subscription } from '@/../product/sections/home/types'
import { plateText } from './format'

interface PlanSwitcherProps {
  subscriptions: Subscription[]
  activeId: string
  onSelect: (subscriptionId: string) => void
  onClose: () => void
}

/** Lists the user's plans; a bottom sheet on phones and a dialog from md up */
export function PlanSwitcher({ subscriptions, activeId, onSelect, onClose }: PlanSwitcherProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-4">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-slate-950/40" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="plan-switcher-heading"
        className="relative w-full rounded-t-3xl bg-white pb-[max(1.25rem,env(safe-area-inset-bottom))] md:max-w-md md:rounded-3xl md:pb-5"
      >
        <span className="mx-auto mt-2.5 block h-1 w-10 rounded-full bg-slate-200 md:hidden" aria-hidden />
        <div className="flex items-center justify-between px-5 pt-3 pb-2 md:pt-5">
          <h2 id="plan-switcher-heading" className="text-lg font-semibold text-slate-900">
            Switch plan
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <ul className="space-y-2 px-5">
          {subscriptions.map((s) => {
            const on = s.id === activeId
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onSelect(s.id)}
                  aria-current={on ? 'true' : undefined}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${
                    on
                      ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-base font-semibold text-slate-900">{s.plan.name}</span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          s.policy.status === 'active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {s.policy.status === 'active' ? 'Active' : 'Expired'}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-sm text-slate-500">
                      {s.vehicle ? (
                        <>
                          <span className="font-['Roboto_Condensed'] font-bold tracking-wide text-slate-800">
                            {plateText(s.vehicle.registrationNo)}
                          </span>{' '}
                          · {s.vehicle.makeModel}
                        </>
                      ) : (
                        'Vehicle not added yet'
                      )}
                    </span>
                  </span>
                  {on && (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
