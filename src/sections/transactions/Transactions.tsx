import { useLocation, useNavigate } from 'react-router-dom'
import data from '@/../product/sections/transactions/data.json'
import type { PlanCredit, Transaction } from '@/../product/sections/transactions/types'
import { Transactions } from './components/Transactions'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

export default function TransactionsPreview() {
  const isLoading = usePreviewLoading()
  const navigate = useNavigate()
  const fullscreen = useLocation().pathname.endsWith('/fullscreen')

  return (
    <Transactions
      isLoading={isLoading}
      transactions={data.transactions as Transaction[]}
      planCredits={data.planCredits as PlanCredit[]}
      planName={data.planName}
      vehicle={data.vehicle}
      onOpenTransaction={(id) => console.log('Open transaction:', id)}
      onOpenTicket={(id) => {
        console.log('Open ticket:', id)
        if (fullscreen) navigate('/sections/reminders-and-tickets/screen-designs/Tickets/fullscreen')
      }}
      onDownloadReceipt={(id) => console.log('Download receipt:', id)}
      onDownloadStatement={() => console.log('Download statement')}
      onOpenChallans={() => console.log('Open challans')}
    />
  )
}
