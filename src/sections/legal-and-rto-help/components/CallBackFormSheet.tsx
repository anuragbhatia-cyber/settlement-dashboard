import { useState } from 'react'
import type { FormEvent } from 'react'
import type {
  CallBackRequest,
  CaseType,
  CaseTypeId,
  IncidentState,
} from '@/../product/sections/legal-and-rto-help/types'
import { Field, FormSheet, Select, inputClass } from './formParts'

interface CallBackFormSheetProps {
  caseTypes: CaseType[]
  incidentStates: IncidentState[]
  authorities: string[]
  /** Prefills */
  caseTypeId: CaseTypeId
  registrationNo: string
  onSubmit?: (request: CallBackRequest) => void
  onCancel?: () => void
}

/** Incident details for a call-back. Bottom sheet on phones, centred dialog from sm up */
export function CallBackFormSheet({
  caseTypes,
  incidentStates,
  authorities,
  caseTypeId,
  registrationNo,
  onSubmit,
  onCancel,
}: CallBackFormSheetProps) {
  const [form, setForm] = useState({
    registrationNo,
    caseTypeId: caseTypeId as string,
    state: '',
    city: '',
    authority: '',
    caseDetail: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({})

  const set = (key: keyof typeof form) => (value: string) => {
    setForm((f) => ({
      ...f,
      [key]: value,
      ...(key === 'state' ? { city: '' } : {}),
    }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const cities = incidentStates.find((s) => s.name === form.state)?.cities ?? []

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!form.registrationNo.trim()) next.registrationNo = 'Enter the vehicle number.'
    if (!form.caseTypeId) next.caseTypeId = 'Choose a case type.'
    if (!form.state) next.state = 'Choose a state.'
    if (!form.city) next.city = 'Choose a city.'
    setErrors(next)
    if (Object.keys(next).length) return

    const optional = (v: string) => v.trim() || undefined
    onSubmit?.({
      registrationNo: form.registrationNo.trim().toUpperCase(),
      caseTypeId: form.caseTypeId as CaseTypeId,
      state: form.state,
      city: form.city,
      authority: optional(form.authority),
      caseDetail: optional(form.caseDetail),
    })
  }

  return (
    <FormSheet
      id="callback-form"
      title="Tell us about the incident"
      subtitle="A lawyer for this kind of case will call you."
      submitLabel="Request a call back"
      onSubmit={submit}
      onCancel={onCancel}
    >
      <div className="sm:col-span-2">
        <Field label="Vehicle number" htmlFor="cb-vehicle" error={errors.registrationNo}>
          <input
            id="cb-vehicle"
            value={form.registrationNo}
            onChange={(e) => set('registrationNo')(e.target.value.toUpperCase())}
            placeholder="e.g. DL01AB1234"
            aria-invalid={!!errors.registrationNo}
            className={`${inputClass} tracking-wide tabular-nums`}
          />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field label="Case type" htmlFor="cb-case" error={errors.caseTypeId}>
          <Select
            id="cb-case"
            value={form.caseTypeId}
            onChange={set('caseTypeId')}
            placeholder="Select case type"
            options={caseTypes.map((c) => ({ value: c.id, label: c.label }))}
            invalid={!!errors.caseTypeId}
          />
        </Field>
      </div>

      <Field label="Incident state" htmlFor="cb-state" error={errors.state}>
        <Select
          id="cb-state"
          value={form.state}
          onChange={set('state')}
          placeholder="Select"
          options={incidentStates.map((s) => ({
            value: s.name,
            label: s.name,
          }))}
          invalid={!!errors.state}
        />
      </Field>
      <Field label="Incident city" htmlFor="cb-city" error={errors.city}>
        <Select
          id="cb-city"
          value={form.city}
          onChange={set('city')}
          placeholder={form.state ? 'Select' : 'Choose a state first'}
          options={cities.map((c) => ({ value: c, label: c }))}
          disabled={!form.state}
          invalid={!!errors.city}
        />
      </Field>

      <div className="sm:col-span-2">
        <Field label="Authority involved" htmlFor="cb-authority">
          <Select
            id="cb-authority"
            value={form.authority}
            onChange={set('authority')}
            placeholder="Select"
            options={authorities.map((a) => ({ value: a, label: a }))}
          />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field label="Case details" htmlFor="cb-detail">
          <textarea
            id="cb-detail"
            rows={4}
            maxLength={1000}
            value={form.caseDetail}
            onChange={(e) => set('caseDetail')(e.target.value)}
            placeholder="Describe the case in detail…"
            className={`${inputClass} h-auto py-3`}
          />
        </Field>
      </div>
    </FormSheet>
  )
}
