// =============================================================================
// Data Types
// =============================================================================

/** A Legal assistance, B Traffic challans, C Documents and RTO, D PUC and insurance */
export type BucketId = 'A' | 'B' | 'C' | 'D'

export interface Insurer {
  id: string
  name: string
  shortName: string
  logoUrl: string | null
}

export interface BucketFeature {
  label: string
  /** e.g. "Unlimited", "Included", "2 per year" */
  value: string
}

export interface Bucket {
  id: BucketId
  name: string
  /** One-line description shown on the service card */
  summary: string
  /** What the service includes, shown as label / value rows on the service card */
  features: BucketFeature[]
  entitlements: string[]
  ctaLabel: string
}

export interface Plan {
  id: string
  name: string
  termMonths: number
  includedBuckets: BucketId[]
  onsiteLimit: number
  freeChallanLimit: number
  convenienceFee: number
  assistNumber: string
  buckets: Bucket[]
}

export interface User {
  id: string
  mobile: string
  matchState: 'matched' | 'vehicleAdded' | 'provisional'
}

export interface Policy {
  id: string
  policyNumber: string
  status: 'active' | 'expired'
  startDate: string
  endDate: string
  verificationState: 'verified' | 'pending' | 'failed'
}

export interface Vehicle {
  id: string
  registrationNo: string
  makeModel: string
  registrationDate: string
  insuranceValidTo: string
  pucValidTo: string
  rcFetchedAt: string
}

export interface EntitlementUsage {
  kind: 'onsite' | 'freeChallan'
  used: number
  limit: number
  period: string
}

export interface HomeSummary {
  pendingChallans: number
  /** Total of pending challan amounts, in rupees */
  pendingChallanAmount: number
  ticketsRaised: number
  openTickets: number
}

/** One plan the user holds, with the policy, vehicle and usage that belong to it */
export interface Subscription {
  id: string
  plan: Plan
  policy: Policy
  /** Null when the user signed in with a policy number and hasn't added their vehicle number yet */
  vehicle: Vehicle | null
  entitlementUsage: EntitlementUsage[]
  summary: HomeSummary
}

// =============================================================================
// Component Props
// =============================================================================

export interface HomeProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  /** Every plan the user holds; Home shows one at a time and its plan, vehicle, benefits and alerts switch together */
  subscriptions: Subscription[]
  /** Which subscription to show first; defaults to the first */
  initialSubscriptionId?: string
  /** The signed-in policyholder; provisional users see a verification banner */
  user: User
  /** The partner insurer; its logo co-brands the cover card once the policy is matched */
  insurer?: Insurer
  /** Date used to work out expiry warnings (ISO, e.g. 2026-12-08); defaults to the current date */
  today?: string
  /** Called after the user switches plan, with the subscription now shown */
  onSwitchSubscription?: (subscriptionId: string) => void
  /** Called from "Download policy" on the cover card (disabled while the policy is being verified) */
  onDownloadPolicy?: () => void
  /** Called from "View plan details" on the cover card */
  onViewPlanDetails?: () => void
  /** Called when the user adds a vehicle number from the cover card (shown in place of the plate when the plan has no vehicle), with the plan it belongs to */
  onAddVehicle?: (subscriptionId: string, registrationNo: string) => void
  /** False when no plan is linked to the user's mobile number yet: the cover card header asks them to add their plan instead of showing plan name, status and Switch, and an "Add my plan" dialog opens on arrival; defaults to true */
  hasPlan?: boolean
  /** Insurance companies offered in the "Add my plan" dialog */
  insuranceProviders?: string[]
  /** Called when the user finishes the "Add my plan" dialog, with the vehicle number, chosen insurer and uploaded insurance document (PDF, JPG or PNG, up to 10 MB) */
  onAddPlan?: (details: { registrationNo: string; insurerName: string; insuranceDocument: File }) => void
  /** Called when the user taps Call now; the button also opens the dialler via a tel: link */
  onCallNow?: () => void
  /** Called from Request a call back, the on-site visits stat or the Legal assistance card (bucket A) */
  onOpenLegalHelp?: () => void
  /** Called from the Pending challans and Fee-waiver challans tiles or the Traffic challans card (bucket B) */
  onOpenChallans?: () => void
  /** Called from the Documents and RTO card (bucket C) */
  onOpenRtoHelp?: () => void
  /** Called from the PUC and insurance card (bucket D) or an expiry warning chip */
  onOpenReminders?: () => void
  /** Opens My tickets, from the open tickets row in Needs your attention */
  onOpenTickets?: () => void
  /** Opens the Alerts tab on My vehicle, from "View all" in Needs your attention */
  onOpenVehicleAlerts?: () => void
}
