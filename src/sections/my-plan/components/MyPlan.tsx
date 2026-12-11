import { useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowLeftRight, ArrowRight, Download, Info, PhoneCall, ShieldCheck, X } from 'lucide-react'
import type { BucketId, Entitlement, MyPlanProps, PlanBucket } from '@/../product/sections/my-plan/types'
import { PlanSwitcher } from './PlanSwitcher'
import legalArt from '../assets/service-legal.png'
import challansArt from '../assets/service-challans.png'
import rtoArt from '../assets/service-rto.png'
import remindersArt from '../assets/service-reminders.png'
import coverHero from '../assets/cover-hero.webp'
import { MyPlanSkeleton } from './Skeleton'

// Typography: Poppins (heading and body) is applied by the app shell.

// Same treatment as Home's cover card: road photo under a plan-coloured overlay (Max green, Plus orange, Roadcare blue)
const planTones = {
  max: {
    overlay: 'from-emerald-900/95 via-emerald-800/85 to-emerald-700/40',
    label: 'text-emerald-200',
    dot: 'bg-emerald-300',
    bar: 'bg-emerald-300',
    button: 'text-emerald-800 hover:bg-emerald-50',
  },
  plus: {
    overlay: 'from-orange-800/95 via-orange-700/85 to-orange-600/40',
    label: 'text-orange-100',
    dot: 'bg-orange-200',
    bar: 'bg-orange-200',
    button: 'text-orange-800 hover:bg-orange-50',
  },
  base: {
    overlay: 'from-sky-900/95 via-sky-800/85 to-sky-700/40',
    label: 'text-sky-200',
    dot: 'bg-sky-300',
    bar: 'bg-sky-300',
    button: 'text-sky-800 hover:bg-sky-50',
  },
}

function toneFor(planName: string) {
  const name = planName.toLowerCase()
  return name.includes('max') ? planTones.max : name.includes('plus') ? planTones.plus : planTones.base
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "14 Sep 2027" from an ISO date */
function formatDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

function dayNumber(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return Date.UTC(y, m - 1, d) / 86_400_000
}

function todayIso() {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

const shadow = 'shadow-[0_1px_2px_rgba(15,23,42,0.05),0_6px_16px_-4px_rgba(15,23,42,0.1)]'

// Bucket accents: A teal, B green, C amber, D violet
const bucketStyles: Record<BucketId, { art: string; meter: string; link: string }> = {
  A: {
    art: legalArt,
    meter: 'bg-teal-500',
    link: 'text-teal-700 hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-500/10',
  },
  B: {
    art: challansArt,
    meter: 'bg-green-500',
    link: 'text-green-700 hover:bg-green-50 dark:text-green-300 dark:hover:bg-green-500/10',
  },
  C: {
    art: rtoArt,
    meter: 'bg-amber-500',
    link: 'text-amber-700 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-500/10',
  },
  D: {
    art: remindersArt,
    meter: 'bg-violet-500',
    link: 'text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-500/10',
  },
}

function MyPlanContent({
  insurer,
  subscriptions,
  initialSubscriptionId,
  user,
  notCovered,
  today = todayIso(),
  onOpenService,
  onDownloadPolicy,
  onCallNow,
  onSwitchSubscription,
}: MyPlanProps) {
  // The plan on screen; its policy, vehicle and usage come with it
  const [activeId, setActiveId] = useState(initialSubscriptionId ?? subscriptions[0]?.id)
  const [switcherOpen, setSwitcherOpen] = useState(false)
  const active = subscriptions.find((s) => s.id === activeId) ?? subscriptions[0]
  const { plan, policy, vehicle } = active
  const tone = toneFor(plan.name)

  const totalDays = dayNumber(policy.endDate) - dayNumber(policy.startDate)
  const daysLeft = Math.max(dayNumber(policy.endDate) - dayNumber(today), 0)
  const elapsed = totalDays > 0 ? Math.min(Math.max(1 - daysLeft / totalDays, 0), 1) : 1
  const isProvisional = policy.verificationState !== 'verified'

  const included = plan.buckets.filter((b) => plan.includedBuckets.includes(b.id))
  const excluded = plan.buckets.filter((b) => !plan.includedBuckets.includes(b.id))

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">My plan</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Everything your cover includes, and how much you&apos;ve used.
      </p>

      {/* Plan hero */}
      <section
        aria-label="Plan summary"
        className="relative mt-6 overflow-hidden rounded-2xl bg-slate-900 p-6 text-white sm:p-7"
      >
        <img
          src={coverHero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[75%_80%]"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${tone.overlay}`} aria-hidden />
        {/* Darker along the bottom so the dates and progress stay readable over the car */}
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-slate-950/60 to-transparent" aria-hidden />
        <div className="relative flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className={`text-xs font-medium tracking-[0.14em] uppercase ${tone.label}`}>{insurer.shortName}</p>
            <h2 className="mt-2 text-3xl leading-tight font-semibold">{plan.name}</h2>
            <p className="mt-1 text-sm text-white/80">
              Policy <span className="font-medium text-white tabular-nums">{policy.policyNumber}</span>
            </p>
          </div>
          {subscriptions.length > 1 && (
            <button
              type="button"
              onClick={() => setSwitcherOpen(true)}
              className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold shadow-sm transition-colors ${tone.button}`}
            >
              <ArrowLeftRight className="h-4 w-4" />
              Switch
            </button>
          )}
        </div>
        <div className="relative mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <span
              className={`h-1.5 w-1.5 rounded-full ${policy.status === 'active' ? tone.dot : 'bg-white/50'}`}
            />
            {policy.status === 'active' ? 'Active' : 'Expired'} · Valid till {formatDate(policy.endDate)}
          </span>
          {subscriptions.length > 1 && (
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              {vehicle.registrationNo} · {vehicle.makeModel}
            </span>
          )}
        </div>

        <div className="relative mt-7">
          <div className="flex items-end justify-between gap-4 text-sm">
            <span>
              <span className={`block text-xs ${tone.label}`}>Cover started</span>
              <span className="font-medium">{formatDate(policy.startDate)}</span>
            </span>
            <span className="text-center">
              <span className="block text-2xl leading-none font-semibold tabular-nums">{daysLeft}</span>
              <span className={`text-xs ${tone.label}`}>days left</span>
            </span>
            <span className="text-right">
              <span className={`block text-xs ${tone.label}`}>Renews on</span>
              <span className="font-medium">{formatDate(policy.endDate)}</span>
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20" aria-hidden>
            <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${Math.round(elapsed * 100)}%` }} />
          </div>
        </div>
      </section>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
        {/* Services */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">What&apos;s included</h2>
          <div className="mt-4 space-y-4">
            {included.map((b) => (
              <BucketCard key={b.id} bucket={b} onOpen={() => onOpenService?.(b.id)} />
            ))}
          </div>

          {excluded.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">Not in your plan</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {excluded.map((b) => (
                  <li
                    key={b.id}
                    className="rounded-full border border-dashed border-slate-300 px-3 py-1.5 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400"
                  >
                    {b.name}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <section aria-labelledby="not-covered" className="mt-8">
            <h2 id="not-covered" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Not covered
            </h2>
            <ul
              className={`mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900 ${shadow}`}
            >
              {notCovered.map((n) => (
                <li key={n.item} className="flex gap-3 px-5 py-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white">{n.item}</span>
                    <span className="mt-0.5 block text-sm text-slate-500 dark:text-slate-400">{n.instead}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Details and help */}
        <aside className="space-y-4 lg:sticky lg:top-20">
          <section
            aria-labelledby="help-heading"
            className={`relative overflow-hidden rounded-2xl bg-slate-900 p-5 text-white dark:ring-1 dark:ring-slate-800 ${shadow}`}
          >
            <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-emerald-500/15 blur-2xl" />
            <p className="relative flex items-center gap-2 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              24x7 assistance
            </p>
            <h2 id="help-heading" className="relative mt-1 text-lg font-semibold">
              Need help with your plan?
            </h2>
            <a
              href={`tel:${plan.assistNumber.replace(/[^\d+]/g, '')}`}
              onClick={onCallNow}
              className="relative mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 text-base font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <PhoneCall className="h-[18px] w-[18px]" />
              Call {plan.assistNumber}
            </a>
          </section>

          <section
            aria-labelledby="details-heading"
            className={`rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${shadow}`}
          >
            <h2
              id="details-heading"
              className="border-b border-slate-100 px-5 py-4 text-lg font-semibold text-slate-900 dark:border-slate-800 dark:text-white"
            >
              Policy and vehicle
            </h2>
            <dl className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
              <Detail label="Insurer" value={insurer.name} />
              <Detail label="Policy number" value={policy.policyNumber} />
              <Detail
                label="Status"
                value={
                  isProvisional ? (
                    <span className="font-medium text-amber-700 dark:text-amber-400">Under verification</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                      <ShieldCheck className="h-4 w-4" /> Verified
                    </span>
                  )
                }
              />
              <Detail label="Policy holder" value={user.name} />
              <Detail label="Mobile" value={`+91 ${user.mobile}`} />
              <Detail label="Vehicle" value={vehicle.registrationNo} />
              <Detail label="Make and model" value={vehicle.makeModel} />
            </dl>
            <div className="border-t border-slate-100 p-4 dark:border-slate-800">
              <button
                type="button"
                onClick={onDownloadPolicy}
                disabled={isProvisional}
                title={isProvisional ? 'Available once your policy is verified' : undefined}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold whitespace-nowrap text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Download className="h-4 w-4 shrink-0" />
                Download policy
              </button>
            </div>
          </section>

          <section
            aria-labelledby="terms-heading"
            className={`rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${shadow}`}
          >
            <h2
              id="terms-heading"
              className="border-b border-slate-100 px-5 py-4 text-lg font-semibold text-slate-900 dark:border-slate-800 dark:text-white"
            >
              Plan terms
            </h2>
            <div className="px-5 pt-4">
              <p className="text-2xl font-semibold text-slate-900 tabular-nums dark:text-white">{plan.price}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{plan.priceNote}</p>
            </div>
            <dl className="mt-2 divide-y divide-slate-100 text-sm dark:divide-slate-800">
              <Detail label="Term options" value={plan.termOptions} />
              {plan.waitingPeriods.map((w) => (
                <Detail key={w.label} label={w.label} value={w.value} />
              ))}
            </dl>
            <p className="flex items-start gap-2 border-t border-slate-100 px-5 py-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Included services reset each plan year on {formatDate(policy.endDate)} and don&apos;t carry forward.
            </p>
          </section>
        </aside>
      </div>

      {switcherOpen && (
        <PlanSwitcher
          subscriptions={subscriptions}
          activeId={active.id}
          onClose={() => setSwitcherOpen(false)}
          onSelect={(id) => {
            setActiveId(id)
            setSwitcherOpen(false)
            onSwitchSubscription?.(id)
          }}
        />
      )}
    </div>
  )
}

function BucketCard({ bucket, onOpen }: { bucket: PlanBucket; onOpen?: () => void }) {
  const s = bucketStyles[bucket.id]
  return (
    <article
      className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${shadow}`}
    >
      <div className="flex items-start justify-between gap-3 px-5 pt-5">
        <img src={s.art} alt="" className="h-16 w-16 rounded-2xl object-cover" />
        <button
          type="button"
          onClick={onOpen}
          className={`-mr-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold transition-colors ${s.link}`}
        >
          {bucket.ctaLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <h3 className="mt-3 px-5 text-lg font-semibold text-slate-900 dark:text-white">{bucket.name}</h3>
      <ul className="mt-3 divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
        {bucket.entitlements.map((e) => (
          <EntitlementRow key={e.label} entitlement={e} meter={s.meter} />
        ))}
      </ul>
    </article>
  )
}

function EntitlementRow({ entitlement: e, meter }: { entitlement: Entitlement; meter: string }) {
  const left = e.usage ? Math.max(e.usage.limit - e.usage.used, 0) : 0
  return (
    <li className="flex items-center gap-4 px-5 py-3.5">
      <span className="min-w-0 flex-1 text-sm font-medium text-slate-900 dark:text-white">{e.label}</span>
      {e.usage ? (
        <span className="w-28 shrink-0 text-right sm:w-36">
          <span className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
            {left} of {e.usage.limit} left
          </span>
          <span className="mt-1.5 flex gap-1" aria-hidden>
            {Array.from({ length: e.usage.limit }, (_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${i < left ? meter : 'bg-slate-200 dark:bg-slate-700'}`}
              />
            ))}
          </span>
          <span className="mt-1 block text-[11px] text-slate-400">{e.usage.period}</span>
        </span>
      ) : (
        <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {e.value}
        </span>
      )}
    </li>
  )
}

function Detail({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 py-3">
      <dt className="shrink-0 text-slate-500 dark:text-slate-400">{label}</dt>
      <dd className="text-right font-medium text-slate-900 tabular-nums dark:text-slate-100">{value}</dd>
    </div>
  )
}

/** Shows a skeleton of this screen while its data loads */
export function MyPlan(props: MyPlanProps) {
  return props.isLoading ? <MyPlanSkeleton /> : <MyPlanContent {...props} />
}
