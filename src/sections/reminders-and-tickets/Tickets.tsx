import data from '@/../product/sections/reminders-and-tickets/data.json'
import type { Ticket } from '@/../product/sections/reminders-and-tickets/types'
import { Tickets } from './components/Tickets'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

export default function TicketsPreview() {
  const isLoading = usePreviewLoading()
  return (
    <Tickets
      isLoading={isLoading}
      tickets={data.tickets as Ticket[]}
      vehicle={data.vehicle}
      onOpenTicket={(id) => console.log('Open ticket:', id)}
      onGetHelp={() => console.log('Get help')}
    />
  )
}
