import { useState } from 'react'
import { FileText, Phone, Scale } from 'lucide-react'
import type { LegalAndRtoHelpProps } from '@/../product/sections/legal-and-rto-help/types'
import { CallBackCard } from './CallBackCard'
import { RtoTab } from './RtoTab'
import { LegalAndRtoHelpSkeleton } from './Skeleton'

// Typography: Poppins (heading and body) is applied by the app shell.

type Tab = 'legal' | 'rto'

const legalSteps = [
  'Tell us what happened and where',
  'A lawyer for that kind of case calls you back',
  'They guide you step by step until it is sorted',
]

/** Legal tab side card: the call-back process in three steps, matching the RTO tab's card */
function LegalHowItWorks() {
  return (
    <aside
      aria-labelledby="legal-how-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <Phone className="h-5 w-5" />
        </span>
        <div>
          <h2 id="legal-how-heading" className="text-lg font-semibold text-slate-900">
            How it works
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">Legal help on the phone. No documents to upload.</p>
        </div>
      </div>
      <ol className="mt-5 space-y-4">
        {legalSteps.map((step, i) => (
          <li key={step} className="flex gap-3 text-sm text-slate-700">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
              {i + 1}
            </span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
    </aside>
  )
}

function LegalAndRtoHelpContent({
  plan,
  user,
  vehicle,
  onsiteUsage,
  caseTypes,
  incidentStates,
  authorities,
  rtoServices,
  initialTab,
  confirmation,
  onRequestCallBack,
  onRequestRtoGuidance,
  onViewTickets,
  onDismissConfirmation,
}: LegalAndRtoHelpProps) {
  const hasLegal = plan.includedBuckets.includes('A')
  const hasRto = plan.includedBuckets.includes('C')
  const onsiteLimit = onsiteUsage.limit || plan.onsiteLimit
  const onsiteLeft = Math.max(onsiteLimit - onsiteUsage.used, 0)
  const [tab, setTab] = useState<Tab>(
    initialTab === 'rto' && hasRto ? 'rto' : hasLegal ? 'legal' : 'rto',
  )

  // Each confirmation shows in the card that raised it
  const callBackConfirmation = confirmation?.type === 'callBack' ? confirmation : null
  const rtoConfirmation = confirmation?.type === 'rtoGuidance' ? confirmation : null

  const tabs: Array<{ id: Tab; label: string; icon: typeof Scale; show: boolean }> = [
    { id: 'legal', label: 'Legal help', icon: Scale, show: hasLegal },
    { id: 'rto', label: 'RTO and documents', icon: FileText, show: hasRto },
  ]
  const visibleTabs = tabs.filter((t) => t.show)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {hasLegal && hasRto ? 'Legal & RTO help' : hasLegal ? 'Legal help' : 'RTO help'}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            For <span className="font-medium text-slate-700 tabular-nums dark:text-slate-200">{vehicle.registrationNo}</span>{' '}
            · {vehicle.makeModel}
          </p>
        </div>
        {/* On-site visits left this policy year, styled like the benefit card on Home */}
        {hasLegal && (
          <div className="flex w-full flex-col rounded-xl border border-slate-200 bg-white p-4 sm:w-72 dark:border-slate-800 dark:bg-slate-900">
            <span className="flex items-start gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              <Scale className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
              On-site lawyer visits
            </span>
            <span className="mt-3 flex items-baseline gap-1.5">
              <span className="text-3xl font-semibold text-slate-900 tabular-nums dark:text-white">{onsiteLeft}</span>
              <span className="text-sm text-slate-500 dark:text-slate-400">of {onsiteLimit} left</span>
            </span>
            <span className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" aria-hidden>
              <span
                className="block h-full rounded-full bg-teal-500"
                style={{ width: `${onsiteLimit ? Math.round((onsiteLeft / onsiteLimit) * 100) : 0}%` }}
              />
            </span>
            <span className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">Resets with your policy year</span>
          </div>
        )}
      </header>

      {visibleTabs.length > 1 && (
        <div role="tablist" aria-label="Help type" className="mt-6 flex gap-1 border-b border-slate-200 dark:border-slate-800">
          {visibleTabs.map(({ id, label, icon: Icon }) => {
            const isOn = tab === id
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isOn}
                onClick={() => setTab(id)}
                className={`-mb-px flex min-h-11 items-center gap-2 border-b-2 px-4 text-sm font-semibold transition-colors ${
                  isOn
                    ? 'border-emerald-700 text-emerald-800 dark:border-emerald-400 dark:text-emerald-300'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            )
          })}
        </div>
      )}

      <div className="mt-6">
        {tab === 'legal' && hasLegal ? (
          <div className="grid items-start gap-5 lg:grid-cols-3">
            <div className="flex flex-col gap-5 lg:col-span-2">
              <CallBackCard
                caseTypes={caseTypes}
                incidentStates={incidentStates}
                authorities={authorities}
                registrationNo={vehicle.registrationNo}
                mobile={user.mobile}
                confirmation={callBackConfirmation}
                onRequestCallBack={onRequestCallBack}
                onViewTickets={onViewTickets}
                onDismissConfirmation={onDismissConfirmation}
              />
            </div>

            <LegalHowItWorks />
          </div>
        ) : hasRto ? (
          <RtoTab
            rtoServices={rtoServices}
            states={incidentStates}
            registrationNo={vehicle.registrationNo}
            mobile={user.mobile}
            confirmation={rtoConfirmation}
            onRequestRtoGuidance={onRequestRtoGuidance}
            onViewTickets={onViewTickets}
            onDismissConfirmation={onDismissConfirmation}
          />
        ) : null}
      </div>
    </div>
  )
}

/** Shows a skeleton of this screen while its data loads */
export function LegalAndRtoHelp(props: LegalAndRtoHelpProps) {
  return props.isLoading ? <LegalAndRtoHelpSkeleton /> : <LegalAndRtoHelpContent {...props} />
}
