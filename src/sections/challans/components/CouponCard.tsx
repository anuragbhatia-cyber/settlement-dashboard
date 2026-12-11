import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { BadgePercent, ChevronDown, ChevronRight, HeartHandshake, ShieldCheck, Tag, X } from 'lucide-react'
import type { Coupon, CouponPart } from '@/../product/sections/challans/types'
import { couponBlocker, couponValue, formatINR } from './format'
import offerRoad from '../assets/offer-road.webp'
import lots247Logo from '../assets/lots247-logo.png'

interface CouponCardProps {
  coupons: Coupon[]
  /** Code of the applied coupon, if any */
  appliedCode?: string
  /** Selected challans' amount, to check each coupon's minimum */
  challanAmount: number
  onApply: (code: string) => void
  onRemove: () => void
}

/** One saving inside an applied coupon */
function CouponPartRow({ part }: { part: CouponPart }) {
  const [open, setOpen] = useState(false)

  if (part.kind === 'lots247') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-emerald-100 bg-gradient-to-r from-white via-emerald-50 to-emerald-100">
        {/* Road photo fading in from the right */}
        <img
          src={offerRoad}
          alt=""
          aria-hidden
          className="absolute inset-y-0 right-0 h-full w-3/5 object-cover opacity-40 [mask-image:linear-gradient(to_right,transparent,black_60%)]"
        />
        <div className="relative flex items-start justify-between gap-3 p-4">
          <div className="min-w-0">
            <img src={lots247Logo} alt={part.title} className="h-5 w-auto" />
            <p className="mt-2 text-sm text-slate-700">{part.description}</p>
            {part.benefits && part.benefits.length > 0 && (
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className="mt-3 inline-flex min-h-10 items-center gap-1 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
              >
                View benefits
                <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
          <span className="shrink-0 rounded-xl bg-white px-3 py-2 text-right shadow-sm">
            {part.originalAmount && (
              <span className="block text-xs text-slate-400 line-through tabular-nums">
                {formatINR(part.originalAmount)}
              </span>
            )}
            <span className="block text-lg leading-tight font-bold text-emerald-700 tabular-nums">
              −{formatINR(part.amount)}
            </span>
          </span>
        </div>
        {open && part.benefits && (
          <ul className="relative space-y-1.5 border-t border-emerald-100 bg-white/80 px-4 py-3 text-sm text-slate-700">
            {part.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  const Icon = part.kind === 'pledge' ? HeartHandshake : BadgePercent
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
          part.kind === 'pledge' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-700'
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-slate-900">{part.title}</span>
        <span className="mt-0.5 block text-sm text-slate-500">{part.description}</span>
      </span>
      <span className="shrink-0 text-lg font-bold text-emerald-700 tabular-nums">−{formatINR(part.amount)}</span>
    </div>
  )
}

/** Every offer, with a code box; bottom sheet on phones, centred dialog from md up */
function OffersSheet({
  coupons,
  appliedCode,
  challanAmount,
  onApply,
  onClose,
}: Omit<CouponCardProps, 'onRemove'> & { onClose: () => void }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string>()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const apply = (c: Coupon) => {
    onApply(c.code)
    onClose()
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const match = coupons.find((c) => c.code === code.trim().toUpperCase())
    if (!match) return setError('This code isn’t valid. Check it and try again.')
    const blocker = couponBlocker(match, challanAmount)
    if (blocker) return setError(blocker)
    apply(match)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6">
      <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="offers-title"
        className="relative flex max-h-[85vh] w-full flex-col rounded-t-2xl bg-white shadow-xl md:max-w-md md:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-5 pt-5">
          <h2 id="offers-title" className="text-lg font-semibold text-slate-900">
            Offers and coupons
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={submit} className="px-5 pt-3" noValidate>
          <label htmlFor="coupon-code" className="sr-only">
            Coupon code
          </label>
          <div className="flex gap-2">
            <input
              id="coupon-code"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase())
                setError(undefined)
              }}
              placeholder="Enter coupon code"
              aria-invalid={!!error}
              className="h-11 min-w-0 flex-1 rounded-xl border border-slate-300 px-3 text-sm font-medium tracking-wide text-slate-900 uppercase placeholder:tracking-normal placeholder:text-slate-400 placeholder:normal-case focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none aria-[invalid=true]:border-red-500"
            />
            <button
              type="submit"
              disabled={!code.trim()}
              className="h-11 shrink-0 rounded-xl bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50"
            >
              Apply
            </button>
          </div>
          {error && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {error}
            </p>
          )}
        </form>

        <ul className="mt-4 space-y-3 overflow-y-auto px-5 pb-5">
          {coupons.map((c) => {
            const applied = c.code === appliedCode
            const blocker = couponBlocker(c, challanAmount)
            return (
              <li key={c.code} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1 rounded-md border border-dashed border-emerald-400 bg-emerald-50 px-2 py-0.5 text-xs font-bold tracking-wide text-emerald-800">
                      <Tag className="h-3 w-3" />
                      {c.code}
                    </span>
                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {c.title} · save {formatINR(couponValue(c))}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-500">{c.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => apply(c)}
                    disabled={applied || !!blocker}
                    className="min-h-11 shrink-0 rounded-lg px-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 disabled:text-slate-400 disabled:hover:bg-transparent"
                  >
                    {applied ? 'Applied' : 'Apply'}
                  </button>
                </div>
                {blocker && <p className="mt-2 text-xs font-medium text-amber-700">{blocker}</p>}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

/**
 * Coupon card above the payment summary. Applied: the coupon, what it saved and each saving inside it.
 * Not applied: the best offer to apply in one tap. "View all N offers" opens every offer and a code box.
 */
export function CouponCard({ coupons, appliedCode, challanAmount, onApply, onRemove }: CouponCardProps) {
  const [showAll, setShowAll] = useState(false)
  const applied = coupons.find((c) => c.code === appliedCode)
  // Suggest the biggest saving that works on this payment
  const suggestion = [...coupons]
    .filter((c) => !couponBlocker(c, challanAmount))
    .sort((a, b) => couponValue(b) - couponValue(a))[0]

  return (
    <section aria-label="Coupons" className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="p-3 sm:p-4">
        {applied ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3 sm:p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-base leading-snug font-semibold text-slate-900">{applied.title}</p>
                {/* Breaks between the two parts, never inside them */}
                <p className="mt-0.5 text-sm font-semibold text-emerald-700">
                  <span className="whitespace-nowrap">{applied.code} applied</span>{' '}
                  <span className="whitespace-nowrap">· saved {formatINR(couponValue(applied))}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={onRemove}
                className="h-9 shrink-0 self-start rounded-full border border-emerald-600 bg-white px-3.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
              >
                Remove
              </button>
            </div>
            <div className="my-3 border-t border-dashed border-emerald-200" />
            <div className="space-y-2.5">
              {applied.parts.map((p) => (
                <CouponPartRow key={p.title} part={p} />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/50 p-3 sm:p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <BadgePercent className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">
                {suggestion ? `Save ${formatINR(couponValue(suggestion))} with ${suggestion.code}` : 'Have a coupon?'}
              </p>
              <p className="text-sm text-slate-500">
                {suggestion ? suggestion.title : 'Enter a code to save on this payment'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => (suggestion ? onApply(suggestion.code) : setShowAll(true))}
              className="h-10 shrink-0 rounded-full bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              {suggestion ? 'Apply' : 'Enter code'}
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => setShowAll(true)}
        className="flex min-h-12 w-full items-center justify-between gap-3 border-t border-slate-100 px-5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-slate-50"
      >
        View all {coupons.length} offers
        <ChevronRight className="h-4 w-4 text-slate-400" />
      </button>

      {showAll && (
        <OffersSheet
          coupons={coupons}
          appliedCode={appliedCode}
          challanAmount={challanAmount}
          onApply={onApply}
          onClose={() => setShowAll(false)}
        />
      )}
    </section>
  )
}
