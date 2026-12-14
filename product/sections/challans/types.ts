// =============================================================================
// Data Types
// =============================================================================

export interface Vehicle {
  registrationNo: string
  makeModel: string
}

export interface Challan {
  id: string
  challanNo: string
  offence: string
  /** When the offence was recorded (ISO) */
  date: string
  location: string
  /** Issuing police or court */
  authority: string
  /** Fine in rupees */
  amount: number
  /** Shown on the card's corner tab; both types can be paid here */
  type: 'online' | 'court'
  /** Pending → Submitted (in progress) → Paid */
  state: 'pending' | 'submitted' | 'paid'
  resolvedByLawyered: boolean
}

export interface EntitlementUsage {
  kind: 'onsite' | 'freeChallan'
  used: number
  limit: number
  period: string
}

export interface PaymentResult {
  ticketId: string
  challanIds: string[]
  /** Total charged, in rupees */
  amountPaid: number
  /** Convenience fee waived under the plan, in rupees */
  feeWaived: number
  createdAt: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface CouponPart {
  kind: 'pledge' | 'lots247' | 'flat'
  title: string
  description: string
  /** Rupees off */
  amount: number
  /** Price before the saving, shown struck through (LOTS247 savings) */
  originalAmount?: number
  /** What "View benefits" lists (LOTS247 savings) */
  benefits?: string[]
}

export interface Coupon {
  code: string
  title: string
  description: string
  /** Smallest challan amount the coupon works on, in rupees */
  minAmount?: number
  parts: CouponPart[]
}

export interface ChallansProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  vehicle: Vehicle
  challans: Challan[]
  /** When challans were last pulled from the sources (ISO) */
  lastSyncedAt: string
  /** Convenience fee per challan, in rupees */
  convenienceFee: number
  /** Fee-waiver challans used and allowed under the plan */
  freeChallanUsage: EntitlementUsage
  /** Shows a spinner on Refresh while challans are re-checked */
  isRefreshing?: boolean
  /** Set after a successful payment to show the success screen */
  paymentResult?: PaymentResult | null
  /** Date used for "Pending since" (ISO); defaults to the current date */
  today?: string
  /** Tab to open on arrival */
  initialTab?: 'pending' | 'submitted' | 'paid'
  /** Called when the user taps Refresh */
  onRefresh?: () => void
  /** Offers shown above the payment summary when reviewing; the user can apply one */
  coupons?: Coupon[]
  /** Coupon already applied when the review opens */
  initialCouponCode?: string
  /** Called with the selected challan IDs, and the applied coupon if any, when the user confirms "Pay ₹X" */
  onPay?: (challanIds: string[], couponCode?: string) => void
  /** Called when the user applies or removes a coupon (undefined when removed) */
  onChangeCoupon?: (couponCode: string | undefined) => void
  /** Called from "View details" on a challan card */
  onViewChallan?: (challanId: string) => void
  /** Called from "View in My tickets" on the success screen */
  onViewTickets?: () => void
  /** Called from "Back to challans" on the success screen */
  onDismissPaymentResult?: () => void
}
