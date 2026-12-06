import { ChevronDown, CircleAlert, CircleCheck, Info, LoaderCircle, Send } from 'lucide-react'
import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { enquiryOptions } from '@/data/enquiry'
import { cn } from '@/lib/cn'
import {
  emptyEnquiry,
  enquiryFieldOrder,
  validateEnquiry,
  validateField,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryValues,
} from '@/lib/validation'
import { isEnquiryEndpointConfigured, submitEnquiry } from '@/services/enquiry'

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'not-configured'

const fieldId = (field: EnquiryField) => `enquiry-${field}`

const inputBase =
  'w-full rounded-xl border bg-white px-4 py-3.5 text-[0.98rem] text-navy-950 placeholder:text-[#6b7595] transition-colors duration-200 focus:border-navy-600 focus:ring-4 focus:ring-navy-600/15 disabled:opacity-60'

const inputBorder = (hasError: boolean) =>
  hasError ? 'border-red-500' : 'border-navy-900/15 hover:border-navy-900/30'

interface EnquiryFormProps {
  /** Pre-selected "Nature of Enquiry" value (from ?enquiry= in the URL). */
  initialEnquiry?: string
}

export function EnquiryForm({ initialEnquiry = '' }: EnquiryFormProps) {
  const [values, setValues] = useState<EnquiryValues>({ ...emptyEnquiry, enquiryType: initialEnquiry })
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMessage, setServerMessage] = useState('')
  const honeypot = useRef<HTMLInputElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const submitting = status === 'submitting'

  // Apply a new ?enquiry= preselection if the URL changes while the form is mounted.
  const [appliedEnquiry, setAppliedEnquiry] = useState(initialEnquiry)
  if (initialEnquiry !== appliedEnquiry) {
    setAppliedEnquiry(initialEnquiry)
    if (initialEnquiry) setValues((current) => ({ ...current, enquiryType: initialEnquiry }))
  }

  const updateError = (field: EnquiryField, message: string | undefined) =>
    setErrors((current) => {
      const next = { ...current }
      if (message) next[field] = message
      else delete next[field]
      return next
    })

  const handleChange = (field: EnquiryField, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field] || errors[field]) updateError(field, validateField(field, next))
  }

  const handleBlur = (field: EnquiryField) => {
    setTouched((current) => ({ ...current, [field]: true }))
    updateError(field, validateField(field, values))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) return

    const nextErrors = validateEnquiry(values)
    setErrors(nextErrors)
    setTouched(Object.fromEntries(enquiryFieldOrder.map((field) => [field, true])))

    const firstInvalid = enquiryFieldOrder.find((field) => nextErrors[field])
    if (firstInvalid) {
      setStatus('idle')
      document.getElementById(fieldId(firstInvalid))?.focus()
      return
    }

    // Spam trap: real visitors never see or fill this field. Nothing is sent for bots.
    if (honeypot.current?.value) {
      setStatus('success')
      return
    }

    setStatus('submitting')
    setServerMessage('')
    const result = await submitEnquiry(values)

    if (result.status === 'success') {
      setValues({ ...emptyEnquiry })
      setErrors({})
      setTouched({})
      setStatus('success')
    } else if (result.status === 'error') {
      setServerMessage(result.message)
      setStatus('error')
    } else {
      setStatus('not-configured')
    }
    window.requestAnimationFrame(() => resultRef.current?.focus())
  }

  if (status === 'success') {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="rounded-3xl bg-emerald-50 p-8 text-center ring-1 ring-emerald-200 outline-hidden sm:p-12"
      >
        <CircleCheck aria-hidden="true" className="mx-auto h-14 w-14 text-emerald-600" strokeWidth={1.5} />
        <h3 className="mt-6 text-2xl font-bold text-navy-950">Thank you. Your enquiry has been sent.</h3>
        <p className="mt-3 text-body">
          Our team will review your message. You can send another enquiry at any time.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setStatus('idle')}>
          Send another enquiry
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={submitting}>
      {import.meta.env.DEV && !isEnquiryEndpointConfigured && (
        <div className="mb-6 flex gap-3 rounded-2xl border border-dashed border-gold-500 bg-gold-50 p-4 text-sm text-gold-700">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Backend integration required (developer note).</strong> No enquiry endpoint is
            configured, so submissions are not delivered. Set <code>VITE_ENQUIRY_ENDPOINT</code> (see{' '}
            <code>.env.example</code> and <code>src/services/enquiry.ts</code>).
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldShell id={fieldId('fullName')} label="Full Name" required error={errors.fullName}>
          <input
            id={fieldId('fullName')}
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={100}
            value={values.fullName}
            disabled={submitting}
            aria-required="true"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${fieldId('fullName')}-error` : undefined}
            onChange={(event) => handleChange('fullName', event.target.value)}
            onBlur={() => handleBlur('fullName')}
            className={cn(inputBase, inputBorder(Boolean(errors.fullName)))}
          />
        </FieldShell>

        <FieldShell id={fieldId('email')} label="Email Address" required error={errors.email}>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            placeholder="name@school.edu"
            value={values.email}
            disabled={submitting}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${fieldId('email')}-error` : undefined}
            onChange={(event) => handleChange('email', event.target.value)}
            onBlur={() => handleBlur('email')}
            className={cn(inputBase, inputBorder(Boolean(errors.email)))}
          />
        </FieldShell>

        <FieldShell id={fieldId('phone')} label="Phone Number" error={errors.phone}>
          <input
            id={fieldId('phone')}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            placeholder="+91 00000 00000"
            value={values.phone}
            disabled={submitting}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${fieldId('phone')}-error` : undefined}
            onChange={(event) => handleChange('phone', event.target.value)}
            onBlur={() => handleBlur('phone')}
            className={cn(inputBase, inputBorder(Boolean(errors.phone)))}
          />
        </FieldShell>

        <FieldShell
          id={fieldId('institution')}
          label="Institution / Organisation"
          error={errors.institution}
        >
          <input
            id={fieldId('institution')}
            name="institution"
            type="text"
            autoComplete="organization"
            maxLength={150}
            value={values.institution}
            disabled={submitting}
            aria-invalid={Boolean(errors.institution)}
            aria-describedby={errors.institution ? `${fieldId('institution')}-error` : undefined}
            onChange={(event) => handleChange('institution', event.target.value)}
            onBlur={() => handleBlur('institution')}
            className={cn(inputBase, inputBorder(Boolean(errors.institution)))}
          />
        </FieldShell>

        <FieldShell
          id={fieldId('enquiryType')}
          label="Nature of Enquiry"
          required
          error={errors.enquiryType}
          className="sm:col-span-2"
        >
          <div className="relative">
            <select
              id={fieldId('enquiryType')}
              name="enquiryType"
              value={values.enquiryType}
              disabled={submitting}
              aria-required="true"
              aria-invalid={Boolean(errors.enquiryType)}
              aria-describedby={errors.enquiryType ? `${fieldId('enquiryType')}-error` : undefined}
              onChange={(event) => handleChange('enquiryType', event.target.value)}
              onBlur={() => handleBlur('enquiryType')}
              className={cn(inputBase, inputBorder(Boolean(errors.enquiryType)), 'appearance-none pr-12')}
            >
              <option value="" disabled>
                Select an option
              </option>
              {enquiryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-navy-600"
            />
          </div>
        </FieldShell>

        <FieldShell
          id={fieldId('message')}
          label="Message"
          required
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id={fieldId('message')}
            name="message"
            rows={6}
            maxLength={2000}
            value={values.message}
            disabled={submitting}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${fieldId('message')}-error` : undefined}
            onChange={(event) => handleChange('message', event.target.value)}
            onBlur={() => handleBlur('message')}
            className={cn(inputBase, inputBorder(Boolean(errors.message)), 'resize-y')}
          />
          <p className="mt-1.5 text-right text-xs text-body" aria-hidden="true">
            {values.message.length}/2000
          </p>
        </FieldShell>
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input ref={honeypot} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === 'error' && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800 outline-hidden"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Your message was not sent.</p>
            <p className="mt-1 text-sm">{serverMessage}</p>
          </div>
        </div>
      )}

      {status === 'not-configured' && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900 outline-hidden"
        >
          <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Online enquiries are not available yet.</p>
            <p className="mt-1 text-sm">
              This form is not connected to a delivery service, so your message has <strong>not</strong>{' '}
              been sent. Please try again later or use the contact details on this page.
            </p>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-body">
          Fields marked <span className="text-red-600">*</span> are required.
        </p>
        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <>
              <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send Enquiry
              <Send aria-hidden="true" className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  )
}

interface FieldShellProps {
  id: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: ReactNode
}

function FieldShell({ id, label, required = false, error, className, children }: FieldShellProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy-950">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-red-600">
            {' '}
            *
          </span>
        ) : (
          <span className="font-normal text-body"> (optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
          <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}
