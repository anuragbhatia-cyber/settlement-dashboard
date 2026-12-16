import { useState } from 'react'
import { ArrowRight, Check, Phone } from 'lucide-react'
import type {
  IncidentState,
  RtoGuidanceRequest,
  RtoService,
  Ticket,
} from '@/../product/sections/legal-and-rto-help/types'
import { RequestConfirmation } from './RequestConfirmation'
import { RtoFormSheet } from './RtoFormSheet'
import { rtoServiceIcon, rtoServiceTone } from './rtoServiceIcons'

interface RtoTabProps {
  rtoServices: RtoService[]
  states: IncidentState[]
  registrationNo: string
  confirmation?: Ticket | null
  onRequestRtoGuidance?: (request: RtoGuidanceRequest) => void
  onViewTickets?: () => void
  onDismissConfirmation?: () => void
}

const cardClass =
  'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900'

const howItWorks = [
  'Pick the service and tell us a few details',
  'A LOTS247 expert calls you within one working day',
  'They guide you step by step until it is done',
]

export function RtoTab({
  rtoServices,
  states,
  registrationNo,
  confirmation,
  onRequestRtoGuidance,
  onViewTickets,
  onDismissConfirmation,
}: RtoTabProps) {
  const [selected, setSelected] = useState<string>()
  const [formOpen, setFormOpen] = useState(false)

  return (
    <div className="grid items-start gap-5 lg:grid-cols-3">
      <section aria-label="Request RTO help" className={`${cardClass} lg:col-span-2`}>
        {confirmation ? (
          <RequestConfirmation
            ticket={confirmation}
            title="RTO help requested"
            nextStep="An expert will call you"
            onViewTickets={onViewTickets}
            onDismiss={() => {
              setSelected(undefined)
              onDismissConfirmation?.()
            }}
          />
        ) : (
          <>
            <fieldset>
              <legend className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">What do you need?</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {rtoServices.map((s) => {
                  const Icon = rtoServiceIcon(s.id)
                  const isOn = selected === s.id
                  return (
                    <div key={s.id} className="@container min-w-0">
                      <button
                        type="button"
                        aria-pressed={isOn}
                        onClick={() => setSelected(s.id)}
                        className={`relative flex h-full min-h-11 w-full flex-col items-start gap-2 rounded-xl border p-3 text-left transition @[15rem]:flex-row @[15rem]:items-center @[15rem]:gap-3 @[15rem]:pr-10 ${
                          isOn
                            ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600 dark:border-emerald-500 dark:bg-emerald-500/10 dark:ring-emerald-500'
                            : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-slate-600 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${rtoServiceTone(s.id)}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm leading-snug font-semibold text-slate-900 dark:text-white">
                            {s.name}
                          </span>
                          <span className="mt-0.5 hidden text-xs leading-snug text-slate-500 sm:block dark:text-slate-400">
                            {s.description}
                          </span>
                        </span>
                        {/* Always shown so the text never shifts: empty ring until picked, then a green tick; top-right on narrow cards, where the icon sits above the label */}
                        <span
                          aria-hidden
                          className={`absolute top-3 right-3 flex h-5 w-5 items-center justify-center @[15rem]:top-1/2 @[15rem]:-translate-y-1/2 rounded-full border-2 ${
                            isOn ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-300 bg-white'
                          }`}
                        >
                          {isOn && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                      </button>
                    </div>
                  )
                })}
              </div>
            </fieldset>

            {/* Continue appears once a service is picked; it opens the request form */}
            {selected && (
              <div className="sticky bottom-24 mt-5 md:static">
                <button
                  type="button"
                  onClick={() => setFormOpen(true)}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-8 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-emerald-800 md:w-auto md:shadow-none"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <aside aria-labelledby="rto-how-heading" className={cardClass}>
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
            <Phone className="h-5 w-5" />
          </span>
          <div>
            <h2 id="rto-how-heading" className="text-lg font-semibold text-slate-900 dark:text-white">
              How it works
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Guidance by phone. No documents to upload.
            </p>
          </div>
        </div>
        <ol className="mt-5 space-y-4">
          {howItWorks.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </aside>

      {formOpen && selected && (
        <RtoFormSheet
          rtoServices={rtoServices}
          states={states}
          rtoServiceId={selected}
          registrationNo={registrationNo}
          onCancel={() => setFormOpen(false)}
          onSubmit={(request) => {
            setFormOpen(false)
            onRequestRtoGuidance?.(request)
          }}
        />
      )}
    </div>
  )
}
