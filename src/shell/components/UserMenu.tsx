import { ChevronDown } from 'lucide-react'

export interface ShellUser {
  name: string
  mobile?: string
  policyNumber?: string
  avatarUrl?: string
}

interface UserMenuProps {
  user: ShellUser
  /** True while the Profile page is open */
  isActive?: boolean
  /** Opens the Profile page (account, policy, help and Log out) */
  onOpenProfile?: () => void
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

/** Shows only the last 4 digits, e.g. ••••• •3210 */
function maskMobile(mobile: string) {
  const digits = mobile.replace(/\D/g, '')
  return `••••• •${digits.slice(-4)}`
}

export function UserMenu({ user, isActive, onOpenProfile }: UserMenuProps) {
  return (
    <button
      type="button"
      onClick={onOpenProfile}
      aria-label="Open your profile"
      aria-current={isActive ? 'page' : undefined}
      className={`flex min-h-11 items-center gap-1.5 rounded-full border py-1 pr-2 pl-1 transition-colors sm:gap-2.5 sm:pr-3 ${
        isActive ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-slate-100 hover:bg-slate-200/70'
      }`}
    >
      {user.avatarUrl ? (
        <img src={user.avatarUrl} alt="" className="h-9 w-9 rounded-full object-cover" />
      ) : (
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
          {initials(user.name)}
        </span>
      )}
      <span className="hidden text-left sm:block">
        <span className="block text-sm leading-tight font-medium text-slate-900 dark:text-slate-100">{user.name}</span>
        {user.mobile && (
          <span className="block text-xs leading-tight text-slate-500 tabular-nums dark:text-slate-400">
            {maskMobile(user.mobile)}
          </span>
        )}
      </span>
      <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden />
    </button>
  )
}
