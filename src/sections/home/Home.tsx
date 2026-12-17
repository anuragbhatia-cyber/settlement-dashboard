import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import data from '@/../product/sections/home/data.json'
import type { HomeProps } from '@/../product/sections/home/types'
import { Home } from './components/Home'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

// Screen designs each Home link opens in the fullscreen preview (same targets as the sidebar)
const screens = {
  legal: '/sections/legal-and-rto-help/screen-designs/LegalAndRtoHelp/fullscreen',
  rto: '/sections/legal-and-rto-help/screen-designs/LegalAndRtoHelp/fullscreen?tab=rto',
  challans: '/sections/challans/screen-designs/Challans/fullscreen',
  reminders: '/sections/reminders-and-tickets/screen-designs/Reminders/fullscreen',
  plan: '/sections/my-plan/screen-designs/MyPlan/fullscreen',
  tickets: '/sections/reminders-and-tickets/screen-designs/Tickets/fullscreen',
  vehicleAlerts: '/sections/reminders-and-tickets/screen-designs/MyVehicle/fullscreen',
}

export default function HomePreview() {
  const isLoading = usePreviewLoading()
  const navigate = useNavigate()
  const location = useLocation()
  // ?vehicle=none: the user signed in with a policy number and has no vehicle on file yet
  const params = new URLSearchParams(location.search)
  const withoutVehicle = params.get('vehicle') === 'none'
  // ?plan=none: no plan is linked to the mobile number yet, so the cover card asks for one
  const withoutPlan = params.get('plan') === 'none'
  // Vehicle numbers added on this screen, by subscription; RC details reuse the sample vehicle
  const [addedVehicles, setAddedVehicles] = useState<Record<string, string>>({})
  const subscriptions = (data.subscriptions as HomeProps['subscriptions']).map((s) =>
    !withoutVehicle || !s.vehicle
      ? s
      : addedVehicles[s.id]
        ? { ...s, vehicle: { ...s.vehicle, registrationNo: addedVehicles[s.id] } }
        : { ...s, vehicle: null },
  )

  // Only navigate in the fullscreen preview; the embedded preview just logs
  const open = (screen: keyof typeof screens) => {
    console.log('Open', screen)
    if (location.pathname.endsWith('/fullscreen')) navigate(screens[screen])
  }

  return (
    <Home
      isLoading={isLoading}
      subscriptions={subscriptions}
      user={data.user as HomeProps['user']}
      insurer={data.insurer}
      onSwitchSubscription={(id) => console.log('Switch plan:', id)}
      today="2026-12-08"
      onDownloadPolicy={() => console.log('Download policy')}
      onViewPlanDetails={() => open('plan')}
      hasPlan={!withoutPlan}
      insuranceProviders={data.insuranceProviders}
      onAddPlan={(details) => console.log('Add plan:', details)}
      onAddVehicle={(id, registrationNo) => setAddedVehicles((prev) => ({ ...prev, [id]: registrationNo }))}
      onCallNow={() => console.log('Call now tapped')}
      onOpenLegalHelp={() => open('legal')}
      onOpenChallans={() => open('challans')}
      onOpenRtoHelp={() => open('rto')}
      onOpenReminders={() => open('reminders')}
      onOpenTickets={() => open('tickets')}
      onOpenVehicleAlerts={() => open('vehicleAlerts')}
    />
  )
}
