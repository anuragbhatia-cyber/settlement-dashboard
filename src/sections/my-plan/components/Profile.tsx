import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  BadgeCheck,
  ChevronRight,
  Clock3,
  FileText,
  LogOut,
  PhoneCall,
  ReceiptIndianRupee,
  Smartphone,
  UserRound,
} from 'lucide-react'
import type { ProfileProps } from '@/../product/sections/my-plan/types'
import { ProfileSkeleton } from './Skeleton'
import { formatDate, toneFor } from './planTone'
import coverHero from '../assets/cover-hero.webp'

// Typography: Poppins (heading and body) is applied by the app shell.

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

const cardClass = 'rounded-2xl border border-slate-200 bg-white'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 px-1 text-xs font-semibold tracking-wide text-slate-500 uppercase">{title}</h2>
      <div className={`${cardClass} divide-y divide-slate-100 overflow-hidden`}>{children}</div>
    </section>
  )
}

function Row({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: ReactNode }) {
  return (
    <div className="flex items-center gap-3.5 px-4 py-3.5 sm:px-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-slate-500">{label}</p>
        <div className="mt-0.5 text-sm font-medium text-slate-900">{value}</div>
      </div>
    </div>
  )
}

/** Tappable row that leads somewhere; renders as a link when href is given */
function LinkRow({
  icon: Icon,
  label,
  sub,
  href,
  onClick,
  action,
}: {
  icon: LucideIcon
  label: string
  sub?: string
  href?: string
  onClick?: () => void
  /** Shows a button-style call to action in place of the chevron */
  action?: { label: string; icon: LucideIcon }
}) {
  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-slate-900">{label}</span>
        {sub && <span className="mt-0.5 block text-xs text-slate-500 tabular-nums">{sub}</span>}
      </span>
      {action ? (
        <span className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 text-sm font-semibold text-slate-950 transition-colors group-hover:bg-emerald-400">
          <action.icon className="h-4 w-4" />
          {action.label}
        </span>
      ) : (
        <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
      )}
    </>
  )
  const className = 'group flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-slate-50 sm:px-5'
  return href ? (
    <a href={href} onClick={onClick} className={className}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  )
}

function ProfileContent({
  user,
  subscriptions,
  termsUrl,
  privacyUrl,
  onOpenPlan,
  onOpenTransactions,
  onCallNow,
  onLogout,
}: ProfileProps) {
  const verified = subscriptions.every((s) => s.policy.verificationState === 'verified')
  const assistNumber = subscriptions[0]?.plan.assistNumber ?? ''
  const tel = `tel:${assistNumber.replace(/[^\d+]/g, '')}`

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
      {/* Identity */}
      <div className={`${cardClass} flex items-center gap-4 p-5 sm:p-6`}>
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xl font-semibold text-emerald-800">
          {initials(user.name)}
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">{user.name}</h1>
          <p className="mt-0.5 text-sm text-slate-500 tabular-nums">+91 {user.mobile}</p>
          <span
            className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              verified ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}
          >
            {verified ? <BadgeCheck className="h-3.5 w-3.5" /> : <Clock3 className="h-3.5 w-3.5" />}
            {verified ? 'Policy verified' : 'Verifying policy'}
          </span>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          {/* One "Your plans" heading, then a card per plan stacked in the left column */}
          <section>
            <h2 className="mb-2 px-1 text-xs font-semibold tracking-wide text-slate-500 uppercase">Your plans</h2>
            <div className="grid gap-3">
              {subscriptions.map((s) => {
                const tone = toneFor(s.plan.name)
                return (
                  // Same look as Home's cover card: road photo under a plan-coloured overlay
                  <div key={s.id} className="relative overflow-hidden rounded-2xl bg-slate-900 px-4 py-4 text-white sm:px-5">
                    <img src={coverHero} alt="" className="absolute inset-0 h-full w-full object-cover object-[75%_80%]" />
                    <div className={`absolute inset-0 bg-gradient-to-r ${tone.overlay}`} aria-hidden />
                    <div className="relative flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className={`text-[11px] font-medium tracking-[0.14em] uppercase tabular-nums ${tone.label}`}>
                          {s.vehicle.registrationNo}
                        </p>
                        <h3 className="mt-0.5 truncate text-lg leading-tight font-semibold">{s.plan.name}</h3>
                        <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${s.policy.status === 'active' ? tone.dot : 'bg-white/50'}`}
                          />
                          {s.policy.status === 'active' ? 'Active' : 'Expired'} · Valid till {formatDate(s.policy.endDate)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenPlan?.(s.id)}
                        className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold shadow-sm transition-colors ${tone.button}`}
                      >
                        View my plan
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Account and Help stacked in the right column */}
          <div className="grid gap-6">
            <Section title="Account">
              <Row icon={UserRound} label="Name" value={user.name} />
              <Row
                icon={Smartphone}
                label="Mobile number"
                value={<span className="tabular-nums">+91 {user.mobile}</span>}
              />
              <LinkRow
                icon={ReceiptIndianRupee}
                label="Transactions"
                sub="Payments, refunds and plan credits"
                onClick={onOpenTransactions}
              />
              {/* Web only: log out sits inside Account; mobile keeps the full-width button at the bottom */}
              <button
                type="button"
                onClick={onLogout}
                className="hidden w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-red-50 sm:px-5 lg:flex"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <LogOut className="h-[18px] w-[18px]" />
                </span>
                <span className="text-sm font-semibold text-red-600">Log out</span>
              </button>
            </Section>
  
            <Section title="Help">
              <LinkRow
                icon={PhoneCall}
                label="Call 24x7 assistance"
                sub={assistNumber}
                href={tel}
                onClick={onCallNow}
                action={{ label: 'Click to call', icon: PhoneCall }}
              />
              {termsUrl && <LinkRow icon={FileText} label="Terms of use" href={termsUrl} />}
              {privacyUrl && <LinkRow icon={FileText} label="Privacy policy" href={privacyUrl} />}
            </Section>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="flex h-12 w-full items-center justify-center lg:hidden gap-2 rounded-xl border border-red-200 bg-white text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </div>
  )
}

/** Shows a skeleton of this screen while its data loads */
export function Profile(props: ProfileProps) {
  return props.isLoading ? <ProfileSkeleton /> : <ProfileContent {...props} />
}
