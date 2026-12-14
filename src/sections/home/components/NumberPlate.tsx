import { plateText } from './format'
import indEmblem from '../assets/ind-emblem.webp'

/** Indian HSRP-style plate: silver rim, black inset border, condensed lettering */
export function NumberPlate({ registrationNo }: { registrationNo: string }) {
  return (
    <div
      role="img"
      aria-label={`Number plate ${registrationNo}`}
      className="shrink-0 rounded-[8px] bg-gradient-to-b from-slate-100 to-slate-300 p-[2px] shadow-[0_1px_3px_rgba(15,23,42,0.25)] lg:rounded-[10px]"
    >
      <div className="flex items-center gap-1.5 rounded-[6px] border-2 border-slate-950 bg-gradient-to-b from-white via-slate-50 to-slate-200 py-0.5 pr-2.5 pl-1 lg:gap-2 lg:rounded-[8px] lg:py-1 lg:pr-3.5 lg:pl-1.5">
        <img src={indEmblem} alt="" className="h-6 w-auto shrink-0 lg:h-8" />
        <span className="font-['Roboto_Condensed'] text-lg leading-none lg:text-2xl font-bold tracking-[0.06em] whitespace-nowrap text-slate-950">
          {plateText(registrationNo)}
        </span>
      </div>
    </div>
  )
}
