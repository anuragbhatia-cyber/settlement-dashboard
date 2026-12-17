import { useState } from 'react'
import { ArrowLeftRight, ChevronDown, Download, FileText, Plus } from 'lucide-react'
import type { Insurer, Plan, Policy, User, Vehicle } from '@/../product/sections/home/types'
import { daysBetween, formatDate } from './format'
import { NumberPlate } from './NumberPlate'
import coverHero from '../assets/cover-hero.webp'

interface CoverCardProps {
  plan: Plan
  policy: Policy
  user: User
  /** Partner insurer; its logo shows under the header once the policy is matched */
  insurer?: Insurer
  /** Null until the user adds their vehicle number; the plate is replaced by an add prompt */
  vehicle: Vehicle | null
  today: string
  /** How many plans the user holds; with more than one the header offers "Switch" */
  planCount?: number
  onSwitchPlan?: () => void
  /** False when no plan is linked yet: the header asks the user to add one instead of naming the plan */
  hasPlan?: boolean
  onAddPlan?: () => void
  onDownloadPolicy?: () => void
  onViewPlanDetails?: () => void
  onAddVehicle?: () => void
}

// Overlay colour on the cover photo, by plan tier: Max green, Plus orange, Roadcare blue
const planTones = {
  max: {
    overlay: 'from-emerald-900/95 via-emerald-800/85 to-emerald-700/40',
    label: 'text-emerald-200',
    dot: 'bg-emerald-300',
    button: 'text-emerald-800 hover:bg-emerald-50',
  },
  plus: {
    overlay: 'from-orange-800/95 via-orange-700/85 to-orange-600/40',
    label: 'text-orange-100',
    dot: 'bg-orange-200',
    button: 'text-orange-800 hover:bg-orange-50',
  },
  base: {
    overlay: 'from-sky-900/95 via-sky-800/85 to-sky-700/40',
    label: 'text-sky-200',
    dot: 'bg-sky-300',
    button: 'text-sky-800 hover:bg-sky-50',
  },
}

function toneFor(planName: string) {
  const name = planName.toLowerCase()
  return name.includes('max') ? planTones.max : name.includes('plus') ? planTones.plus : planTones.base
}

export function CoverCard({
  plan,
  policy,
  user,
  insurer,
  vehicle,
  today,
  planCount = 1,
  onSwitchPlan,
  hasPlan = true,
  onAddPlan,
  onDownloadPolicy,
  onViewPlanDetails,
  onAddVehicle,
}: CoverCardProps) {
  const isProvisional = user.matchState === 'provisional'
  // Insurer-branded plan name only once the policy is matched to the insurer feed
  const planName = isProvisional ? 'LOTS247 Drive Assistance' : plan.name

  const tone = toneFor(plan.name)
  const [open, setOpen] = useState(false)
  const pucDays = vehicle ? daysBetween(today, vehicle.pucValidTo) : undefined
  const insuranceDays = vehicle ? daysBetween(today, vehicle.insuranceValidTo) : undefined

  return (
    <section
      aria-label="Your cover"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Plan */}
      <div className="relative overflow-hidden bg-slate-900 px-4 py-3.5 text-white sm:px-5">
        {/* Road photo under a plan-coloured overlay */}
        <img src={coverHero} alt="" className="absolute inset-0 h-full w-full object-cover object-[75%_80%]" />
        <div className={`absolute inset-0 bg-gradient-to-r ${tone.overlay}`} aria-hidden />
        {!hasPlan ? (
          // No plan linked yet: no plan name, status or Switch, just a prompt to add one
          <div className="relative flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className={`text-[11px] font-medium tracking-[0.14em] uppercase ${tone.label}`}>Your cover</p>
              <p className="mt-1 text-xs font-medium text-white/90">Link a plan to see your cover</p>
            </div>
            <button
              type="button"
              onClick={onAddPlan}
              className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold shadow-sm transition-colors ${tone.button}`}
            >
              <Plus className="h-4 w-4" />
              Claim plan
            </button>
          </div>
        ) : (
          <div className="relative flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className={`text-[11px] font-medium tracking-[0.14em] uppercase ${tone.label}`}>
                Your cover{planCount > 1 && ` · ${planCount} plans`}
              </p>
              <h2 className="mt-0.5 truncate text-lg leading-tight font-semibold">{planName}</h2>
              <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${policy.status === 'active' ? tone.dot : 'bg-white/50'}`}
                />
                {policy.status === 'active' ? 'Active' : 'Expired'} · Valid till {formatDate(policy.endDate)}
              </span>
            </div>
            {planCount > 1 && (
              <button
                type="button"
                onClick={onSwitchPlan}
                className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold shadow-sm transition-colors ${tone.button}`}
              >
                <ArrowLeftRight className="h-4 w-4" />
                Switch
              </button>
            )}
          </div>
        )}
      </div>

      {/* Insurance partner: co-branding, only once the policy is matched to the insurer feed */}
      {hasPlan && !isProvisional && insurer?.logoUrl && (
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5 sm:px-5 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400">Insurance partner</span>
          <img src={insurer.logoUrl} alt={insurer.name} className="h-5 w-auto shrink-0 sm:h-6" />
        </div>
      )}

      {/* Vehicle: compact plate, model and the expand toggle */}
      <div className="flex items-center gap-3 px-4 py-3 sm:px-5 lg:flex-col lg:items-start lg:gap-2">
        {!vehicle ? (
          // Signed in with a policy number only: ask for the vehicle where the plate would be
          // The hint sits under the button at every width, with the toggle to the right
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 lg:w-full lg:gap-2">
            <button
              type="button"
              onClick={onAddVehicle}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[8px] border-2 border-dashed border-emerald-600 bg-emerald-50 px-3.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 lg:h-12 lg:rounded-[10px] lg:text-base"
            >
              <Plus className="h-4 w-4 shrink-0 lg:h-5 lg:w-5" />
              Add vehicle number
            </button>
            <p className="text-xs text-slate-500">Unlocks PUC and insurance reminders</p>
          </div>
        ) : (
          // Model sits under the plate at every width, with the toggle to the right
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 lg:w-full lg:gap-2">
            <NumberPlate registrationNo={vehicle.registrationNo} />
            <p className="w-full truncate text-sm font-semibold text-slate-800">{vehicle.makeModel}</p>
          </div>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="cover-details"
          aria-label={open ? 'Hide cover details' : 'Show cover details'}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
        >
          <ChevronDown className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Details: collapsible on phones and tablets, always open on desktop */}
      <div id="cover-details" className={`${open ? 'block' : 'hidden'} lg:block`}>
        <dl className="grid grid-cols-2 gap-px border-t border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
          {vehicle && (
            <>
              <Fact label="Insurance till" value={formatDate(vehicle.insuranceValidTo)} daysLeft={insuranceDays} />
              <Fact label="PUC till" value={formatDate(vehicle.pucValidTo)} daysLeft={pucDays} />
              <Fact label="Registered on" value={formatDate(vehicle.registrationDate)} />
            </>
          )}
          <Fact label="Policy valid till" value={formatDate(policy.endDate)} />
          <Fact label="Policy number" value={policy.policyNumber} wide />
        </dl>

        <div className="grid grid-cols-2 gap-2 border-t lg:grid-cols-1 border-slate-100 p-3 sm:px-5 dark:border-slate-800">
          <button
            type="button"
            onClick={onViewPlanDetails}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-emerald-50 px-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            <FileText className="h-4 w-4 shrink-0" />
            Plan details
          </button>
          <button
            type="button"
            onClick={onDownloadPolicy}
            disabled={isProvisional}
            title={isProvisional ? 'Available once your policy is verified' : undefined}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Download className="h-4 w-4 shrink-0" />
            Download policy
          </button>
        </div>
      </div>
    </section>
  )
}

function Fact({ label, value, daysLeft, wide }: { label: string; value: string; daysLeft?: number; wide?: boolean }) {
  const expired = daysLeft !== undefined && daysLeft < 0
  const soon = daysLeft !== undefined && daysLeft >= 0 && daysLeft <= 30
  return (
    <div className={`bg-white px-4 py-3 sm:px-5 dark:bg-slate-900 ${wide ? 'col-span-2' : ''}`}>
      <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
      <dd
        className={`mt-0.5 text-sm font-medium tabular-nums ${
          expired
            ? 'text-red-700 dark:text-red-400'
            : soon
              ? 'text-amber-700 dark:text-amber-400'
              : 'text-slate-900 dark:text-slate-100'
        }`}
      >
        {value}
      </dd>
    </div>
  )
}
