// =============================================================================
// Data Types
// =============================================================================

export interface Vehicle {
  registrationNo: string
  makeModel: string
}

/** Credits add to the user (refunds, cashback, plan credits); debits take from them (payments, plan credits used) */
export type TransactionDirection = 'credit' | 'debit'

export type TransactionKind =
  /** Money paid for one or more challans */
  | 'challanPayment'
  /** Money returned, e.g. after a failed payment */
  | 'refund'
  /** Money back on a payment */
  | 'cashback'
  /** Plan credits added, e.g. when the plan starts */
  | 'benefitAdded'
  /** A plan credit used, e.g. a fee-waiver challan or an on-site visit */
  | 'benefitUsed'

export type TransactionStatus = 'success' | 'pending' | 'failed'

export type BenefitKind = 'freeChallan' | 'onsite'

export interface BreakdownLine {
  label: string
  /** Rupees; negative for savings and waivers */
  amount: number
}

export interface Transaction {
  id: string
  /** Shown to the user, e.g. TXN-80421 */
  txnId: string
  direction: TransactionDirection
  kind: TransactionKind
  status: TransactionStatus
  title: string
  detail?: string
  /** ISO, with the IST offset */
  createdAt: string
  /** Rupees, for money transactions */
  amount?: number
  /** For plan credits: which benefit, how many, and what they are worth in rupees */
  benefit?: { kind: BenefitKind; count: number; worth?: number }
  /** e.g. "UPI · rohan@okhdfc", "Roadcare Max plan" */
  method?: string
  /** Challan payments: how the total was reached */
  breakdown?: BreakdownLine[]
  challanNos?: string[]
  ticketId?: string
  /** A failed payment and its refund, or a payment and the credit it used */
  relatedId?: string
  /** Explains a pending or failed transaction */
  note?: string
}

/** A limited plan benefit and how much of it is used this policy year */
export interface PlanCredit {
  kind: BenefitKind
  label: string
  used: number
  limit: number
  period: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface TransactionsProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  /** Newest first */
  transactions: Transaction[]
  planCredits: PlanCredit[]
  planName: string
  vehicle?: Vehicle
  /** Transaction to open on arrival */
  initialTransactionId?: string
  /** Called when the user opens a transaction's detail */
  onOpenTransaction?: (transactionId: string) => void
  /** Opens the ticket a transaction belongs to */
  onOpenTicket?: (ticketId: string) => void
  /** Downloads a receipt for a successful payment */
  onDownloadReceipt?: (transactionId: string) => void
  /** Downloads a statement of every transaction */
  onDownloadStatement?: () => void
  /** Called from the empty state's "Check challans" button */
  onOpenChallans?: () => void
}
