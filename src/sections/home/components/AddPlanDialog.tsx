import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, CircleCheck, Plus, SearchX, X } from 'lucide-react'
import { NumberPlate } from './NumberPlate'

const VEHICLE_PATTERN = /^[A-Z]{2}\d{2}[A-Z]{1,3}\d{4}$/

type Step = 'notFound' | 'vehicle' | 'insurer' | 'done'

interface AddPlanDialogProps {
  /** Insurance companies the user picks from */
  insuranceProviders: string[]
  /** Called with the normalised vehicle number and the chosen insurer once both are given */
  onSubmit: (details: { registrationNo: string; insurerName: string }) => void
  onClose: () => void
}

/**
 * Shown when no plan is linked to the user's number: explains why, then asks for the
 * vehicle number and the insurance provider so the plan can be found.
 * A bottom sheet on phones and a dialog from md up.
 */
export function AddPlanDialog({ insuranceProviders, onSubmit, onClose }: AddPlanDialogProps) {
  const [step, setStep] = useState<Step>('notFound')
  const [vehicleInput, setVehicleInput] = useState('')
  const [vehicleError, setVehicleError] = useState<string>()
  const [registrationNo, setRegistrationNo] = useState('')
  const [insurer, setInsurer] = useState<string>()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const submitVehicle = (e: FormEvent) => {
    e.preventDefault()
    const normalised = vehicleInput.replace(/\s/g, '').toUpperCase()
    if (!VEHICLE_PATTERN.test(normalised)) {
      setVehicleError('Enter a vehicle number like DL01AB1234.')
      return
    }
    setVehicleError(undefined)
    setRegistrationNo(normalised)
    setStep('insurer')
  }

  const submitInsurer = (e: FormEvent) => {
    e.preventDefault()
    if (!insurer) return
    onSubmit({ registrationNo, insurerName: insurer })
    setStep('done')
  }

  const titles: Record<Step, string> = {
    notFound: 'We couldn’t find your plan',
    vehicle: 'Add your vehicle number',
    insurer: 'Choose your insurance provider',
    done: 'We’re linking your plan',
  }
  const back = step === 'vehicle' ? 'notFound' : step === 'insurer' ? 'vehicle' : undefined

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-4">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-slate-950/40" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-plan-heading"
        className="relative flex max-h-[90vh] w-full flex-col rounded-t-3xl bg-white pb-[max(1.25rem,env(safe-area-inset-bottom))] md:max-w-md md:rounded-3xl md:pb-5"
      >
        <span className="mx-auto mt-2.5 block h-1 w-10 shrink-0 rounded-full bg-slate-200 md:hidden" aria-hidden />
        <div className="flex shrink-0 items-center gap-1 px-5 pt-3 pb-2 md:pt-5">
          {back && (
            <button
              type="button"
              onClick={() => setStep(back)}
              aria-label="Back"
              className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <h2 id="add-plan-heading" className="min-w-0 flex-1 text-lg font-semibold text-slate-900">
            {titles[step]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress across the two questions */}
        {(step === 'vehicle' || step === 'insurer') && (
          <div className="flex shrink-0 gap-1.5 px-5 pb-3">
            <span className="h-1 flex-1 rounded-full bg-emerald-600" />
            <span className={`h-1 flex-1 rounded-full ${step === 'insurer' ? 'bg-emerald-600' : 'bg-slate-200'}`} />
          </div>
        )}

        {step === 'notFound' && (
          <div className="px-5">
            <div className="flex items-start gap-3 rounded-2xl bg-amber-50 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <SearchX className="h-5 w-5" />
              </span>
              <p className="text-sm text-amber-900">
                No LOTS247 plan is linked to your mobile number yet.
              </p>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Your plan usually comes with your motor insurance policy, but sometimes the insurer has a different
              number on record, or the policy was bought recently and hasn&apos;t reached us yet.
            </p>
            <p className="mt-3 text-sm text-slate-600">
              Tell us your vehicle number and insurance provider, and we&apos;ll find your plan and link it to this
              account.
            </p>
            <button
              type="button"
              onClick={() => setStep('vehicle')}
              className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 text-base font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <Plus className="h-5 w-5" />
              Add my plan
            </button>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 flex h-11 w-full items-center justify-center rounded-xl text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100"
            >
              Not now
            </button>
          </div>
        )}

        {step === 'vehicle' && (
          <form onSubmit={submitVehicle} noValidate className="px-5">
            <p className="text-sm text-slate-600">The vehicle your insurance policy covers.</p>
            <label htmlFor="add-plan-vehicle" className="mt-4 mb-1.5 block text-sm font-medium text-slate-700">
              Vehicle number
            </label>
            <input
              id="add-plan-vehicle"
              autoFocus
              autoCapitalize="characters"
              maxLength={13}
              value={vehicleInput}
              onChange={(e) => setVehicleInput(e.target.value.toUpperCase())}
              placeholder="DL01AB1234"
              aria-invalid={!!vehicleError}
              className="block h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-base tracking-wider text-slate-900 uppercase tabular-nums placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none aria-[invalid=true]:border-red-500"
            />
            {vehicleError ? (
              <p role="alert" className="mt-1.5 text-sm font-medium text-red-600">
                {vehicleError}
              </p>
            ) : (
              <p className="mt-1.5 text-xs text-slate-500">As printed on your number plate or RC</p>
            )}
            <button
              type="submit"
              className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-emerald-700 text-base font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Continue
            </button>
          </form>
        )}

        {step === 'insurer' && (
          <form onSubmit={submitInsurer} className="flex min-h-0 flex-col px-5">
            <p className="shrink-0 text-sm text-slate-600">
              Who insures <span className="font-semibold text-slate-900 tabular-nums">{registrationNo}</span>?
            </p>
            <fieldset className="mt-3 min-h-0 overflow-y-auto">
              <legend className="sr-only">Insurance provider</legend>
              <div className="space-y-2">
                {insuranceProviders.map((name) => (
                  <label
                    key={name}
                    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      insurer === name
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="insurer"
                      value={name}
                      checked={insurer === name}
                      onChange={() => setInsurer(name)}
                      className="h-4 w-4 shrink-0 accent-emerald-700"
                    />
                    {name}
                  </label>
                ))}
              </div>
            </fieldset>
            <button
              type="submit"
              disabled={!insurer}
              className="mt-5 flex h-12 w-full shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-base font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              Find my plan
            </button>
          </form>
        )}

        {step === 'done' && (
          <div className="px-5">
            <div className="flex flex-col items-center rounded-2xl bg-emerald-50 px-4 py-6 text-center">
              <CircleCheck className="h-8 w-8 text-emerald-600" />
              <p className="mt-2 text-sm font-medium text-emerald-900">Details sent to {insurer}</p>
              <div className="mt-4">
                <NumberPlate registrationNo={registrationNo} />
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              We&apos;ll match your vehicle with {insurer}&apos;s records and link your plan. You&apos;ll get an SMS
              once it&apos;s ready.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-emerald-700 text-base font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
