import { useLocation, useNavigate } from 'react-router-dom'
import data from '@/../product/sections/reminders-and-tickets/data.json'
import type { VehicleProfile } from '@/../product/sections/reminders-and-tickets/types'
import { MyVehicle } from './components/MyVehicle'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

export default function MyVehiclePreview() {
  const isLoading = usePreviewLoading()
  const navigate = useNavigate()
  const location = useLocation()
  // Only the fullscreen preview moves between screen designs
  const go = (path: string) => location.pathname.endsWith('/fullscreen') && navigate(path)

  return (
    <MyVehicle
      isLoading={isLoading}
      vehicles={data.vehicleProfiles as VehicleProfile[]}
      onChangeVehicle={(reg) => console.log('Switch vehicle:', reg)}
      today={data.today}
      onOpenChallans={() => {
        console.log('Open challans')
        go('/sections/challans/screen-designs/Challans/fullscreen')
      }}
      onOpenReminders={() => {
        console.log('Open reminders')
        go('/sections/reminders-and-tickets/screen-designs/Reminders/fullscreen')
      }}
    />
  )
}
