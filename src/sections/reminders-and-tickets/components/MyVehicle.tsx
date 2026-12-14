import { useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight, BellRing, ChevronLeft, ChevronRight } from 'lucide-react'
import type { MyVehicleProps } from '@/../product/sections/reminders-and-tickets/types'
import rcArt from '../assets/service-rc.png'
import rtoArt from '../assets/service-rto.png'
import shieldArt from '../assets/service-reminders.png'
import indEmblem from '../assets/ind-emblem.webp'
import { daysBetween, formatDate, todayIso } from './format'
import { MyVehicleSkeleton } from './Skeleton'

// Typography: Poppins (heading and body) is applied by the app shell.

type Tab = 'alerts' | 'rc' | 'insurance' | 'pucc'

// Same illustrations as the Home shortcuts; Alerts keeps a bell
const tabs: Array<{ id: Tab; label: string; art?: string }> = [
  { id: 'alerts', label: 'Alerts' },
  { id: 'rc', label: 'RC details', art: rcArt },
  { id: 'insurance', label: 'Insurance', art: shieldArt },
  { id: 'pucc', label: 'PUC', art: rtoArt },
]

type Health = { label: string; chip: string }
const active: Health = { label: 'Active', chip: 'bg-emerald-600 text-white' }
const soon: Health = { label: 'Expiring soon', chip: 'bg-amber-500 text-white' }
const expired: Health = { label: 'Expired', chip: 'bg-red-600 text-white' }

/** Active, expiring within 30 days, or expired */
function healthOf(validTill: string, today: string): Health {
  const days = daysBetween(today, validTill)
  return days < 0 ? expired : days <= 30 ? soon : active
}

/** Splits DL01AB1234 into "DL 01 AB 1234" for the plate */
function plateText(reg: string) {
  const m = reg.match(/^([A-Z]{2})(\d{2})([A-Z]{1,3})(\d{4})$/)
  return m ? m.slice(1).join(' ') : reg
}

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`

function Chip({ health }: { health: Health }) {
  return <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${health.chip}`}>{health.label}</span>
}

function AlertRow({
  title,
  chip,
  detail,
  action,
  onAction,
}: {
  title: string
  chip: ReactNode
  detail: string
  action?: string
  onAction?: () => void
}) {
  return (
    <div className="flex items-start justify-between gap-3 px-4 py-4 sm:px-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-base font-semibold text-slate-900">{title}</p>
          {chip}
        </div>
        <p className="mt-1 text-sm text-slate-500">{detail}</p>
      </div>
      {action && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex shrink-0 items-center gap-1 pt-0.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
        >
          {action}
          <ArrowRight className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

function Detail({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 px-4 py-3.5 sm:px-5">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="text-right text-sm font-medium text-slate-900">{value}</dd>
    </div>
  )
}

const listClass = 'divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white'

function MyVehicleContent({
  vehicles,
  initialRegistrationNo,
  today = todayIso(),
  onChangeVehicle,
  onOpenChallans,
  onOpenReminders,
}: MyVehicleProps) {
  const [tab, setTab] = useState<Tab>('alerts')
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      vehicles.findIndex((v) => v.registrationNo === initialRegistrationNo),
    ),
  )
  const vehicle = vehicles[Math.min(index, vehicles.length - 1)]
  const switchTo = (i: number) => {
    setIndex(i)
    onChangeVehicle?.(vehicles[i].registrationNo)
  }
  const insuranceHealth = healthOf(vehicle.insurance.validTill, today)
  const puccHealth = healthOf(vehicle.pucc.validTill, today)
  const rcHealth = vehicle.rc.status === 'active' ? active : expired
  const { pendingCount, pendingAmount } = vehicle.challans

  return (
    <div className="mx-auto max-w-6xl pb-6 sm:px-5 sm:pt-6 lg:px-6 lg:pt-8">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-800 to-emerald-600 text-white sm:rounded-3xl">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[140%] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

        <div className="relative px-4 pt-4 sm:px-6">
          <h1 className="text-lg font-semibold">My vehicle</h1>
        </div>

        {/* Make and model on one line between rules */}
        <div className="relative mt-2 flex items-center justify-center gap-3 px-6">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/50" />
          <p className="min-w-0 truncate text-lg font-bold tracking-wide">
            <span className="font-medium text-emerald-100">{vehicle.make}</span> {vehicle.model}
          </p>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/50" />
        </div>

        {/* Number plate in the middle, with arrows to switch vehicle */}
        <div className="relative mx-auto mt-3 flex h-16 max-w-sm items-center justify-center">
          {vehicles.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => switchTo(index - 1)}
                disabled={index === 0}
                aria-label="Previous vehicle"
                className="absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25 disabled:opacity-30"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => switchTo(index + 1)}
                disabled={index === vehicles.length - 1}
                aria-label="Next vehicle"
                className="absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25 disabled:opacity-30"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <span
            role="img"
            aria-label={`Number plate ${vehicle.registrationNo}`}
            className="rounded-[8px] bg-gradient-to-b from-slate-100 to-slate-300 p-[2px] shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
          >
            <span className="flex items-center gap-2.5 rounded-[6px] border-2 border-slate-950 bg-gradient-to-b from-white to-slate-200 py-1.5 pr-4 pl-2">
              <img src={indEmblem} alt="" className="h-9 w-auto" />
              <span className="font-['Roboto_Condensed'] text-[28px] leading-none font-bold tracking-[0.06em] text-slate-950">
                {plateText(vehicle.registrationNo)}
              </span>
            </span>
          </span>
        </div>

        {/* Which vehicle of how many */}
        {vehicles.length > 1 && (
          <div
            className="relative mt-1 flex justify-center gap-1.5"
            aria-label={`Vehicle ${index + 1} of ${vehicles.length}`}
          >
            {vehicles.map((v, i) => (
              <button
                key={v.registrationNo}
                type="button"
                onClick={() => switchTo(i)}
                aria-label={`Show ${v.registrationNo}`}
                aria-current={i === index ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/40'}`}
              />
            ))}
          </div>
        )}

        {/* Round tabs */}
        <div role="tablist" aria-label="Vehicle details" className="relative mt-4 grid grid-cols-4 px-2 sm:px-6 lg:flex lg:justify-start lg:gap-10 lg:px-8">
          {tabs.map((t) => {
            const on = tab === t.id
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => setTab(t.id)}
                className="relative flex flex-col items-center gap-2 pb-4 lg:w-28"
              >
                <span
                  className={`flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white transition ${
                    on ? 'shadow-lg ring-2 ring-white ring-offset-2 ring-offset-emerald-700' : 'hover:scale-105'
                  }`}
                >
                  {t.art ? (
                    <img src={t.art} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <BellRing className="h-6 w-6 text-amber-500" />
                  )}
                </span>
                <span className={`text-sm ${on ? 'font-semibold text-white' : 'text-emerald-100'}`}>{t.label}</span>
                {on && <span className="absolute bottom-0 h-1 w-14 rounded-t-full bg-white" aria-hidden />}
              </button>
            )
          })}
        </div>
      </section>

      <div className="mt-5 px-4 sm:px-0">
        {tab === 'alerts' && (
          <>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Alerts</h2>
            <div className={`${listClass} mt-3`}>
              <AlertRow
                title="Insurance"
                chip={<Chip health={insuranceHealth} />}
                detail={`Expires on ${formatDate(vehicle.insurance.validTill)}`}
                action="View"
                onAction={() => setTab('insurance')}
              />
              <AlertRow
                title="Challans"
                chip={
                  pendingCount > 0 ? (
                    <span className="rounded-md bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
                      {pendingCount} pending
                    </span>
                  ) : (
                    <Chip health={{ label: 'None pending', chip: active.chip }} />
                  )
                }
                detail={pendingCount > 0 ? `${rupees(pendingAmount)} to pay` : 'No pending challans on this vehicle'}
                action={pendingCount > 0 ? 'Pay now' : undefined}
                onAction={onOpenChallans}
              />
              <AlertRow
                title="PUC certificate"
                chip={<Chip health={puccHealth} />}
                detail={`Expiring on ${formatDate(vehicle.pucc.validTill)}`}
                action="Reminders"
                onAction={onOpenReminders}
              />
              <AlertRow
                title="RC"
                chip={<Chip health={rcHealth} />}
                detail={`Valid till ${formatDate(vehicle.rc.validTill)}`}
                action="View"
                onAction={() => setTab('rc')}
              />
            </div>
          </>
        )}

        {tab === 'rc' && (
          <>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">RC details</h2>
              <Chip health={rcHealth} />
            </div>
            <dl className={`${listClass} mt-3`}>
              <Detail label="Owner" value={vehicle.rc.ownerName} />
              <Detail label="Registered on" value={formatDate(vehicle.rc.registeredOn)} />
              <Detail label="Valid till" value={formatDate(vehicle.rc.validTill)} />
              <Detail label="RTO" value={vehicle.rc.rto} />
              <Detail label="Vehicle class" value={vehicle.rc.vehicleClass} />
              <Detail label="Fuel" value={vehicle.rc.fuel} />
              <Detail label="Chassis number" value={<span className="tabular-nums">{vehicle.rc.chassisNo}</span>} />
              <Detail label="Engine number" value={<span className="tabular-nums">{vehicle.rc.engineNo}</span>} />
            </dl>
          </>
        )}

        {tab === 'insurance' && (
          <>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Insurance</h2>
              <Chip health={insuranceHealth} />
            </div>
            <dl className={`${listClass} mt-3`}>
              <Detail label="Insurer" value={vehicle.insurance.insurer} />
              <Detail
                label="Policy number"
                value={<span className="tabular-nums">{vehicle.insurance.policyNumber}</span>}
              />
              <Detail label="Valid from" value={formatDate(vehicle.insurance.validFrom)} />
              <Detail label="Valid till" value={formatDate(vehicle.insurance.validTill)} />
            </dl>
          </>
        )}

        {tab === 'pucc' && (
          <>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">PUC certificate</h2>
              <Chip health={puccHealth} />
            </div>
            <dl className={`${listClass} mt-3`}>
              <Detail
                label="Certificate number"
                value={<span className="tabular-nums">{vehicle.pucc.certificateNo}</span>}
              />
              <Detail label="Valid till" value={formatDate(vehicle.pucc.validTill)} />
            </dl>
            <button
              type="button"
              onClick={onOpenReminders}
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Manage PUC reminders
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}

      </div>
    </div>
  )
}

/** Shows a skeleton of this screen while its data loads */
export function MyVehicle(props: MyVehicleProps) {
  return props.isLoading ? <MyVehicleSkeleton /> : <MyVehicleContent {...props} />
}
