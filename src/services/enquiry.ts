import { enquiryOptions } from '@/data/enquiry'
import type { EnquiryValues } from '@/lib/validation'

export type SubmitResult =
  | { status: 'success' }
  | { status: 'error'; message: string }
  | { status: 'not-configured' }

const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim() ?? ''
const REQUEST_TIMEOUT_MS = 15_000

/** True once VITE_ENQUIRY_ENDPOINT is set (see .env.example). */
export const isEnquiryEndpointConfigured = ENDPOINT.length > 0

/**
 * =====================================================================
 *  BACKEND INTEGRATION REQUIRED
 * =====================================================================
 * No form-handling backend is connected yet, so nothing is delivered.
 * Until VITE_ENQUIRY_ENDPOINT is configured this function returns
 * { status: 'not-configured' } and the form tells the visitor plainly
 * that their message was NOT sent. It never reports a fake success.
 *
 * To go live, either:
 *  - set VITE_ENQUIRY_ENDPOINT to a form service that accepts a JSON POST
 *    (Formspree, Getform, Web3Forms, ...), or
 *  - replace the fetch below with a call to your own API / serverless function
 *    (validate again on the server and add rate limiting / spam protection).
 */
export async function submitEnquiry(values: EnquiryValues): Promise<SubmitResult> {
  if (!isEnquiryEndpointConfigured) return { status: 'not-configured' }

  const enquiryLabel =
    enquiryOptions.find((option) => option.value === values.enquiryType)?.label ?? values.enquiryType

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        institution: values.institution.trim(),
        enquiryType: enquiryLabel,
        message: values.message.trim(),
        source: 'denexsage-website',
      }),
      signal: controller.signal,
    })

    if (!response.ok) {
      return {
        status: 'error',
        message: 'The enquiry service could not accept your message. Please try again shortly.',
      }
    }
    return { status: 'success' }
  } catch {
    return {
      status: 'error',
      message: 'We could not reach the enquiry service. Please check your connection and try again.',
    }
  } finally {
    window.clearTimeout(timeout)
  }
}
