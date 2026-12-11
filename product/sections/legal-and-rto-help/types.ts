// =============================================================================
// Data Types
// =============================================================================

/** A Legal assistance, B Traffic challans, C Documents and RTO, D PUC and insurance */
export type BucketId = 'A' | 'B' | 'C' | 'D'

export interface Plan {
  includedBuckets: BucketId[]
  assistNumber: string
  onsiteLimit: number
}

export interface User {
  id: string
  mobile: string
}

export interface Vehicle {
  registrationNo: string
  makeModel: string
}

export interface EntitlementUsage {
  kind: 'onsite' | 'freeChallan'
  used: number
  limit: number
  period: string
}

export type CaseTypeId =
  | 'theft'
  | 'detention'
  | 'bail'
  | 'accident'
  | 'fir'
  | 'superdari'
  | 'impounding'
  | 'eway-bill'
  | 'others'

export interface CaseType {
  id: CaseTypeId
  label: string
  description: string
}

export interface IncidentState {
  name: string
  cities: string[]
}

/** Details collected by the call-back form before a lawyer calls */
export interface CallBackRequest {
  registrationNo: string
  caseTypeId: CaseTypeId
  state: string
  city: string
  authority?: string
  roadName?: string
  pinCode?: string
  area?: string
  reporterName: string
  reporterPhone: string
  caseDetail?: string
}

/** Details collected by the RTO help form before an expert calls */
export interface RtoGuidanceRequest {
  registrationNo: string
  rtoServiceId: string
  state: string
  city: string
  applicantName: string
  applicantPhone: string
  note?: string
}

export interface RtoService {
  id: string
  name: string
  group: 'rc' | 'licence' | 'fitness' | 'ownership' | 'other'
  description: string
}

export interface Ticket {
  id: string
  /** Human-readable ID shown to the user, e.g. LT-1042 */
  ticketId: string
  type: 'callBack' | 'onsite' | 'rtoGuidance'
  caseTypeId?: CaseTypeId
  rtoServiceId?: string
  note?: string
  detail: string
  status: 'open' | 'inProgress' | 'closed'
  createdAt: string
  /** When the user should expect contact */
  expectedBy: string
}

export interface OnsiteRequest {
  caseTypeId: CaseTypeId
  location: string
  contactNumber: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface LegalAndRtoHelpProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  /** Decides which tabs show (A Legal, C RTO), the assistance number and on-site limit */
  plan: Plan
  user: User
  vehicle: Vehicle
  onsiteUsage: EntitlementUsage
  caseTypes: CaseType[]
  /** States (with cities) offered on the call-back form */
  incidentStates: IncidentState[]
  /** Authorities offered on the call-back form */
  authorities: string[]
  rtoServices: RtoService[]
  /** Tab to open on arrival, e.g. 'rto' when coming from Home's "Get RTO help" */
  initialTab?: 'legal' | 'rto'
  /** The ticket just created; shown as an inline confirmation in the card that raised it */
  confirmation?: Ticket | null
  /** Called when the user taps Call a lawyer now (the button also opens the dialler via tel:) */
  onCallNow?: () => void
  /** Called with the incident details when the user submits the call-back form */
  onRequestCallBack?: (request: CallBackRequest) => void
  /** Called when the user submits the on-site lawyer form */
  onRequestOnsite?: (request: OnsiteRequest) => void
  /** Called with the request details when the user submits the RTO help form */
  onRequestRtoGuidance?: (request: RtoGuidanceRequest) => void
  /** Called from "View in My tickets" on a confirmation */
  onViewTickets?: () => void
  /** Called when the user closes a confirmation to raise another request */
  onDismissConfirmation?: () => void
}
