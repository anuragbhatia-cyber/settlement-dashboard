import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Bell, Car, House, Phone, Scale, Ticket } from 'lucide-react'
import { MainNav } from './MainNav'
import type { NavigationItem } from './MainNav'
import { UserMenu } from './UserMenu'
import type { ShellUser } from './UserMenu'
import lots247Logo from '../assets/lots247-logo.png'
import lots247LogoLight from '../assets/lots247-logo-light.png'

export interface AppShellProps {
  children: ReactNode
  /** Only the pages the user's plan includes; the app filters these */
  navigationItems: NavigationItem[]
  user?: ShellUser
  onNavigate?: (href: string) => void
  /** Called when the user taps their avatar; opens the Profile page (which holds My plan and Log out) */
  onOpenProfile?: () => void
  /** True while the Profile page is open */
  profileActive?: boolean
  /** Unread notifications; shows a dot on the bell when above zero */
  unreadNotifications?: number
  /** Called from the bell in the header */
  onOpenNotifications?: () => void
  /** LOTS247 assist line; shows "Call a lawyer now" before the bell, which dials it */
  assistNumber?: string
  /** Called when the user taps "Call a lawyer now"; the button also opens the dialler via a tel: link */
  onCallLawyer?: () => void
  /** Shows Settings at the bottom of the sidebar */
  onOpenSettings?: () => void
  settingsActive?: boolean
}

/**
 * LOTS247 wordmark. On light surfaces it sits on a white chip in dark mode so the black lettering
 * stays legible; `onDark` uses the white-lettering version for always-dark surfaces like the sidebar.
 */
export function Lots247Logo({
  className = '',
  compact = false,
  large = false,
  onDark = false,
}: {
  className?: string
  compact?: boolean
  /** Bigger wordmark for brand panels, e.g. the login screen */
  large?: boolean
  onDark?: boolean
}) {
  return (
    <span
      className={`inline-flex items-center ${onDark ? '' : 'dark:rounded-md dark:bg-white dark:px-2 dark:py-1'} ${className}`}
    >
      <img
        src={onDark ? lots247LogoLight : lots247Logo}
        alt="LOTS247"
        className={compact ? 'h-auto w-11' : large ? 'h-9 w-auto sm:h-11' : 'h-6 w-auto sm:h-7'}
      />
    </span>
  )
}

/**
 * Phone tab bar: four tabs drawn from the nav items the plan allows.
 * A tab whose page the plan excludes is left out.
 */
const bottomTabs: Array<{ label: string; icon: LucideIcon; match: RegExp }> = [
  { label: 'Home', icon: House, match: /home/i },
  { label: 'Vehicles', icon: Car, match: /vehicle/i },
  { label: 'Tickets', icon: Ticket, match: /ticket/i },
  { label: 'Legal', icon: Scale, match: /legal/i },
]

function bottomTabsFrom(items: NavigationItem[]): NavigationItem[] {
  return bottomTabs.flatMap(({ label, icon, match }) => {
    const item = items.find((i) => match.test(i.label))
    return item ? [{ ...item, label, icon }] : []
  })
}

export function AppShell({
  children,
  navigationItems,
  user,
  onNavigate,
  onOpenProfile,
  profileActive,
  unreadNotifications = 0,
  onOpenNotifications,
  assistNumber,
  onCallLawyer,
  onOpenSettings,
  settingsActive,
}: AppShellProps) {
  // On phones the header (logo, bell, profile) shows on Home only; other pages start with their own title
  const onHome = navigationItems.some((i) => i.isActive && /home/i.test(i.label))

  return (
    <div className="flex min-h-screen bg-slate-100 font-['Poppins'] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <MainNav
        items={navigationItems}
        variant="sidebar"
        logo={<Lots247Logo onDark />}
        compactLogo={<Lots247Logo compact onDark />}
        settingsActive={settingsActive}
        onOpenSettings={onOpenSettings}
        onNavigate={onNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className={`sticky top-0 z-30 ${onHome ? 'flex' : 'hidden md:flex'} h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 md:justify-end dark:border-slate-800 dark:bg-slate-900`}
        >
          {/* On md+ the logo lives in the sidebar */}
          <Lots247Logo className="shrink-0 md:hidden" />
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            {assistNumber && (
              <a
                href={`tel:${assistNumber.replace(/[^\d+]/g, '')}`}
                onClick={onCallLawyer}
                aria-label="Call a lawyer now"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-700 px-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:px-4"
              >
                <Phone className="h-[18px] w-[18px]" />
                <span className="hidden sm:inline">Call a lawyer now</span>
              </a>
            )}
            <button
              type="button"
              onClick={onOpenNotifications}
              aria-label={unreadNotifications > 0 ? `Notifications, ${unreadNotifications} unread` : 'Notifications'}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 hover:text-slate-900"
            >
              <Bell className="h-[22px] w-[22px]" strokeWidth={1.75} />
              {unreadNotifications > 0 && (
                <span
                  className="absolute top-2 right-2.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-slate-100"
                  aria-hidden
                />
              )}
            </button>
            {user && <UserMenu user={user} isActive={profileActive} onOpenProfile={onOpenProfile} />}
          </div>
        </header>
        <main className="min-w-0 flex-1 pb-24 md:pb-0">{children}</main>
        <MainNav items={bottomTabsFrom(navigationItems)} variant="bottom" onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default AppShell
