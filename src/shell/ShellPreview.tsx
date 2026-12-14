import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import data from '@/../product/sections/home/data.json'
import { AppShell, LoginFlow } from './components'
import type { LoginStep, NavigationItem } from './components'

type BucketId = 'A' | 'B' | 'C' | 'D'

/** Preview-only: signing in with this number finds no policy, so the flow asks for the policy number */
const NO_POLICY_MOBILE = '9876543210'
const RESEND_COOLDOWN_SECONDS = 30

const allNavItems: Array<NavigationItem & { buckets?: BucketId[] }> = [
  { label: 'Home', href: '/home' },
  { label: 'My vehicle', href: '/my-vehicle' },
  { label: 'Legal & RTO help', href: '/legal-rto-help', buckets: ['A', 'C'] },
  { label: 'Challans', href: '/challans', buckets: ['B'] },
  { label: 'Reminders', href: '/reminders', buckets: ['D'] },
  { label: 'My tickets', href: '/tickets' },
  { label: 'Transactions', href: '/transactions' },
]

const pageTitles: Record<string, string> = {
  '/home': 'Home',
  '/my-vehicle': 'My vehicle',
  '/legal-rto-help': 'Legal & RTO help',
  '/challans': 'Challans',
  '/reminders': 'Reminders',
  '/tickets': 'My tickets',
  '/transactions': 'Transactions',
  '/my-plan': 'My plan',
  '/profile': 'Profile',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
}

export default function ShellPreview() {
  const navigate = useNavigate()
  const location = useLocation()
  const [view, setView] = useState<'app' | 'login'>('login')
  const [loginStep, setLoginStep] = useState<LoginStep>('mobile')
  const [matchingStage, setMatchingStage] = useState<'policy' | 'rc'>('policy')
  const buckets = data.subscriptions[0].plan.includedBuckets as BucketId[]
  const matched = true
  // The number typed on the first step; the demo number below has no policy on it
  const [mobile, setMobile] = useState('9876543210')
  const [activeHref, setActiveHref] = useState('/home')
  const [resendCooldown, setResendCooldown] = useState(RESEND_COOLDOWN_SECONDS)

  // Resend unlocks once the countdown on the OTP step reaches zero
  useEffect(() => {
    if (loginStep !== 'otp' || resendCooldown <= 0) return
    const id = setTimeout(() => setResendCooldown((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [loginStep, resendCooldown])

  const navigationItems = allNavItems
    .filter((item) => !item.buckets || item.buckets.some((b) => buckets.includes(b)))
    .map(({ label, href }) => ({ label, href, isActive: href === activeHref }))

  // A page the plan excludes falls back to Home
  const currentHref =
    ['/my-plan', '/settings', '/profile', '/notifications'].includes(activeHref) || navigationItems.some((i) => i.href === activeHref) ? activeHref : '/home'

  // Simulates the server: match the policy, fetch RC, then welcome.
  // No policy is found for NO_POLICY_MOBILE: ask for the policy number instead
  const runMatching = () => {
    setLoginStep('matching')
    setMatchingStage('policy')
    if (!matched || mobile === NO_POLICY_MOBILE) {
      setTimeout(() => setLoginStep('policy'), 1400)
      return
    }
    setTimeout(() => setMatchingStage('rc'), 1400)
    setTimeout(() => setLoginStep('welcome'), 2800)
  }

  // withoutVehicle: signed in with a policy number, so Home asks for the vehicle number
  const goToDashboard = (withoutVehicle = false) => {
    // Fullscreen: land on the real Home screen design; otherwise show the shell placeholder
    if (location.pathname.endsWith('/fullscreen')) {
      // No policy was found for the number, so Home has no plan or vehicle yet
      navigate(`/sections/home/screen-designs/Home/fullscreen${withoutVehicle ? '?vehicle=none&plan=none' : ''}`)
      return
    }
    setActiveHref('/home')
    setView('app')
  }

  const welcome = {
    planName: matched ? data.subscriptions[0].plan.name : 'LOTS247 Drive Assistance',
    insurerName: matched ? data.insurer.name : undefined,
    registrationNo: data.subscriptions[0].vehicle.registrationNo,
    makeModel: data.subscriptions[0].vehicle.makeModel,
    provisional: !matched,
  }

  return (
    <div className="relative">
      {view === 'login' ? (
        <LoginFlow
          step={loginStep}
          mobile={`${mobile.slice(0, 5)} ${mobile.slice(5)}`}
          resendCooldownSeconds={resendCooldown}
          matchingStage={matchingStage}
          welcome={welcome}
          termsUrl="#terms"
          privacyUrl="#privacy"
          onSubmitMobile={(m) => {
            setMobile(m)
            setResendCooldown(RESEND_COOLDOWN_SECONDS)
            setLoginStep('otp')
          }}
          onSubmitOtp={runMatching}
          onChangeNumber={() => setLoginStep('mobile')}
          onResendOtp={() => setResendCooldown(RESEND_COOLDOWN_SECONDS)}
          onSubmitVehicle={runMatching}
          onSubmitPolicy={() => goToDashboard(true)}
          onContinue={() => goToDashboard()}
        />
      ) : (
        <AppShell
          navigationItems={navigationItems.map((i) => ({ ...i, isActive: i.href === currentHref }))}
          user={{
            name: 'Rohan Mehta',
            mobile: data.user.mobile,
            policyNumber: data.subscriptions[0].policy.policyNumber,
          }}
          onNavigate={setActiveHref}
          onOpenProfile={() => setActiveHref('/profile')}
          profileActive={currentHref === '/profile'}
          unreadNotifications={2}
          onOpenNotifications={() => setActiveHref('/notifications')}
          assistNumber={data.subscriptions[0].plan.assistNumber}
          onCallLawyer={() => console.log('Call a lawyer now')}
          onOpenSettings={() => setActiveHref('/settings')}
          settingsActive={currentHref === '/settings'}
        >
          <div className="mx-auto max-w-5xl px-4 py-6 sm:px-5 lg:px-6 lg:py-8">
            <h1 className="text-2xl font-semibold">{pageTitles[currentHref]}</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Section content renders here.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-24 rounded-xl border border-dashed border-slate-300 dark:border-slate-700"
                />
              ))}
            </div>
            <div className="mt-4 h-64 rounded-xl border border-dashed border-slate-300 dark:border-slate-700" />
          </div>
        </AppShell>
      )}
    </div>
  )
}

