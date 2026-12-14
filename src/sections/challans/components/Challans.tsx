import { useState } from 'react'
import { BadgeCheck, FileSearch, RefreshCw } from 'lucide-react'
import type { ChallansProps } from '@/../product/sections/challans/types'
import { ChallanCard } from './ChallanCard'
import { PaymentSummaryBar } from './PaymentSummary'
import { ReviewPage, ReviewSheet } from './ReviewSheet'
import { PaymentSuccess } from './PaymentSuccess'
import { computeBreakdown, formatDate, formatINR, formatTime, todayIso } from './format'
import { ChallansSkeleton } from './Skeleton'

// Typography: Poppins (heading and body) is applied by the app shell.

type Tab = 'pending' | 'submitted' | 'paid'

const tabLabels: Record<Tab, string> = { pending: 'Pending', submitted: 'In progress', paid: 'Closed' }

// Type chips above the list, within the chosen status
type TypeFilter = 'all' | 'online' | 'court'
const typeLabels: Record<TypeFilter, string> = { all: 'All', online: 'Online challans', court: 'Court challans' }

function ChallansContent({
  vehicle,
  challans,
  lastSyncedAt,
  convenienceFee,
  freeChallanUsage,
  isRefreshing = false,
  paymentResult,
  initialTab = 'pending',
  coupons = [],
  initialCouponCode,
  today = todayIso(),
  onRefresh,
  onPay,
  onViewChallan,
  onViewTickets,
  onDismissPaymentResult,
  onChangeCoupon,
}: ChallansProps) {
  const [tab, setTab] = useState<Tab>(initialTab)
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  // Every pending challan (online and court) starts selected; the user unticks any they don't want to pay
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    challans.filter((c) => c.state === 'pending').map((c) => c.id),
  )
  const [reviewing, setReviewing] = useState(false)
  const [couponCode, setCouponCode] = useState<string | undefined>(initialCouponCode)
  const coupon = coupons.find((c) => c.code === couponCode)

  const byState = (state: Tab) => challans.filter((c) => c.state === state)
  const payable = challans.filter((c) => c.state === 'pending')
  // Ignore selections that are no longer payable (e.g. just submitted)
  const selected = payable.filter((c) => selectedIds.includes(c.id))
  const freeLeft = Math.max(freeChallanUsage.limit - freeChallanUsage.used, 0)
  const breakdown = computeBreakdown(selected, convenienceFee, freeLeft, coupon)

  // Convenience fee waiver left on the plan, at the right of the header
  const feeFreeSummary = (className: string) => (
    <div
      className={`${className} items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2 dark:border-slate-700 dark:bg-slate-900`}
    >
      <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
      <div className="min-w-0 leading-tight">
        <p className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
          {freeLeft} of {freeChallanUsage.limit} fee-waiver challans left
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Convenience fee waived · saves {formatINR(convenienceFee)} each
        </p>
      </div>
    </div>
  )

  const toggle = (id: string) =>
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  if (paymentResult) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
        <PaymentSuccess
          result={paymentResult}
          challans={challans}
          onViewTickets={onViewTickets}
          onBack={() => {
            setTab('submitted')
            onDismissPaymentResult?.()
          }}
        />
      </div>
    )
  }

  const inStatus = byState(tab)
  const list = inStatus.filter((c) => typeFilter === 'all' || c.type === typeFilter)
  // Select all works on the challans the chips are showing
  const shownPayable = tab === 'pending' ? list : []
  const allSelected = shownPayable.length > 0 && shownPayable.every((c) => selectedIds.includes(c.id))
  const toggleAll = () => {
    const ids = shownPayable.map((c) => c.id)
    setSelectedIds((prev) => (allSelected ? prev.filter((x) => !ids.includes(x)) : [...new Set([...prev, ...ids])]))
  }
  // Online challans first, then court, newest first within each
  const sorted = [...list].sort((a, b) =>
    a.type === b.type ? b.date.localeCompare(a.date) : a.type === 'online' ? -1 : 1,
  )

  const isReviewing = reviewing && selected.length > 0
  const reviewProps = {
    challans: selected,
    breakdown,
    convenienceFee,
    today,
    coupons,
    appliedCouponCode: breakdown.couponCode,
    onApplyCoupon: (code: string) => {
      setCouponCode(code)
      onChangeCoupon?.(code)
    },
    onRemoveCoupon: () => {
      setCouponCode(undefined)
      onChangeCoupon?.(undefined)
    },
    onCancel: () => setReviewing(false),
    onConfirm: () => {
      setReviewing(false)
      onPay?.(
        selected.map((c) => c.id),
        breakdown.couponCode,
      )
      setSelectedIds([])
      setCouponCode(undefined)
    },
  }

  return (
    <div className={`mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8`}>
      {/* From md up, Review and pay replaces the list as its own page; phones keep the list under a bottom sheet */}
      {isReviewing && (
        <div className="hidden md:block">
          <ReviewPage {...reviewProps} />
        </div>
      )}

      <div className={isReviewing ? 'md:hidden' : ''}>
        {/* Title on the left; Refresh and the fee-waiver summary on the right; sync details below */}
        <header>
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Challans
            </h1>
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={onRefresh}
                disabled={isRefreshing}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-70 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Checking…' : 'Refresh'}
              </button>
              {feeFreeSummary('hidden sm:flex')}
            </div>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            For{' '}
            <span className="font-medium text-slate-700 tabular-nums dark:text-slate-200">
              {vehicle.registrationNo}
            </span>{' '}
            · Last synced {formatDate(lastSyncedAt)}, {formatTime(lastSyncedAt)}
          </p>
          {/* Phones: no room beside Refresh, so the summary sits under the sync line */}
          {feeFreeSummary('mt-4 flex sm:hidden')}
        </header>

        {/* Status menu on the left from lg up; horizontal tabs above the list on smaller screens */}
        <div className="mt-6 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start lg:gap-8">
          <div
            role="tablist"
            aria-label="Challan status"
            className="grid grid-cols-3 gap-1 rounded-full border border-slate-200 bg-white p-1 sm:inline-grid lg:sticky lg:top-20 lg:flex lg:flex-col lg:rounded-2xl lg:p-2 dark:border-slate-800 dark:bg-slate-900"
          >
            {(Object.keys(tabLabels) as Tab[]).map((t) => {
              const isOn = tab === t
              const count = byState(t).length
              return (
                <button
                  key={t}
                  role="tab"
                  type="button"
                  aria-selected={isOn}
                  onClick={() => setTab(t)}
                  className={`flex h-10 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-medium whitespace-nowrap sm:px-4 transition-colors lg:h-11 lg:justify-between lg:rounded-lg lg:px-3 lg:font-semibold ${
                    isOn
                      ? 'bg-emerald-700 text-white lg:bg-emerald-50 lg:text-emerald-800'
                      : 'text-slate-600 hover:bg-slate-50 lg:text-slate-500'
                  }`}
                >
                  {tabLabels[t]}
                  <span
                    className={`text-xs tabular-nums lg:min-w-6 lg:rounded-full lg:px-1.5 lg:py-0.5 lg:text-center ${
                      isOn
                        ? 'text-emerald-100 lg:bg-emerald-100 lg:text-emerald-800'
                        : 'text-slate-400 lg:bg-slate-100 lg:text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 min-w-0 lg:mt-0">
            {inStatus.length > 0 && (
              <div className="mb-4 flex items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Challan type"
                  className="-ml-4 flex min-w-0 gap-2 overflow-x-auto pl-4 sm:ml-0 sm:pl-0"
                >
                  {(Object.keys(typeLabels) as TypeFilter[]).map((f) => {
                    const on = typeFilter === f
                    const count = inStatus.filter((c) => f === 'all' || c.type === f).length
                    return (
                      <button
                        key={f}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        onClick={() => setTypeFilter(f)}
                        className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors ${
                          on
                            ? 'border-emerald-700 bg-emerald-700 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {typeLabels[f]}
                        <span className={`text-xs tabular-nums ${on ? 'text-emerald-100' : 'text-slate-400'}`}>
                          {count}
                        </span>
                      </button>
                    )
                  })}
                </div>
                {shownPayable.length > 0 && (
                  <button
                    type="button"
                    onClick={toggleAll}
                    className="min-h-11 shrink-0 rounded-lg px-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
                  >
                    {allSelected ? 'Clear selection' : 'Select all'}
                  </button>
                )}
              </div>
            )}

            {sorted.length === 0 ? (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center dark:border-slate-700">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800">
                  <FileSearch className="h-6 w-6" />
                </span>
                <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
                  {inStatus.length > 0 ? `No ${typeLabels[typeFilter].toLowerCase()} here.` : 'No challans here yet.'}
                </p>
                <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">
                  {inStatus.length > 0
                    ? 'Pick All to see every challan in this list.'
                    : tab === 'submitted'
                      ? 'Challans you pay will show here while they are being resolved.'
                      : tab === 'paid'
                        ? 'Resolved challans will show here.'
                        : 'We check for new challans regularly and will alert you if we find one.'}
                </p>
              </div>
            ) : (
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {sorted.map((c) => (
                  <li key={c.id} className="min-w-0">
                    <ChallanCard
                      challan={c}
                      today={today}
                      selected={selectedIds.includes(c.id)}
                      onToggle={() => toggle(c.id)}
                      onViewDetails={() => onViewChallan?.(c.id)}
                    />
                  </li>
                ))}
              </ul>
            )}

            {tab === 'pending' && payable.length > 0 && (
              <PaymentSummaryBar
                breakdown={breakdown}
                freeLeft={freeLeft}
                freeLimit={freeChallanUsage.limit}
                onPay={() => {
                  setReviewing(true)
                  // The page view starts at the top; the phone sheet leaves the list where it was
                  if (window.matchMedia('(min-width: 768px)').matches) window.scrollTo({ top: 0 })
                }}
              />
            )}
          </div>
        </div>
      </div>

      {isReviewing && <ReviewSheet {...reviewProps} />}
    </div>
  )
}

/** Shows a skeleton of this screen while its data loads */
export function Challans(props: ChallansProps) {
  return props.isLoading ? <ChallansSkeleton /> : <ChallansContent {...props} />
}
