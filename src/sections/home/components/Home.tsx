import { useState } from 'react'
import { Clock3, Plus, Scale, SearchX, Sparkles } from 'lucide-react'
import type { BucketId, HomeProps } from '@/../product/sections/home/types'
import { EmergencyCard } from './EmergencyCard'
import { AttentionList } from './AttentionList'
import type { AttentionItem } from './AttentionList'
import { CoverCard } from './CoverCard'
import { BenefitStat } from './BenefitStat'
import { QuickLinks } from './QuickLinks'
import { PlanSwitcher } from './PlanSwitcher'
import { AddVehicleDialog } from './AddVehicleDialog'
import { AddPlanDialog } from './AddPlanDialog'
import type { QuickLink } from './QuickLinks'
import legalArt from '../assets/service-legal.png'
import rtoArt from '../assets/service-rto.png'
import challansArt from '../assets/service-challans.png'
import remindersArt from '../assets/service-reminders.png'
import { daysBetween, formatDate, formatINR, todayIso } from './format'
import { HomeSkeleton } from './Skeleton'

// Typography: Poppins (heading and body) is applied by the app shell.

const EXPIRY_WARNING_DAYS = 30

function HomeContent({
  subscriptions,
  initialSubscriptionId,
  user,
  insurer,
  today = todayIso(),
  onSwitchSubscription,
  onDownloadPolicy,
  onViewPlanDetails,
  onAddVehicle,
  hasPlan = true,
  insuranceProviders = [],
  onAddPlan,
  onCallNow,
  onOpenLegalHelp,
  onOpenChallans,
  onOpenRtoHelp,
  onOpenReminders,
  onOpenTickets,
  onOpenVehicleAlerts,
}: HomeProps) {
  // The plan on screen; its vehicle, benefits and alerts all come from it
  const [activeId, setActiveId] = useState(initialSubscriptionId ?? subscriptions[0]?.id)
  const [switcherOpen, setSwitcherOpen] = useState(false)
  const [addVehicleOpen, setAddVehicleOpen] = useState(false)
  // With no plan linked, the add-plan dialog greets the user on arrival
  const [addPlanOpen, setAddPlanOpen] = useState(!hasPlan)
  const active = subscriptions.find((s) => s.id === activeId) ?? subscriptions[0]
  const { plan, policy, vehicle, entitlementUsage, summary } = active

  const has = (id: BucketId) => plan.includedBuckets.includes(id)
  const usage = (kind: 'onsite' | 'freeChallan') => entitlementUsage.find((u) => u.kind === kind)

  const onsiteLimit = usage('onsite')?.limit ?? plan.onsiteLimit
  const onsiteLeft = Math.max(onsiteLimit - (usage('onsite')?.used ?? 0), 0)
  const freeLimit = usage('freeChallan')?.limit ?? plan.freeChallanLimit
  const freeLeft = Math.max(freeLimit - (usage('freeChallan')?.used ?? 0), 0)

  // What the user should act on, most urgent first
  const attention: AttentionItem[] = []
  // Expiry dates come from the vehicle's RC, so there are none until a vehicle is added
  const expiries = vehicle
    ? [
        { id: 'puc', name: 'PUC certificate', date: vehicle.pucValidTo },
        { id: 'insurance', name: 'Insurance', date: vehicle.insuranceValidTo },
      ]
    : []
  for (const e of expiries) {
    const days = daysBetween(today, e.date)
    if (days > EXPIRY_WARNING_DAYS) continue
    attention.push({
      id: e.id,
      title:
        days < 0
          ? `${e.name} expired`
          : days === 0
            ? `${e.name} expires today`
            : `${e.name} expires in ${days} day${days === 1 ? '' : 's'}`,
      detail: `${days < 0 ? 'Expired' : 'Valid up to'} ${formatDate(e.date)} · renew to avoid a fine`,
      actionLabel: 'View reminder',
      onAction: has('D') ? onOpenReminders : undefined,
    })
  }
  if (has('B') && summary.pendingChallans > 0) {
    attention.push({
      id: 'challans',
      title: `${summary.pendingChallans} pending challan${summary.pendingChallans === 1 ? '' : 's'} · ${formatINR(summary.pendingChallanAmount)}`,
      detail:
        freeLeft > 0
          ? `Pay online with the ${formatINR(plan.convenienceFee)} convenience fee waived on ${freeLeft}`
          : 'Review and pay online challans',
      actionLabel: 'Check and pay',
      onAction: onOpenChallans,
    })
  }
  if (summary.openTickets > 0) {
    attention.push({
      id: 'tickets',
      title: `${summary.openTickets} open ticket${summary.openTickets === 1 ? '' : 's'}`,
      detail: 'Track what is happening on your requests',
      actionLabel: 'View tickets',
      onAction: onOpenTickets,
    })
  }

  // Shortcuts to each service in the plan
  const quickLinks: QuickLink[] = [
    ...(has('A') ? [{ id: 'legal', label: 'Legal Support', image: legalArt, onClick: onOpenLegalHelp }] : []),
    ...(has('B') ? [{ id: 'challans', label: 'Check challans', image: challansArt, onClick: onOpenChallans }] : []),
    ...(has('C') ? [{ id: 'rto', label: 'RTO Support', image: rtoArt, onClick: onOpenRtoHelp }] : []),
    ...(has('D') ? [{ id: 'reminders', label: 'Compliance Reminder', image: remindersArt, onClick: onOpenReminders }] : []),
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      <h1 className="sr-only">Home</h1>

      {user.matchState === 'provisional' && (
        <div
          role="status"
          className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5 dark:border-amber-500/30 dark:bg-amber-500/10"
        >
          <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-sm text-amber-900 dark:text-amber-200">
            <span className="font-semibold">Policy under verification.</span>{' '}
            <span className="text-amber-800 dark:text-amber-300/90">
              We&apos;re confirming {policy.policyNumber} with your insurer. You can use every service meanwhile.
            </span>
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-2">
          {!hasPlan && (
            // No plan linked: floats below the header while the page scrolls, and opens the add-plan dialog
            <div
              role="status"
              className="sticky top-[4.5rem] z-20 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-3 shadow-sm sm:p-4 lg:top-20"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <SearchX className="h-5 w-5" />
              </span>
              <p className="min-w-0 flex-1 text-sm text-amber-900">No LOTS247 plan is linked to your mobile number yet.</p>
              <button
                type="button"
                onClick={() => setAddPlanOpen(true)}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                <Plus className="h-4 w-4" />
                Claim Plan
              </button>
            </div>
          )}

          <QuickLinks links={quickLinks} />

          {has('A') && <EmergencyCard assistNumber={plan.assistNumber} onCallNow={onCallNow} />}

          <AttentionList items={attention} onViewAll={onOpenVehicleAlerts} />

          <div>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-slate-900">Your benefits</h2>
            <div className="grid grid-cols-2 gap-3">
              {has('A') && (
                <BenefitStat
                  icon={Scale}
                  accent="teal"
                  label="On-site lawyer visits"
                  value={onsiteLeft}
                  unit={`of ${onsiteLimit} left`}
                  remaining={onsiteLimit ? onsiteLeft / onsiteLimit : 0}
                  caption="Resets with your policy year"
                  onClick={onOpenLegalHelp}
                />
              )}
              {has('B') && (
                <BenefitStat
                  icon={Sparkles}
                  accent="green"
                  label="Convenience fee waiver challans"
                  value={freeLeft}
                  unit={`of ${freeLimit} left`}
                  remaining={freeLimit ? freeLeft / freeLimit : 0}
                  caption={`Saves ${formatINR(plan.convenienceFee)} each`}
                  onClick={onOpenChallans}
                />
              )}
            </div>
          </div>
        </div>

        {/* Cover card comes first on phones; on desktop it stays pinned below the header while the left column scrolls */}
        <div className="order-first min-w-0 lg:sticky lg:top-20 lg:order-none">
          <CoverCard
            plan={plan}
            policy={policy}
            user={user}
            insurer={insurer}
            vehicle={vehicle}
            today={today}
            planCount={subscriptions.length}
            hasPlan={hasPlan}
            onAddPlan={() => setAddPlanOpen(true)}
            onSwitchPlan={() => setSwitcherOpen(true)}
            onDownloadPolicy={onDownloadPolicy}
            onViewPlanDetails={onViewPlanDetails}
            onAddVehicle={() => setAddVehicleOpen(true)}
          />
        </div>
      </div>

      {addVehicleOpen && (
        <AddVehicleDialog
          onSubmit={(registrationNo) => onAddVehicle?.(active.id, registrationNo)}
          onClose={() => setAddVehicleOpen(false)}
        />
      )}

      {addPlanOpen && (
        <AddPlanDialog
          insuranceProviders={insuranceProviders}
          // No plan yet: the dialog stays until the user sends their plan details
          required={!hasPlan}
          onSubmit={(details) => onAddPlan?.(details)}
          onClose={() => setAddPlanOpen(false)}
        />
      )}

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

/** Shows a skeleton of this screen while its data loads */
export function Home(props: HomeProps) {
  return props.isLoading ? <HomeSkeleton /> : <HomeContent {...props} />
}
