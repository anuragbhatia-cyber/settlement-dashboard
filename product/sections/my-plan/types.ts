// =============================================================================
// Data Types
// =============================================================================

/** A Legal assistance, B Traffic challans, C Documents and RTO, D PUC and insurance */
export type BucketId = 'A' | 'B' | 'C' | 'D'

export interface Insurer {
  name: string
  shortName: string
  logoUrl: string | null
}

export interface EntitlementUsage {
  used: number
  limit: number
  /** e.g. "this policy year" */
  period: string
}

export interface Entitlement {
  label: string
  detail?: string
  /** Shown when there is no limit, e.g. "Unlimited", "Included", "On" */
  value?: string
  /** Shown as "x of y left" with a meter when the entitlement is limited */
  usage?: EntitlementUsage
}

export interface PlanBucket {
  id: BucketId
  name: string
  summary: string
  ctaLabel: string
  entitlements: Entitlement[]
}

export interface WaitingPeriod {
  label: string
  /** e.g. "After 7 days" */
  value: string
}

export interface Plan {
  name: string
  termMonths: number
  /** e.g. "₹2,498" */
  price: string
  /** e.g. "a year, per vehicle, incl. GST" */
  priceNote: string
  /** e.g. "1 year or 3 years (₹4,980)" */
  termOptions: string
  /** When each kind of service becomes available after purchase */
  waitingPeriods: WaitingPeriod[]
  assistNumber: string
  includedBuckets: BucketId[]
  /** Every bucket the product offers; those not in includedBuckets show as "Not in your plan" */
  buckets: PlanBucket[]
}

export interface Policy {
  policyNumber: string
  status: 'active' | 'expired'
  startDate: string
  endDate: string
  verificationState: 'verified' | 'pending' | 'failed'
}

export interface Vehicle {
  registrationNo: string
  makeModel: string
}

export interface User {
  name: string
  mobile: string
}

export interface NotCoveredItem {
  item: string
  /** Where to go instead */
  instead: string
}

/** One plan the user holds, with the policy and vehicle that belong to it */
export interface Subscription {
  id: string
  plan: Plan
  policy: Policy
  vehicle: Vehicle
}

// =============================================================================
// Component Props
// =============================================================================

export interface MyPlanProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  insurer: Insurer
  /** Every plan the user holds; the page shows one at a time */
  subscriptions: Subscription[]
  /** Which subscription to show first; defaults to the first */
  initialSubscriptionId?: string
  user: User
  notCovered: NotCoveredItem[]
  /** Date used for days left (ISO); defaults to the current date */
  today?: string
  /** Called with the bucket whose service the user wants to open */
  onOpenService?: (bucketId: BucketId) => void
  /** Called from "Download policy" (disabled while the policy is being verified) */
  onDownloadPolicy?: () => void
  /** Called when the user taps the 24x7 number; the link also opens the dialler */
  onCallNow?: () => void
  /** Called after the user switches plan, with the subscription now shown */
  onSwitchSubscription?: (subscriptionId: string) => void
}

export interface ProfileProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  user: User
  insurer: Insurer
  /** Every plan the user holds; each covers one vehicle */
  subscriptions: Subscription[]
  termsUrl?: string
  privacyUrl?: string
  /** Called when the user taps a vehicle, with the subscription that covers it */
  onOpenPlan?: (subscriptionId: string) => void
  /** Opens Transactions: payments, refunds and plan credits */
  onOpenTransactions?: () => void
  /** Called when the user taps the 24x7 number; the link also opens the dialler */
  onCallNow?: () => void
  onLogout?: () => void
}
