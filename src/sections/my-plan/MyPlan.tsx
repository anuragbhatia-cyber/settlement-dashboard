import { useLocation, useNavigate } from 'react-router-dom'
import data from '@/../product/sections/my-plan/data.json'
import type { BucketId, MyPlanProps } from '@/../product/sections/my-plan/types'
import { MyPlan } from './components/MyPlan'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

// Screen design each service opens in the fullscreen preview (same targets as the sidebar)
const serviceScreens: Record<BucketId, string> = {
  A: '/sections/legal-and-rto-help/screen-designs/LegalAndRtoHelp/fullscreen',
  B: '/sections/challans/screen-designs/Challans/fullscreen',
  C: '/sections/legal-and-rto-help/screen-designs/LegalAndRtoHelp/fullscreen?tab=rto',
  D: '/sections/reminders-and-tickets/screen-designs/Reminders/fullscreen',
}

export default function MyPlanPreview() {
  const isLoading = usePreviewLoading()
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <MyPlan
      isLoading={isLoading}
      insurer={data.insurer}
      subscriptions={data.subscriptions as MyPlanProps['subscriptions']}
      user={data.user}
      notCovered={data.notCovered}
      today={data.today}
      onOpenService={(id) => {
        console.log('Open service:', id)
        if (location.pathname.endsWith('/fullscreen')) navigate(serviceScreens[id])
      }}
      onDownloadPolicy={() => console.log('Download policy')}
      onCallNow={() => console.log('Call now')}
      onSwitchSubscription={(id) => console.log('Switch plan:', id)}
    />
  )
}
