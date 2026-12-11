import { PhoneCall } from 'lucide-react'
import heroImage from '../assets/emergency-hero.webp'

interface EmergencyCardProps {
  assistNumber: string
  onCallNow?: () => void
}

export function EmergencyCard({ assistNumber, onCallNow }: EmergencyCardProps) {
  const tel = `tel:${assistNumber.replace(/[^\d+]/g, '')}`
  return (
    <section
      aria-labelledby="emergency-heading"
      className="relative overflow-hidden rounded-2xl bg-slate-900 p-5 text-white sm:py-8 shadow-[0_1px_2px_rgba(15,23,42,0.05),0_6px_16px_-4px_rgba(15,23,42,0.1)] sm:p-6 dark:bg-slate-900"
    >
      {/* Hero photo, anchored right so India Gate stays in view; the scrim keeps the text legible */}
      <img
        src={heroImage}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/85 to-slate-950/75 sm:bg-gradient-to-r sm:from-slate-950/95 sm:via-slate-950/80 sm:to-slate-950/45" />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="relative mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40 motion-reduce:hidden" />
            <PhoneCall className="relative h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-medium text-emerald-300">
              Lawyers available now · 24x7
            </p>
            <h2 id="emergency-heading" className="mt-1 text-lg leading-snug font-semibold sm:text-xl">
              Stopped, detained or in an accident?
            </h2>
            <p className="mt-1 text-sm text-slate-200">Talk to a LOTS247 lawyer right away. Free under your plan.</p>
          </div>
        </div>

        <a
          href={tel}
          onClick={onCallNow}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-base font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:outline-none"
        >
          <PhoneCall className="h-[18px] w-[18px]" />
          Call a lawyer now
        </a>
      </div>
    </section>
  )
}
