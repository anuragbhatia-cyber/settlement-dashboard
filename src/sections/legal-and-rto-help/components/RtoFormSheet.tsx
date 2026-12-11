import { useState } from 'react'
import type { FormEvent } from 'react'
import type { IncidentState, RtoGuidanceRequest, RtoService } from '@/../product/sections/legal-and-rto-help/types'
import { Field, FormSheet, Select, inputClass } from './formParts'

interface RtoFormSheetProps {
  rtoServices: RtoService[]
  states: IncidentState[]
  /** Prefills */
  rtoServiceId: string
  registrationNo: string
  mobile: string
  onSubmit?: (request: RtoGuidanceRequest) => void
  onCancel?: () => void
}

/** Details for an RTO guidance request. Bottom sheet on phones, centred dialog from sm up */
export function RtoFormSheet({
  rtoServices,
  states,
  rtoServiceId,
  registrationNo,
  mobile,
  onSubmit,
  onCancel,
}: RtoFormSheetProps) {
  const [form, setForm] = useState({
    registrationNo,
    rtoServiceId,
    state: '',
    city: '',
    applicantName: '',
    applicantPhone: mobile.replace(/\D/g, ''),
    note: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({})

  const set = (key: keyof typeof form) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value, ...(key === 'state' ? { city: '' } : {}) }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const cities = states.find((s) => s.name === form.state)?.cities ?? []

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!form.registrationNo.trim()) next.registrationNo = 'Enter the vehicle number.'
    if (!form.rtoServiceId) next.rtoServiceId = 'Choose a service.'
    if (!form.state) next.state = 'Choose a state.'
    if (!form.city) next.city = 'Choose a city.'
    if (!form.applicantName.trim()) next.applicantName = 'Enter your name.'
    if (!/^\d{10}$/.test(form.applicantPhone)) next.applicantPhone = 'Enter a 10-digit mobile number.'
    setErrors(next)
    if (Object.keys(next).length) return

    onSubmit?.({
      registrationNo: form.registrationNo.trim().toUpperCase(),
      rtoServiceId: form.rtoServiceId,
      state: form.state,
      city: form.city,
      applicantName: form.applicantName.trim(),
      applicantPhone: form.applicantPhone,
      note: form.note.trim() || undefined,
    })
  }

  return (
    <FormSheet
      id="rto-form"
      title="Tell us what you need"
      subtitle="A LOTS247 expert will call you within one working day."
      submitLabel="Request RTO help"
      onSubmit={submit}
      onCancel={onCancel}
    >
      <div className="sm:col-span-2">
        <Field label="Vehicle number" htmlFor="rto-vehicle" error={errors.registrationNo}>
          <input
            id="rto-vehicle"
            value={form.registrationNo}
            onChange={(e) => set('registrationNo')(e.target.value.toUpperCase())}
            placeholder="e.g. DL01AB1234"
            aria-invalid={!!errors.registrationNo}
            className={`${inputClass} tracking-wide tabular-nums`}
          />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field label="Service type" htmlFor="rto-service" error={errors.rtoServiceId}>
          <Select
            id="rto-service"
            value={form.rtoServiceId}
            onChange={set('rtoServiceId')}
            placeholder="Select type"
            options={rtoServices.map((s) => ({ value: s.id, label: s.name }))}
            invalid={!!errors.rtoServiceId}
          />
        </Field>
      </div>

      <Field label="State" htmlFor="rto-state" error={errors.state}>
        <Select
          id="rto-state"
          value={form.state}
          onChange={set('state')}
          placeholder="Select"
          options={states.map((s) => ({ value: s.name, label: s.name }))}
          invalid={!!errors.state}
        />
      </Field>
      <Field label="City" htmlFor="rto-city" error={errors.city}>
        <Select
          id="rto-city"
          value={form.city}
          onChange={set('city')}
          placeholder={form.state ? 'Select' : 'Choose a state first'}
          options={cities.map((c) => ({ value: c, label: c }))}
          disabled={!form.state}
          invalid={!!errors.city}
        />
      </Field>

      <Field label="Your name" htmlFor="rto-name" error={errors.applicantName}>
        <input
          id="rto-name"
          autoComplete="name"
          value={form.applicantName}
          onChange={(e) => set('applicantName')(e.target.value)}
          placeholder="Enter your name"
          aria-invalid={!!errors.applicantName}
          className={inputClass}
        />
      </Field>
      <Field label="Phone number" htmlFor="rto-phone" error={errors.applicantPhone}>
        <input
          id="rto-phone"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={10}
          value={form.applicantPhone}
          onChange={(e) => set('applicantPhone')(e.target.value.replace(/\D/g, ''))}
          placeholder="Enter phone number"
          aria-invalid={!!errors.applicantPhone}
          className={`${inputClass} tabular-nums`}
        />
      </Field>

      <div className="sm:col-span-2">
        <Field label="Anything we should know? (optional)" htmlFor="rto-note">
          <textarea
            id="rto-note"
            rows={4}
            maxLength={1000}
            value={form.note}
            onChange={(e) => set('note')(e.target.value)}
            placeholder="e.g. My RC was lost last week"
            className={`${inputClass} h-auto py-3`}
          />
        </Field>
      </div>
    </FormSheet>
  )
}
