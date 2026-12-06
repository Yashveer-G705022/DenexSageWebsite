import { enquiryOptions } from '@/data/enquiry'

export interface EnquiryValues {
  fullName: string
  email: string
  phone: string
  institution: string
  enquiryType: string
  message: string
}

export type EnquiryField = keyof EnquiryValues
export type EnquiryErrors = Partial<Record<EnquiryField, string>>

export const emptyEnquiry: EnquiryValues = {
  fullName: '',
  email: '',
  phone: '',
  institution: '',
  enquiryType: '',
  message: '',
}

export const enquiryFieldOrder: EnquiryField[] = [
  'fullName',
  'email',
  'phone',
  'institution',
  'enquiryType',
  'message',
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_CHARACTERS = /^[+\d\s().-]+$/

export function validateField(field: EnquiryField, values: EnquiryValues): string | undefined {
  const value = values[field].trim()

  switch (field) {
    case 'fullName':
      if (!value) return 'Please enter your full name.'
      if (value.length < 2) return 'Your name should be at least 2 characters.'
      if (value.length > 100) return 'Please keep your name under 100 characters.'
      return undefined

    case 'email':
      if (!value) return 'Please enter your email address.'
      if (value.length > 254 || !EMAIL_PATTERN.test(value)) {
        return 'Please enter a valid email address, for example name@school.edu.'
      }
      return undefined

    case 'phone': {
      if (!value) return undefined
      if (!PHONE_CHARACTERS.test(value)) {
        return 'Phone numbers can only include digits, spaces and + ( ) - .'
      }
      const digits = value.replace(/\D/g, '').length
      if (digits < 7 || digits > 15) return 'Please enter a valid phone number (7 to 15 digits).'
      return undefined
    }

    case 'institution':
      if (value.length > 150) return 'Please keep this under 150 characters.'
      return undefined

    case 'enquiryType':
      if (!value) return 'Please select the nature of your enquiry.'
      if (!enquiryOptions.some((option) => option.value === value)) {
        return 'Please choose one of the listed options.'
      }
      return undefined

    case 'message':
      if (!value) return 'Please tell us how we can help.'
      if (value.length < 10) return 'Please share a little more detail (at least 10 characters).'
      if (value.length > 2000) return 'Please keep your message under 2000 characters.'
      return undefined
  }
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {}
  for (const field of enquiryFieldOrder) {
    const message = validateField(field, values)
    if (message) errors[field] = message
  }
  return errors
}
