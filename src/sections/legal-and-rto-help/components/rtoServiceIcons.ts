import type { LucideIcon } from 'lucide-react'
import {
  CalendarClock,
  CircleHelp,
  ClipboardCheck,
  FileSearch,
  IdCard,
  Leaf,
  RefreshCw,
  Repeat,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  'rc-renewal': RefreshCw,
  'rc-retrieval': FileSearch,
  'dl-retrieval': IdCard,
  'dl-renewal': CalendarClock,
  'fitness-retrieval': ClipboardCheck,
  'fitness-renewal': Wrench,
  'ownership-transfer': Repeat,
  'number-update': Smartphone,
  'puc-renewal': Leaf,
  'insurance-renewal': ShieldCheck,
}

/** Icon for an RTO service; unknown services fall back to a help icon */
export const rtoServiceIcon = (id: string): LucideIcon => icons[id] ?? CircleHelp

const tones: Record<string, string> = {
  'rc-renewal': 'bg-sky-50 text-sky-600',
  'rc-retrieval': 'bg-indigo-50 text-indigo-600',
  'dl-retrieval': 'bg-violet-50 text-violet-600',
  'dl-renewal': 'bg-fuchsia-50 text-fuchsia-600',
  'fitness-retrieval': 'bg-teal-50 text-teal-600',
  'fitness-renewal': 'bg-orange-50 text-orange-600',
  'ownership-transfer': 'bg-amber-50 text-amber-600',
  'number-update': 'bg-cyan-50 text-cyan-600',
  'puc-renewal': 'bg-lime-50 text-lime-600',
  'insurance-renewal': 'bg-blue-50 text-blue-600',
}

/** Tile and icon colour for an RTO service; unknown services are slate */
export const rtoServiceTone = (id: string): string => tones[id] ?? 'bg-slate-100 text-slate-600'
