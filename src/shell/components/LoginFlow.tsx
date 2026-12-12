import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Car,
  Check,
  Clock3,
  Loader2,
} from 'lucide-react'
import { Lots247Logo } from './AppShell'
import indEmblem from '../assets/ind-emblem.webp'
import onboardingHero from '../assets/onboarding-hero.webp'
import coverHero from '../assets/cover-hero.webp'

/** Digits in the SMS code */
const OTP_LENGTH = 4

export type LoginStep = 'mobile' | 'otp' | 'matching' | 'vehicle' | 'policy' | 'welcome'

export interface OnboardingWelcome {
  /** Insurer-branded plan name, or a generic one for provisional users */
  planName: string
  /** Shown when the policy was matched to the insurer feed */
  insurerName?: string
  registrationNo: string
  makeModel?: string
  /** True when the user entered a policy number that is still being verified */
  provisional?: boolean
}

export interface LoginFlowProps {
  /** Current step; the app moves between steps after each server response */
  step: LoginStep
  /** Mobile number entered on the first step, shown on the OTP step */
  mobile?: string
  /** Server-side error for the current step, e.g. "Incorrect OTP. 2 attempts left." */
  error?: string
  /** Disables the form and shows a spinner while a request is in flight */
  isSubmitting?: boolean
  /** Seconds before the OTP can be resent; 0 or undefined shows the Resend link */
  resendCooldownSeconds?: number
  /** On the matching step: which check is running */
  matchingStage?: 'policy' | 'rc'
  /** Content for the welcome step */
  welcome?: OnboardingWelcome
  termsUrl?: string
  privacyUrl?: string
  /** Called with a valid 10-digit mobile number */
  onSubmitMobile?: (mobile: string) => void
  /** Called with a 4-digit OTP */
  onSubmitOtp?: (otp: string) => void
  onResendOtp?: () => void
  /** "Change number" on the OTP step; returns to the mobile step */
  onChangeNumber?: () => void
  /** Called with a vehicle number in AA00AAA0000 format, uppercased and without spaces */
  onSubmitVehicle?: (registrationNo: string) => void
  /** Called with a policy number of at least 6 characters, from "Continue to dashboard"; the app opens the dashboard while the policy is verified */
  onSubmitPolicy?: (policyNumber: string) => void
  /** Called from "Go to my dashboard" on the welcome step */
  onContinue?: () => void
}

const VEHICLE_PATTERN = /^[A-Z]{2}\d{2}[A-Z]{1,3}\d{4}$/

/** Splits DL01AB1234 into "DL 01 AB 1234" for the plate */
function plateText(reg: string) {
  const m = reg.match(/^([A-Z]{2})(\d{2})([A-Z]{1,3})(\d{4})$/)
  return m ? m.slice(1).join(' ') : reg
}

const benefits = [
  '24x7 lawyer on call',
  'Challans found and cleared',
  'RC, licence and RTO guidance',
  'PUC and insurance reminders',
]

const phases = ['Verify number', 'Find your policy', 'Ready'] as const

function phaseOf(step: LoginStep) {
  if (step === 'mobile' || step === 'otp') return 0
  if (step === 'welcome') return 2
  return 1
}

export function LoginFlow(props: LoginFlowProps) {
  const { step } = props
  return (
    <div className="flex min-h-screen bg-slate-100 font-['Poppins'] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop side panel */}
      <aside className="relative hidden w-[38%] max-w-lg flex-col overflow-hidden bg-emerald-800 p-12 text-white lg:flex dark:bg-emerald-950">
        {/* Landmark highway scene along the bottom of the panel */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0">
          <img src={onboardingHero} alt="" className="block h-auto w-full" />
          {/* Blend the photo's sky into the panel colour */}
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-emerald-800 to-transparent dark:from-emerald-950" />
        </div>
        <Lots247Logo large className="relative self-start rounded-xl bg-white px-4 py-3" />
        <div className="relative mt-12">
          <h1 className="text-4xl leading-tight font-semibold">
            No driver should face
            <br />
            the law alone.
          </h1>
          <ul className="mt-8 space-y-2.5 text-base text-emerald-50">
            {benefits.map((label) => (
              <li key={label} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Form */}
      <main className="flex flex-1 flex-col px-4 py-8 sm:px-6 lg:py-10">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
          {/* Logo only on small screens (the desktop side panel carries it); progress aligns left with the form */}
          <div className="flex flex-col items-start gap-6">
            <Lots247Logo className="lg:hidden" />
            <Progress current={phaseOf(step)} />
          </div>
          <div className="flex flex-1 flex-col justify-center py-10">
            {step === 'mobile' && <MobileStep {...props} />}
            {step === 'otp' && <OtpStep {...props} />}
            {step === 'matching' && <MatchingStep {...props} />}
            {step === 'vehicle' && <VehicleStep {...props} />}
            {step === 'policy' && <PolicyStep {...props} />}
            {step === 'welcome' && <WelcomeStep {...props} />}
          </div>
        </div>
      </main>
    </div>
  )
}

function Progress({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-1.5" aria-label={`Step ${current + 1} of ${phases.length}: ${phases[current]}`}>
      {phases.map((label, i) => (
        <li key={label} className="flex items-center gap-1.5">
          <span
            className={`h-1.5 rounded-full transition-all ${
              i < current
                ? 'w-6 bg-emerald-600 dark:bg-emerald-500'
                : i === current
                  ? 'w-10 bg-emerald-600 dark:bg-emerald-500'
                  : 'w-6 bg-slate-200 dark:bg-slate-800'
            }`}
          />
        </li>
      ))}
      <li className="ml-1.5 hidden text-xs font-medium text-slate-500 sm:block dark:text-slate-400">{phases[current]}</li>
    </ol>
  )
}

// =============================================================================
// Steps
// =============================================================================

function MobileStep({ error, isSubmitting, termsUrl, privacyUrl, onSubmitMobile }: LoginFlowProps) {
  const [value, setValue] = useState('')
  const [localError, setLocalError] = useState<string>()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^\d{10}$/.test(value)) {
      setLocalError('Enter a 10-digit mobile number.')
      return
    }
    setLocalError(undefined)
    onSubmitMobile?.(value)
  }

  return (
    <>
      <StepForm
        title="Login"
        subtitle="Sign in with the mobile number registered on your motor insurance policy. We'll find your plan automatically."
        onSubmit={submit}
        error={localError ?? error}
        isSubmitting={isSubmitting}
        cta="Send OTP"
        footer={
          <p className="mt-4 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            By continuing, you agree to LOTS247&apos;s{' '}
            <a href={termsUrl} className="font-medium text-slate-700 underline underline-offset-2 dark:text-slate-300">
              Terms
            </a>{' '}
            and{' '}
            <a href={privacyUrl} className="font-medium text-slate-700 underline underline-offset-2 dark:text-slate-300">
              Privacy Policy
            </a>
            , and to your insurer sharing your policy details with us.
          </p>
        }
      >
        <Field label="Mobile number" htmlFor="login-mobile">
          <div className="flex">
            <span className="flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-100 px-3 text-sm text-slate-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
              +91
            </span>
            <input
              id="login-mobile"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              value={value}
              onChange={(e) => setValue(e.target.value.replace(/\D/g, ''))}
              placeholder="98765 43210"
              aria-invalid={!!(localError ?? error)}
              className={`${inputClass} rounded-l-none tracking-wider tabular-nums`}
            />
          </div>
        </Field>
      </StepForm>

    </>
  )
}

function OtpStep({
  mobile,
  error,
  isSubmitting,
  resendCooldownSeconds,
  onSubmitOtp,
  onResendOtp,
  onChangeNumber,
}: LoginFlowProps) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(true)
  const [localError, setLocalError] = useState<string>()
  const shownError = localError ?? error

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (value.length !== OTP_LENGTH) {
      setLocalError(`Enter the ${OTP_LENGTH}-digit OTP.`)
      return
    }
    setLocalError(undefined)
    onSubmitOtp?.(value)
  }

  const cooldown = resendCooldownSeconds ?? 0

  return (
    <StepForm
      title={`Enter the ${OTP_LENGTH}-digit code`}
      subtitle={
        <>
          Sent by SMS to{' '}
          <span className="font-medium text-slate-900 tabular-nums dark:text-slate-100">+91 {mobile}</span>.{' '}
          <button
            type="button"
            onClick={onChangeNumber}
            className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
          >
            Change number
          </button>
        </>
      }
      onSubmit={submit}
      error={shownError}
      isSubmitting={isSubmitting}
      cta="Verify and continue"
      onBack={onChangeNumber}
    >
      <label htmlFor="login-otp" className="sr-only">
        {OTP_LENGTH}-digit OTP
      </label>
      {/* One real input under the visual boxes: keeps paste and SMS autofill working */}
      <div className="relative max-w-xs">
        <input
          id="login-otp"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          maxLength={OTP_LENGTH}
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/\D/g, ''))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-invalid={!!shownError}
          className="absolute inset-0 z-10 w-full cursor-text opacity-0"
        />
        <div aria-hidden className="grid grid-cols-4 gap-3">
          {Array.from({ length: OTP_LENGTH }, (_, i) => {
            const active = focused && i === Math.min(value.length, OTP_LENGTH - 1)
            return (
              <span
                key={i}
                className={`flex h-14 items-center justify-center rounded-xl border bg-white text-2xl font-semibold tabular-nums transition dark:bg-slate-900 ${
                  shownError
                    ? 'border-red-400 dark:border-red-500/60'
                    : active
                      ? 'border-emerald-600 ring-2 ring-emerald-600/20 dark:border-emerald-500'
                      : value[i]
                        ? 'border-slate-400 dark:border-slate-500'
                        : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                {value[i] ?? (active ? <span className="h-6 w-px animate-pulse bg-emerald-600" /> : '')}
              </span>
            )
          })}
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
        Didn&apos;t get it?{' '}
        {cooldown > 0 ? (
          <span>
            Resend in <span className="tabular-nums">0:{String(cooldown).padStart(2, '0')}</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={onResendOtp}
            className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
          >
            Resend OTP
          </button>
        )}
      </p>
    </StepForm>
  )
}

function MatchingStep({ matchingStage = 'policy' }: LoginFlowProps) {
  const checks: Array<{ label: string; state: 'done' | 'active' | 'pending' }> = [
    { label: 'Mobile number verified', state: 'done' },
    { label: 'Finding your policy with your insurer', state: matchingStage === 'policy' ? 'active' : 'done' },
    { label: "Fetching your vehicle's RC details", state: matchingStage === 'rc' ? 'active' : 'pending' },
  ]
  return (
    <div role="status" aria-live="polite">
      <h2 className="text-3xl leading-tight font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Setting up your dashboard</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">This usually takes a few seconds.</p>
      <ol className="mt-8 space-y-4">
        {checks.map((c) => (
          <li key={c.label} className="flex items-center gap-3">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                c.state === 'done'
                  ? 'bg-emerald-600 text-white dark:bg-emerald-500'
                  : c.state === 'active'
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                    : 'border border-slate-200 dark:border-slate-700'
              }`}
            >
              {c.state === 'done' && <Check className="h-4 w-4" strokeWidth={3} />}
              {c.state === 'active' && <Loader2 className="h-4 w-4 animate-spin" />}
            </span>
            <span
              className={`text-sm ${
                c.state === 'pending' ? 'text-slate-400 dark:text-slate-500' : 'font-medium text-slate-800 dark:text-slate-200'
              }`}
            >
              {c.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function VehicleStep({ error, isSubmitting, onSubmitVehicle }: LoginFlowProps) {
  const [value, setValue] = useState('')
  const [localError, setLocalError] = useState<string>()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const normalised = value.replace(/\s/g, '').toUpperCase()
    if (!VEHICLE_PATTERN.test(normalised)) {
      setLocalError('Enter a vehicle number like DL01AB1234.')
      return
    }
    setLocalError(undefined)
    onSubmitVehicle?.(normalised)
  }

  return (
    <StepForm
      icon={<Car className="h-5 w-5" />}
      title="Add your vehicle"
      subtitle="We found your policy but no vehicle on record. Enter the registration number and we'll fetch its RC details."
      onSubmit={submit}
      error={localError ?? error}
      isSubmitting={isSubmitting}
      cta="Fetch RC details"
    >
      <Field label="Vehicle number" htmlFor="login-vehicle" hint="As printed on your number plate or RC">
        <input
          id="login-vehicle"
          autoCapitalize="characters"
          maxLength={13}
          value={value}
          onChange={(e) => setValue(e.target.value.toUpperCase())}
          placeholder="DL01AB1234"
          aria-invalid={!!(localError ?? error)}
          className={`${inputClass} tracking-wider uppercase tabular-nums`}
        />
      </Field>
    </StepForm>
  )
}

/** Shown when no policy is linked to the mobile number; the policy number takes the user straight to the dashboard */
function PolicyStep({ mobile, error, isSubmitting, onSubmitPolicy }: LoginFlowProps) {
  const [value, setValue] = useState('')
  const [localError, setLocalError] = useState<string>()

  const ready = value.trim().length >= 6

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!ready) {
      setLocalError('Enter your policy number (at least 6 characters).')
      return
    }
    setLocalError(undefined)
    onSubmitPolicy?.(trimmed)
  }

  return (
    <StepForm
      title="No policy found"
      subtitle={
        <>
          We couldn&apos;t find a policy linked to{' '}
          {mobile ? <span className="font-medium text-slate-900 tabular-nums">+91 {mobile}</span> : 'your number'}. Please enter your policy
          number to continue. You can use every service while we verify it.
        </>
      }
      onSubmit={submit}
      error={localError ?? error}
      isSubmitting={isSubmitting}
      cta="Continue to dashboard"
      ctaDisabled={!ready}
    >
      <Field label="Policy number" htmlFor="login-policy" hint="Printed on your policy schedule">
        <input
          id="login-policy"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="3001/48213790/00/000"
          aria-invalid={!!(localError ?? error)}
          className={`${inputClass} tabular-nums`}
        />
      </Field>
    </StepForm>
  )
}

// Overlay colour by plan tier, as on Home's cover card: Max green, Plus orange, others blue
const planTones = {
  max: { overlay: 'from-emerald-900/95 via-emerald-800/85 to-emerald-700/40', label: 'text-emerald-200', dot: 'bg-emerald-300' },
  plus: { overlay: 'from-orange-800/95 via-orange-700/85 to-orange-600/40', label: 'text-orange-100', dot: 'bg-orange-200' },
  base: { overlay: 'from-sky-900/95 via-sky-800/85 to-sky-700/40', label: 'text-sky-200', dot: 'bg-sky-300' },
}

function WelcomeStep({ welcome, onContinue }: LoginFlowProps) {
  if (!welcome) return null
  const name = welcome.planName.toLowerCase()
  const tone = name.includes('max') ? planTones.max : name.includes('plus') ? planTones.plus : planTones.base
  return (
    <div>
      <h2 className="text-3xl leading-tight font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {welcome.provisional ? "You're in" : "You're covered"}
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        {welcome.provisional
          ? 'You can use every service right away while we verify your policy.'
          : `We matched your policy${welcome.insurerName ? ` with ${welcome.insurerName}` : ''}.`}
      </p>

      {/* Plan + vehicle, styled like the cover card on Home: photo header under a plan-coloured overlay */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="relative overflow-hidden bg-slate-900 px-5 pt-6 pb-7 text-white sm:px-6 sm:pt-7 sm:pb-9">
          <img src={coverHero} alt="" className="absolute inset-0 h-full w-full object-cover object-[75%_80%]" />
          <div className={`absolute inset-0 bg-gradient-to-r ${tone.overlay}`} aria-hidden />
          <div className="relative flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className={`text-xs font-medium tracking-[0.14em] uppercase ${tone.label}`}>Your plan</p>
              <p className="mt-1.5 truncate text-2xl leading-tight font-semibold sm:text-[1.75rem]">{welcome.planName}</p>
            </div>
            {welcome.provisional ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-300/25 px-2.5 py-1 text-xs font-semibold text-amber-100">
                <Clock3 className="h-3 w-3" />
                Verifying
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-slate-950/35 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
                <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                Active
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3 px-5 py-4 sm:px-6 sm:py-5">
          {/* Indian HSRP-style plate, compact */}
          <span
            role="img"
            aria-label={`Number plate ${welcome.registrationNo}`}
            className="shrink-0 rounded-[10px] bg-gradient-to-b from-slate-100 to-slate-300 p-[2px] shadow-[0_1px_3px_rgba(15,23,42,0.25)]"
          >
            <span className="flex items-center gap-2 rounded-[8px] border-2 border-slate-950 bg-gradient-to-b from-white via-slate-50 to-slate-200 py-1 pr-3.5 pl-1.5">
              <img src={indEmblem} alt="" className="h-8 w-auto" />
              <span className="font-['Roboto_Condensed'] text-2xl leading-none font-bold tracking-[0.06em] whitespace-nowrap text-slate-950">
                {plateText(welcome.registrationNo)}
              </span>
            </span>
          </span>
          {welcome.makeModel && (
            <span className="min-w-0 truncate text-sm font-semibold text-slate-800">{welcome.makeModel}</span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 text-base font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
      >
        Go to my dashboard
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  )
}

// =============================================================================
// Building blocks
// =============================================================================

const inputClass =
  'block h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none aria-[invalid=true]:border-red-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-emerald-500'

function StepForm({
  icon,
  title,
  subtitle,
  onSubmit,
  error,
  isSubmitting,
  cta,
  ctaDisabled = false,
  footer,
  onBack,
  children,
}: {
  icon?: ReactNode
  title: string
  subtitle: ReactNode
  onSubmit: (e: FormEvent) => void
  error?: string
  isSubmitting?: boolean
  cta: string
  /** Keeps the button off until the step has what it needs */
  ctaDisabled?: boolean
  footer?: ReactNode
  /** Shows a back arrow beside the heading */
  onBack?: () => void
  children: ReactNode
}) {
  return (
    <form onSubmit={onSubmit} noValidate>
      {icon && (
        <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
          {icon}
        </span>
      )}
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="-ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
        )}
        <h2 className="text-3xl leading-tight font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{title}</h2>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{subtitle}</p>
      <fieldset disabled={isSubmitting} className="mt-8">
        {children}
        {error && (
          <p role="alert" className="mt-2 text-sm font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={ctaDisabled}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 text-base font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:hover:bg-slate-300 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {cta}
        </button>
      </fieldset>
      {footer}
    </form>
  )
}

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string
  htmlFor: string
  hint?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
    </div>
  )
}
