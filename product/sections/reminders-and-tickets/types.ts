// =============================================================================
// Data Types
// =============================================================================

export interface Vehicle {
  registrationNo: string
  makeModel: string
}

/** Everything the My vehicle page shows about the policy's vehicle */
export interface VehicleProfile {
  registrationNo: string
  make: string
  model: string
  /** Photo or render of the vehicle; a car illustration is shown when missing */
  imageUrl?: string | null
  rc: {
    status: 'active' | 'expired' | 'blacklisted'
    ownerName: string
    registeredOn: string
    validTill: string
    rto: string
    vehicleClass: string
    fuel: string
    /** Masked, e.g. MA3•••••••••45678 */
    chassisNo: string
    engineNo: string
  }
  insurance: {
    insurer: string
    policyNumber: string
    validFrom: string
    validTill: string
  }
  pucc: {
    certificateNo: string
    validTill: string
  }
  challans: {
    pendingCount: number
    pendingAmount: number
  }
}

export type ReminderChannel = 'sms' | 'whatsapp'

export interface ReminderStep {
  /** Days before expiry this reminder is sent: 30, 7 or 1 */
  daysBefore: number
  /** Date it is (or was) sent (ISO) */
  date: string
  sent: boolean
}

export interface Reminder {
  id: string
  kind: 'pucc' | 'insurance'
  documentName: string
  /** Expiry date (ISO) */
  expiry: string
  enabled: boolean
  channels: ReminderChannel[]
  schedule: ReminderStep[]
  /** Which steps of the schedule are on, as days before expiry; all of them when absent */
  activeDays?: number[]
}

export type TicketStatus = 'open' | 'inProgress' | 'closed'

export interface TimelineEvent {
  id: string
  at: string
  /** A status change or a note from an agent or lawyer */
  kind: 'status' | 'note'
  status?: TicketStatus
  text: string
  /** Who made the change or note, e.g. "Adv. Priya Sharma" */
  by?: string
}

export interface Ticket {
  id: string
  /** Human-readable ID, e.g. LT-1041 */
  ticketId: string
  type: 'callBack' | 'onsite' | 'rtoGuidance' | 'challanResolution' | 'phone'
  /** Where the ticket was raised */
  channel: 'portal' | 'phone'
  title: string
  detail: string
  status: TicketStatus
  createdAt: string
  updatedAt: string
  timeline: TimelineEvent[]
}

export type NotificationKind = 'ticket' | 'challan' | 'reminder' | 'plan'

export interface AppNotification {
  id: string
  kind: NotificationKind
  title: string
  body: string
  /** ISO date-time, IST */
  createdAt: string
  read: boolean
  /** Link text, e.g. "View ticket" or "Pay now"; the page it opens depends on the kind */
  actionLabel?: string
  /** The ticket a ticket notification is about */
  ticketId?: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface RemindersProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  vehicle: Vehicle
  reminders: Reminder[]
  /** Date used to work out days left (ISO); defaults to the current date */
  today?: string
  /** Called when the user turns a reminder on or off */
  onToggleReminder?: (reminderId: string, enabled: boolean) => void
  /** Called when the user changes SMS/WhatsApp; at least one channel is always passed */
  onChangeChannels?: (reminderId: string, channels: ReminderChannel[]) => void
  /** Called when the user changes when to be reminded, with the days before expiry that stay on */
  onChangeTiming?: (reminderId: string, activeDays: number[]) => void
}

export interface TicketsProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  /** Every ticket, raised in the portal or by phone */
  tickets: Ticket[]
  /** The policy's vehicle, shown on a ticket's page */
  vehicle?: Vehicle
  /** Ticket to open on arrival, e.g. after a new request */
  initialTicketId?: string
  /** Called when the user opens a ticket's detail */
  onOpenTicket?: (ticketId: string) => void
  /** Called from the empty state's "Get help" button */
  onGetHelp?: () => void
}

export interface MyVehicleProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  /** The user's vehicles; arrows on the hero switch between them */
  vehicles: VehicleProfile[]
  /** Vehicle shown first; defaults to the first */
  initialRegistrationNo?: string
  /** Called when the user switches vehicle */
  onChangeVehicle?: (registrationNo: string) => void
  /** Date used for expiry status (ISO); defaults to the current date */
  today?: string
  /** Opens Challans, from the pending challans alert */
  onOpenChallans?: () => void
  /** Opens Reminders, from the PUC and insurance alerts */
  onOpenReminders?: () => void
}

export interface NotificationsProps {
  /** Shows a skeleton of the screen while its data loads */
  isLoading?: boolean
  /** Newest first */
  notifications: AppNotification[]
  /** Date used to group into Today, Yesterday and Earlier (ISO); defaults to the current date */
  today?: string
  /** Called when the user taps a notification; it is marked read */
  onOpenNotification?: (notificationId: string) => void
  /** Called from "Mark all as read" */
  onMarkAllRead?: () => void
  /** Phone back arrow; returns to where the bell was tapped */
  onBack?: () => void
  /** Opens Reminders, from the alerts card */
  onOpenReminders?: () => void
}
