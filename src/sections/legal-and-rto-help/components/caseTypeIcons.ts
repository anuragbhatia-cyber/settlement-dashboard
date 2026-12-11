import type { LucideIcon } from 'lucide-react'
import { Ban, CarFront, CircleHelp, ClipboardList, Gavel, KeyRound, ShieldAlert, Siren, Truck } from 'lucide-react'
import type { CaseTypeId } from '@/../product/sections/legal-and-rto-help/types'

export const caseTypeIcons: Record<CaseTypeId, LucideIcon> = {
  theft: ShieldAlert,
  detention: Siren,
  bail: Gavel,
  accident: CarFront,
  fir: ClipboardList,
  superdari: KeyRound,
  impounding: Ban,
  'eway-bill': Truck,
  others: CircleHelp,
}

/** Tile and icon colour for each case type */
export const caseTypeTones: Record<CaseTypeId, string> = {
  theft: 'bg-red-50 text-red-600',
  detention: 'bg-orange-50 text-orange-600',
  bail: 'bg-indigo-50 text-indigo-600',
  accident: 'bg-rose-50 text-rose-600',
  fir: 'bg-sky-50 text-sky-600',
  superdari: 'bg-amber-50 text-amber-600',
  impounding: 'bg-violet-50 text-violet-600',
  'eway-bill': 'bg-teal-50 text-teal-600',
  others: 'bg-slate-100 text-slate-600',
}
