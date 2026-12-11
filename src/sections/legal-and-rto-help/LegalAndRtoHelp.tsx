import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import data from '@/../product/sections/legal-and-rto-help/data.json'
import type { LegalAndRtoHelpProps, Ticket } from '@/../product/sections/legal-and-rto-help/types'
import { LegalAndRtoHelp } from './components/LegalAndRtoHelp'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

const tickets = data.tickets as Ticket[]
const ticketOfType = (type: Ticket['type']) => tickets.find((t) => t.type === type) ?? null

export default function LegalAndRtoHelpPreview() {
  const isLoading = usePreviewLoading()
  // ?tab=rto opens the RTO tab, e.g. from Home's "Get RTO help"
  const location = useLocation()
  const initialTab = new URLSearchParams(location.search).get('tab') === 'rto' ? 'rto' : 'legal'
  const [confirmation, setConfirmation] = useState<Ticket | null>(null)
  const [onsiteUsed, setOnsiteUsed] = useState(data.onsiteUsage.used)

  return (
    <LegalAndRtoHelp
      isLoading={isLoading}
      key={initialTab}
      initialTab={initialTab}
      plan={data.plan as LegalAndRtoHelpProps['plan']}
      user={data.user}
      vehicle={data.vehicle}
      onsiteUsage={{ ...(data.onsiteUsage as LegalAndRtoHelpProps['onsiteUsage']), used: onsiteUsed }}
      caseTypes={data.caseTypes as LegalAndRtoHelpProps['caseTypes']}
      incidentStates={data.incidentStates}
      authorities={data.authorities}
      rtoServices={data.rtoServices as LegalAndRtoHelpProps['rtoServices']}
      confirmation={confirmation}
      onCallNow={() => console.log('Call now tapped')}
      onRequestCallBack={(request) => {
        console.log('Request call back:', request)
        setConfirmation(ticketOfType('callBack'))
      }}
      onRequestOnsite={(request) => {
        console.log('Request on-site lawyer:', request)
        setOnsiteUsed((u) => Math.min(u + 1, data.onsiteUsage.limit))
        setConfirmation(ticketOfType('onsite'))
      }}
      onRequestRtoGuidance={(request) => {
        console.log('Request RTO guidance:', request)
        setConfirmation(ticketOfType('rtoGuidance'))
      }}
      onViewTickets={() => console.log('Open My tickets')}
      onDismissConfirmation={() => setConfirmation(null)}
    />
  )
}
