import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { CircleCheck, X } from 'lucide-react'
import { NumberPlate } from './NumberPlate'

const VEHICLE_PATTERN = /^[A-Z]{2}\d{2}[A-Z]{1,3}\d{4}$/

interface AddVehicleDialogProps {
  /** Called with the normalised registration number, e.g. DL01AB1234 */
  onSubmit: (registrationNo: string) => void
  onClose: () => void
}

/** Asks for the vehicle number, then confirms it with the plate; a bottom sheet on phones and a dialog from md up */
export function AddVehicleDialog({ onSubmit, onClose }: AddVehicleDialogProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string>()
  const [added, setAdded] = useState<string>()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const normalised = value.replace(/\s/g, '').toUpperCase()
    if (!VEHICLE_PATTERN.test(normalised)) {
      setError('Enter a vehicle number like DL01AB1234.')
      return
    }
    setError(undefined)
    setAdded(normalised)
    onSubmit(normalised)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-4">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-slate-950/40" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-vehicle-heading"
        className="relative w-full rounded-t-3xl bg-white pb-[max(1.25rem,env(safe-area-inset-bottom))] md:max-w-md md:rounded-3xl md:pb-5"
      >
        <span className="mx-auto mt-2.5 block h-1 w-10 rounded-full bg-slate-200 md:hidden" aria-hidden />
        <div className="flex items-center justify-between px-5 pt-3 pb-2 md:pt-5">
          <h2 id="add-vehicle-heading" className="text-lg font-semibold text-slate-900">
            {added ? 'Vehicle added' : 'Add your vehicle'}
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

        {added ? (
          <div className="px-5">
            <div className="flex flex-col items-center rounded-2xl bg-emerald-50 px-4 py-6 text-center">
              <CircleCheck className="h-8 w-8 text-emerald-600" />
              <p className="mt-2 text-sm font-medium text-emerald-900">Your vehicle is now on your plan</p>
              <div className="mt-4">
                <NumberPlate registrationNo={added} />
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              We&apos;ll fetch its RC details and remind you before PUC and insurance expire.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-emerald-700 text-base font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="px-5">
            <p className="text-sm text-slate-600">Enter the registration number and we&apos;ll fetch its RC details.</p>
            <label htmlFor="add-vehicle-number" className="mt-4 mb-1.5 block text-sm font-medium text-slate-700">
              Vehicle number
            </label>
            <input
              id="add-vehicle-number"
              autoFocus
              autoCapitalize="characters"
              maxLength={13}
              value={value}
              onChange={(e) => setValue(e.target.value.toUpperCase())}
              placeholder="DL01AB1234"
              aria-invalid={!!error}
              className="block h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-base tracking-wider text-slate-900 uppercase tabular-nums placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none aria-[invalid=true]:border-red-500"
            />
            {error ? (
              <p role="alert" className="mt-1.5 text-sm font-medium text-red-600">
                {error}
              </p>
            ) : (
              <p className="mt-1.5 text-xs text-slate-500">As printed on your number plate or RC</p>
            )}
            <button
              type="submit"
              className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-emerald-700 text-base font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Add vehicle
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
