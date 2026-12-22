'use client'

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { submitForm, type SubmitResult } from './submit'

type Status = { state: 'idle' } | { state: 'sending' } | { state: 'done'; result: SubmitResult }

function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint ? <span className="field-hint">{hint}</span> : null}
    </label>
  )
}

function StatusLine({ status, success }: { status: Status; success: string }) {
  if (status.state !== 'done') return <p className="form-status" role="status" aria-live="polite" />
  return status.result.ok ? (
    <p className="form-status is-ok" role="status" aria-live="polite">
      {success} Your reference is <strong>{status.result.reference.slice(0, 8)}</strong>.
    </p>
  ) : (
    <p className="form-status is-error" role="alert">
      {status.result.error}
    </p>
  )
}

export function EnquiryForm({ topic, className, submitLabel = 'Send enquiry' }: { topic?: string; className?: string; submitLabel?: string }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const messageRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const product = new URLSearchParams(window.location.search).get('product')
    if (product && messageRef.current && !messageRef.current.value) {
      messageRef.current.value = `I would like to know more about ${product.slice(0, 120)}.\n\nDestination market:\nExpected volume:\n`
    }
  }, [])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus({ state: 'sending' })
    const result = await submitForm('/api/enquiries', new FormData(form))
    setStatus({ state: 'done', result })
    if (result.ok) form.reset()
  }

  return (
    <form className={['hrv-form', className].filter(Boolean).join(' ')} method="post" action="/api/enquiries" encType="multipart/form-data" onSubmit={onSubmit}>
      {topic ? <input type="hidden" name="topic" value={topic} /> : null}
      <div className="form-row">
        <Field label="First name"><input required name="first" autoComplete="given-name" maxLength={160} /></Field>
        <Field label="Last name"><input required name="last" autoComplete="family-name" maxLength={160} /></Field>
      </div>
      <Field label="Work email"><input required type="email" name="email" autoComplete="email" maxLength={254} /></Field>
      <div className="form-row">
        <Field label="Company"><input name="company" autoComplete="organization" maxLength={160} /></Field>
        <Field label="Job title"><input name="job" autoComplete="organization-title" maxLength={160} /></Field>
      </div>
      <Field label="What do you need?" hint="Include the product, destination market and expected volume if you can.">
        <textarea ref={messageRef} required name="message" rows={5} maxLength={5000} />
      </Field>
      <button className="btn btn-primary" disabled={status.state === 'sending'}>
        {status.state === 'sending' ? 'Sending…' : submitLabel}
      </button>
      <StatusLine status={status} success="Thanks, your enquiry reached our team." />
    </form>
  )
}

export function ApplicationForm({ role, className }: { role: string; className?: string }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const [fileError, setFileError] = useState('')
  const consentId = useId()

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const resume = data.get('resume')
    if (!(resume instanceof File) || resume.size === 0) return setFileError('Attach your résumé as a PDF.')
    if (resume.type && resume.type !== 'application/pdf') return setFileError('The résumé must be a PDF file.')
    if (resume.size > 3 * 1024 * 1024) return setFileError('The PDF is larger than 3 MB. Compress it and attach it again.')
    setFileError('')
    setStatus({ state: 'sending' })
    const result = await submitForm('/api/applications', data)
    setStatus({ state: 'done', result })
    if (result.ok) form.reset()
  }

  return (
    <form className={['hrv-form', className].filter(Boolean).join(' ')} method="post" action="/api/applications" encType="multipart/form-data" onSubmit={onSubmit}>
      <input type="hidden" name="role" value={role} />
      <Field label="Full name"><input required name="name" autoComplete="name" maxLength={160} /></Field>
      <div className="form-row">
        <Field label="Email"><input required type="email" name="email" autoComplete="email" maxLength={254} /></Field>
        <Field label="Current location"><input required name="city" autoComplete="address-level2" maxLength={160} /></Field>
      </div>
      <Field label="Qualifications and experience">
        <textarea required name="message" rows={5} maxLength={5000} />
      </Field>
      <Field label="Résumé" hint="PDF, up to 3 MB.">
        <input required type="file" name="resume" accept=".pdf,application/pdf" aria-invalid={fileError ? true : undefined} />
      </Field>
      {fileError ? <p className="form-status is-error" role="alert">{fileError}</p> : null}
      <div className="consent">
        <input required type="checkbox" name="consent" id={consentId} />
        <label htmlFor={consentId}>
          I agree to HRV processing my application as described in the <a href="/terms-and-privacy-policy/#privacy-policy">privacy policy</a>.
        </label>
      </div>
      <button className="btn btn-primary" disabled={status.state === 'sending'}>
        {status.state === 'sending' ? 'Submitting…' : 'Submit application'}
      </button>
      <StatusLine status={status} success="Application received." />
    </form>
  )
}
