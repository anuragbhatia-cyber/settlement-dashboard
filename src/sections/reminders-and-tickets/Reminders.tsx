import { useState } from 'react'
import data from '@/../product/sections/reminders-and-tickets/data.json'
import type { Reminder } from '@/../product/sections/reminders-and-tickets/types'
import { Reminders } from './components/Reminders'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

export default function RemindersPreview() {
  const isLoading = usePreviewLoading()
  const [reminders, setReminders] = useState<Reminder[]>(data.reminders as Reminder[])
  const update = (id: string, patch: Partial<Reminder>) =>
    setReminders((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)))

  return (
    <Reminders
      isLoading={isLoading}
      vehicle={data.vehicle}
      reminders={reminders}
      today={data.today}
      onToggleReminder={(id, enabled) => {
        console.log('Toggle reminder:', id, enabled)
        update(id, { enabled })
      }}
      onChangeChannels={(id, channels) => {
        console.log('Change channels:', id, channels)
        update(id, { channels })
      }}
      onChangeTiming={(id, activeDays) => {
        console.log('Change timing:', id, activeDays)
        update(id, { activeDays })
      }}
    />
  )
}
