import { useState } from 'react'
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Bell, Car, ChevronLeft, FileWarning, House, ReceiptIndianRupee, Scale, Settings, Ticket } from 'lucide-react'

export interface NavigationItem {
  label: string
  href: string
  isActive?: boolean
  icon?: LucideIcon
}

interface MainNavProps {
  items: NavigationItem[]
  /** sidebar: md+ left rail; bottom: floating tab bar on phones */
  variant: 'sidebar' | 'bottom'
  /** Full logo, shown at the top of the sidebar; the sidebar is always dark, so pass a light-on-dark logo */
  logo?: ReactNode
  /** Compact logo, shown when the sidebar is collapsed */
  compactLogo?: ReactNode
  /** Shows Settings pinned to the bottom of the sidebar */
  settingsActive?: boolean
  onOpenSettings?: () => void
  onNavigate?: (href: string) => void
}

/** Picks an icon from the label when the item does not supply one */
function iconFor(item: NavigationItem): LucideIcon {
  if (item.icon) return item.icon
  const label = item.label.toLowerCase()
  if (label.includes('vehicle')) return Car
  if (label.includes('legal') || label.includes('rto')) return Scale
  if (label.includes('challan')) return FileWarning
  if (label.includes('reminder')) return Bell
  if (label.includes('ticket')) return Ticket
  if (label.includes('transaction')) return ReceiptIndianRupee
  return House
}

function SidebarItem({
  label,
  icon: Icon,
  isActive,
  collapsed,
  onClick,
}: {
  label: string
  icon: LucideIcon
  isActive?: boolean
  collapsed: boolean
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={collapsed ? label : undefined}
      aria-label={collapsed ? label : undefined}
      aria-current={isActive ? 'page' : undefined}
      className={`flex h-12 w-full items-center gap-3.5 rounded-xl text-left text-[15px] font-medium transition-colors ${
        collapsed ? 'justify-center px-0' : 'px-4'
      } ${isActive ? 'bg-emerald-500/10 text-emerald-400' : 'text-stone-400 hover:bg-white/5 hover:text-stone-100'}`}
    >
      <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
      {!collapsed && <span className="truncate">{label}</span>}
    </button>
  )
}

export function MainNav({
  items,
  variant,
  logo,
  compactLogo,
  settingsActive,
  onOpenSettings,
  onNavigate,
}: MainNavProps) {
  const [collapsed, setCollapsed] = useState(false)

  if (variant === 'sidebar') {
    // Desktop and tablet: full-height sidebar with logo, nav and settings
    return (
      <aside
        className={`relative hidden shrink-0 flex-col border-r border-stone-800 bg-stone-900 transition-[width] duration-200 md:sticky md:top-0 md:flex md:h-screen ${
          collapsed ? 'md:w-20' : 'md:w-56 lg:w-64'
        }`}
      >
        <div
          className={`flex h-16 shrink-0 items-center border-b border-stone-800 ${
            collapsed ? 'justify-center px-2' : 'px-6'
          }`}
        >
          {collapsed ? (compactLogo ?? logo) : logo}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="absolute top-[88px] -right-3.5 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-stone-700 bg-stone-900 text-stone-400 shadow-sm transition-colors hover:text-stone-100"
        >
          <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </button>

        <nav aria-label="Main" className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 py-5 lg:px-4">
          {items.map((item) => (
            <SidebarItem
              key={item.href}
              label={item.label}
              icon={iconFor(item)}
              isActive={item.isActive}
              collapsed={collapsed}
              onClick={() => onNavigate?.(item.href)}
            />
          ))}
        </nav>

        {onOpenSettings && (
          <div className="shrink-0 border-t border-stone-800 px-3 py-4 lg:px-4">
            <SidebarItem
              label="Settings"
              icon={Settings}
              isActive={settingsActive}
              collapsed={collapsed}
              onClick={onOpenSettings}
            />
          </div>
        )}
      </aside>
    )
  }

  // Phones: bottom tab bar docked to the screen edge
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white shadow-[0_-4px_16px_-4px_rgba(15,23,42,0.12)] md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((item) => {
          const Icon = iconFor(item)
          return (
            <li key={item.href}>
              <button
                type="button"
                onClick={() => onNavigate?.(item.href)}
                aria-current={item.isActive ? 'page' : undefined}
                className={`relative flex h-[76px] w-full flex-col items-center justify-center gap-1.5 pb-1 text-xs font-normal transition-colors ${
                  item.isActive ? 'text-emerald-700' : 'text-slate-900 hover:text-slate-700'
                }`}
              >
                {/* Active marker along the top edge */}
                {item.isActive && (
                  <span className="absolute top-0 left-1/2 h-[3px] w-12 -translate-x-1/2 rounded-b-full bg-emerald-600" />
                )}
                <Icon
                  className="h-7 w-7"
                  strokeWidth={item.isActive ? 2 : 1.75}
                  fill={item.isActive ? 'currentColor' : 'none'}
                  fillOpacity={item.isActive ? 0.15 : 0}
                />
                {item.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
