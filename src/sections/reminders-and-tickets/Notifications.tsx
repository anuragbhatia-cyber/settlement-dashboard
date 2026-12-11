import { useLocation, useNavigate } from 'react-router-dom'
import data from '@/../product/sections/reminders-and-tickets/data.json'
import type { AppNotification } from '@/../product/sections/reminders-and-tickets/types'
import { Notifications } from './components/Notifications'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

const screen = (section: string, name: string) => `/sections/${section}/screen-designs/${name}/fullscreen`

export default function NotificationsPreview() {
  const isLoading = usePreviewLoading()
  const navigate = useNavigate()
  const fullscreen = useLocation().pathname.endsWith('/fullscreen')
  const notifications = data.notifications as AppNotification[]

  // In fullscreen, a tapped notification opens the screen it is about
  const targets: Record<AppNotification['kind'], string> = {
    ticket: screen('reminders-and-tickets', 'Tickets'),
    challan: screen('challans', 'Challans'),
    reminder: screen('reminders-and-tickets', 'Reminders'),
    plan: screen('my-plan', 'MyPlan'),
  }

  return (
    <Notifications
      isLoading={isLoading}
      notifications={notifications}
      today={data.today}
      onOpenNotification={(id) => {
        console.log('Open notification:', id)
        const n = notifications.find((x) => x.id === id)
        if (fullscreen && n) navigate(targets[n.kind])
      }}
      onMarkAllRead={() => console.log('Mark all as read')}
      onBack={() => {
        console.log('Back')
        if (fullscreen) navigate(screen('home', 'Home'))
      }}
      onOpenReminders={() => {
        console.log('Open reminders')
        if (fullscreen) navigate(targets.reminder)
      }}
    />
  )
}
