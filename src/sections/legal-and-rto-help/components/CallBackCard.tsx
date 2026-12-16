import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import type {
  CallBackRequest,
  CaseType,
  CaseTypeId,
  IncidentState,
  Ticket,
} from '@/../product/sections/legal-and-rto-help/types'
import { caseTypeIcons, caseTypeTones } from './caseTypeIcons'
import { CallBackFormSheet } from './CallBackFormSheet'
import { RequestConfirmation } from './RequestConfirmation'

interface CallBackCardProps {
  caseTypes: CaseType[]
  incidentStates: IncidentState[]
  authorities: string[]
  registrationNo: string
  confirmation?: Ticket | null
  onRequestCallBack?: (request: CallBackRequest) => void
  onViewTickets?: () => void
  onDismissConfirmation?: () => void
}

export function CallBackCard({
  caseTypes,
  incidentStates,
  authorities,
  registrationNo,
  confirmation,
  onRequestCallBack,
  onViewTickets,
  onDismissConfirmation,
}: CallBackCardProps) {
  const [selected, setSelected] = useState<CaseTypeId>()
  const [formOpen, setFormOpen] = useState(false)

  return (
    <section
      aria-label="Request a call back"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      {confirmation ? (
        <RequestConfirmation
          ticket={confirmation}
          title="Call-back requested"
          nextStep="A lawyer will call you"
          onViewTickets={onViewTickets}
          onDismiss={() => {
            setSelected(undefined)
            onDismissConfirmation?.()
          }}
        />
      ) : (
        <>
          <fieldset>
            <legend className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">What happened?</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {caseTypes.map((ct) => {
                const Icon = caseTypeIcons[ct.id]
                const isOn = selected === ct.id
                return (
                  <div key={ct.id} className="@container min-w-0">
                    <button
                      type="button"
                      aria-pressed={isOn}
                      onClick={() => setSelected(ct.id)}
                      className={`relative flex h-full min-h-11 w-full flex-col items-start gap-2 rounded-xl border p-3 text-left transition @[15rem]:flex-row @[15rem]:items-center @[15rem]:gap-3 @[15rem]:pr-10 ${
                        isOn
                          ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600 dark:border-emerald-500 dark:bg-emerald-500/10 dark:ring-emerald-500'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-slate-600 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${caseTypeTones[ct.id]}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm leading-snug font-semibold text-slate-900 dark:text-white">
                          {ct.label}
                        </span>
                        <span className="mt-0.5 hidden text-xs leading-snug text-slate-500 sm:block dark:text-slate-400">
                          {ct.description}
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

          {/* Continue appears once a case type is picked; it opens the incident form */}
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

      {formOpen && selected && (
        <CallBackFormSheet
          caseTypes={caseTypes}
          incidentStates={incidentStates}
          authorities={authorities}
          caseTypeId={selected}
          registrationNo={registrationNo}
          onCancel={() => setFormOpen(false)}
          onSubmit={(request) => {
            setFormOpen(false)
            onRequestCallBack?.(request)
          }}
        />
      )}
    </section>
  )
}
