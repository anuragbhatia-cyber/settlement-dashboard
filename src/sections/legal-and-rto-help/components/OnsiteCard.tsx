import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { MapPin, PhoneCall, UserRound } from 'lucide-react'
import type {
  CaseType,
  CaseTypeId,
  EntitlementUsage,
  OnsiteRequest,
  Ticket,
} from '@/../product/sections/legal-and-rto-help/types'
import { RequestConfirmation } from './RequestConfirmation'

interface OnsiteCardProps {
  usage: EntitlementUsage
  caseTypes: CaseType[]
  mobile: string
  assistNumber: string
  confirmation?: Ticket | null
  onRequestOnsite?: (request: OnsiteRequest) => void
  onCallNow?: () => void
  onViewTickets?: () => void
  onDismissConfirmation?: () => void
}

type Errors = Partial<Record<'caseType' | 'location' | 'contact', string>>

export function OnsiteCard({
  usage,
  caseTypes,
  mobile,
  assistNumber,
  confirmation,
  onRequestOnsite,
  onCallNow,
  onViewTickets,
  onDismissConfirmation,
}: OnsiteCardProps) {
  const [open, setOpen] = useState(false)
  const [caseType, setCaseType] = useState<CaseTypeId | ''>('')
  const [location, setLocation] = useState('')
  const [contact, setContact] = useState(mobile.replace(/\D/g, ''))
  const [errors, setErrors] = useState<Errors>({})

  const left = Math.max(usage.limit - usage.used, 0)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (!caseType) next.caseType = 'Choose a case type.'
    if (location.trim().length < 5) next.location = 'Enter where the lawyer should come.'
    if (!/^\d{10}$/.test(contact)) next.contact = 'Enter a 10-digit mobile number.'
    setErrors(next)
    if (Object.keys(next).length || !caseType) return
    onRequestOnsite?.({ caseTypeId: caseType, location: location.trim(), contactNumber: contact })
    setOpen(false)
  }

  return (
    <section
      aria-labelledby="onsite-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      {confirmation ? (
        <RequestConfirmation
          ticket={confirmation}
          title="On-site lawyer on the way"
          nextStep="A lawyer will call to confirm and reach you"
          onViewTickets={onViewTickets}
          onDismiss={onDismissConfirmation}
          dismissLabel="Done"
        />
      ) : (
        <>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
              <UserRound className="h-5 w-5" />
            </span>
            <div>
              <h2 id="onsite-heading" className="text-lg font-semibold text-slate-900 dark:text-white">
                On-site lawyer
              </h2>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">A lawyer comes to where you are.</p>
            </div>
          </div>

          <div className="mt-5">
            <p className="flex items-baseline gap-1.5">
              <span className="text-3xl font-semibold text-slate-900 tabular-nums dark:text-white">{left}</span>
              <span className="text-sm text-slate-500 dark:text-slate-400">of {usage.limit} visits left this policy year</span>
            </p>
            <div className="mt-2.5 flex gap-1.5" aria-hidden>
              {Array.from({ length: usage.limit }, (_, i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full ${i < left ? 'bg-teal-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                />
              ))}
            </div>
          </div>

          {left === 0 ? (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
              <p className="text-sm font-semibold text-amber-900 dark:text-amber-200">No on-site visits left</p>
              <p className="mt-1 text-sm text-amber-800 dark:text-amber-300/90">
                You&apos;ve used both visits this year. Our lawyers can still help you on the phone, any time.
              </p>
              <a
                href={`tel:${assistNumber.replace(/[^\d+]/g, '')}`}
                onClick={onCallNow}
                className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                <PhoneCall className="h-4 w-4" />
                Call {assistNumber}
              </a>
            </div>
          ) : !open ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <MapPin className="h-4 w-4" />
              Request an on-site lawyer
            </button>
          ) : (
            <form onSubmit={submit} noValidate className="mt-5 space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
              <Field id="onsite-case" label="Case type" error={errors.caseType}>
                <select
                  id="onsite-case"
                  value={caseType}
                  onChange={(e) => setCaseType(e.target.value as CaseTypeId)}
                  aria-invalid={!!errors.caseType}
                  className={inputClass}
                >
                  <option value="" disabled>
                    Choose what happened
                  </option>
                  {caseTypes.map((ct) => (
                    <option key={ct.id} value={ct.id}>
                      {ct.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="onsite-location" label="Where should the lawyer come?" error={errors.location}>
                <textarea
                  id="onsite-location"
                  rows={2}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Landmark, area and city, e.g. Lajpat Nagar police station, New Delhi"
                  aria-invalid={!!errors.location}
                  className={`${inputClass} h-auto py-2.5`}
                />
              </Field>
              <Field id="onsite-contact" label="Contact number" error={errors.contact}>
                <input
                  id="onsite-contact"
                  inputMode="numeric"
                  maxLength={10}
                  value={contact}
                  onChange={(e) => setContact(e.target.value.replace(/\D/g, ''))}
                  aria-invalid={!!errors.contact}
                  className={`${inputClass} tabular-nums`}
                />
              </Field>
              <p className="text-xs text-slate-500 dark:text-slate-400">This uses 1 of your {left} remaining visits.</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="h-11 flex-1 rounded-xl text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 flex-[2] rounded-xl bg-emerald-700 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  Send a lawyer
                </button>
              </div>
            </form>
          )}
        </>
      )}
    </section>
  )
}

const inputClass =
  'block h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none aria-[invalid=true]:border-red-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500'

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
