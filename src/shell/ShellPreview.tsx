import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import data from '@/../product/sections/home/data.json'
import { AppShell, LoginFlow } from './components'
import type { LoginStep, NavigationItem } from './components'

type BucketId = 'A' | 'B' | 'C' | 'D'

/** Preview-only: signing in with this number finds no policy, so the flow asks for the policy number */
const NO_POLICY_MOBILE = '9876543210'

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
  const [buckets, setBuckets] = useState<BucketId[]>(data.subscriptions[0].plan.includedBuckets as BucketId[])
  const [matched, setMatched] = useState(true)
  // The number typed on the first step; the demo number below has no policy on it
  const [mobile, setMobile] = useState('9876543210')
  const [activeHref, setActiveHref] = useState('/home')

  const navigationItems = allNavItems
    .filter((item) => !item.buckets || item.buckets.some((b) => buckets.includes(b)))
    .map(({ label, href }) => ({ label, href, isActive: href === activeHref }))

  // A page the plan excludes falls back to Home
  const currentHref =
    ['/my-plan', '/settings', '/profile', '/notifications'].includes(activeHref) || navigationItems.some((i) => i.href === activeHref) ? activeHref : '/home'

  const toggleBucket = (id: BucketId) =>
    setBuckets((prev) => (prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id].sort()))

  // Simulates the server: match the policy, fetch RC, then welcome.
  // No policy is found for NO_POLICY_MOBILE (or any number while Matched is off): ask for the policy number instead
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

  const goToDashboard = () => {
    // Fullscreen: land on the real Home screen design; otherwise show the shell placeholder
    if (location.pathname.endsWith('/fullscreen')) {
      navigate('/sections/home/screen-designs/Home/fullscreen')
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
      {/* Preview-only controls — not part of the product */}
      <div className="fixed right-4 bottom-24 z-50 md:bottom-4 flex max-w-[calc(100vw-2rem)] flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white/95 p-2 text-xs shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
        <Segmented
          options={[
            ['app', 'Signed in'],
            ['login', 'Login'],
          ]}
          value={view}
          onChange={(v) => setView(v as 'app' | 'login')}
        />
        {view === 'app' ? (
          <>
            <span className="text-slate-400">Buckets</span>
            {(['A', 'B', 'C', 'D'] as BucketId[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={buckets.includes(id)}
                onClick={() => toggleBucket(id)}
                className="h-7 w-7 rounded-md border border-slate-200 font-semibold text-slate-500 aria-pressed:border-emerald-700 aria-pressed:bg-emerald-700 aria-pressed:text-white dark:border-slate-700"
              >
                {id}
              </button>
            ))}
          </>
        ) : (
          <>
            <Segmented
              options={[
                ['mobile', 'Mobile'],
                ['otp', 'OTP'],
                ['matching', 'Matching'],
                ['vehicle', 'Vehicle'],
                ['policy', 'Policy'],
                ['welcome', 'Welcome'],
              ]}
              value={loginStep}
              onChange={(v) => setLoginStep(v as LoginStep)}
            />
            <button
              type="button"
              aria-pressed={matched}
              onClick={() => setMatched((m) => !m)}
              className="h-7 rounded-md border border-slate-200 px-2 font-medium text-slate-500 aria-pressed:border-emerald-700 aria-pressed:text-emerald-700 dark:border-slate-700 dark:aria-pressed:text-emerald-400"
            >
              Matched
            </button>
          </>
        )}
      </div>

      {view === 'login' ? (
        <LoginFlow
          step={loginStep}
          mobile={`${mobile.slice(0, 5)} ${mobile.slice(5)}`}
          resendCooldownSeconds={loginStep === 'otp' ? 24 : undefined}
          matchingStage={matchingStage}
          welcome={welcome}
          termsUrl="#terms"
          privacyUrl="#privacy"
          onSubmitMobile={(m) => {
            setMobile(m)
            setLoginStep('otp')
          }}
          onSubmitOtp={runMatching}
          onChangeNumber={() => setLoginStep('mobile')}
          onResendOtp={() => console.log('Resend OTP')}
          onSubmitVehicle={runMatching}
          onSubmitPolicy={goToDashboard}
          onContinue={goToDashboard}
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

function Segmented({
  options,
  value,
  onChange,
}: {
  options: Array<[string, string]>
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
      {options.map(([key, label]) => (
        <button
          key={key}
          type="button"
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className="rounded-md px-2.5 py-1 font-medium text-slate-500 aria-pressed:bg-white aria-pressed:text-slate-900 aria-pressed:shadow-sm dark:text-slate-400 dark:aria-pressed:bg-slate-700 dark:aria-pressed:text-white"
        >
          {label}
        </button>
      ))}
    </div>
  )
}
