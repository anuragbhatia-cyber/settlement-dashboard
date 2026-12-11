import { useLocation, useNavigate } from 'react-router-dom'
import data from '@/../product/sections/my-plan/data.json'
import type { ProfileProps } from '@/../product/sections/my-plan/types'
import { Profile } from './components/Profile'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

export default function ProfilePreview() {
  const isLoading = usePreviewLoading()
  const navigate = useNavigate()
  const location = useLocation()
  const fullscreen = location.pathname.endsWith('/fullscreen')

  return (
    <Profile
      isLoading={isLoading}
      user={data.user}
      insurer={data.insurer}
      subscriptions={data.subscriptions as ProfileProps['subscriptions']}
      termsUrl="#terms"
      privacyUrl="#privacy"
      onOpenPlan={(id) => {
        console.log('Open my plan:', id)
        if (fullscreen) navigate('/sections/my-plan/screen-designs/MyPlan/fullscreen')
      }}
      onOpenTransactions={() => {
        console.log('Open transactions')
        if (fullscreen) navigate('/sections/transactions/screen-designs/Transactions/fullscreen')
      }}
      onCallNow={() => console.log('Call now')}
      onLogout={() => {
        console.log('Log out')
        // Logging out returns to sign-in
        if (fullscreen) navigate('/shell/design/fullscreen')
      }}
    />
  )
}
