export interface EnquiryOption {
  value: string
  label: string
}

/** Options for the contact form's "Nature of Enquiry" field. */
export const enquiryOptions: EnquiryOption[] = [
  { value: 'campus-mun', label: 'Campus MUN Immersion Programme' },
  { value: 'glp', label: 'Global Leadership Programme (GLP)' },
  { value: 'placement-training', label: 'Placement Training' },
  { value: 'public-speaking', label: 'Public Speaking and Communication Training' },
  { value: 'personality-leadership', label: 'Personality and Leadership Development' },
  { value: 'partnership', label: 'Institutional Partnership' },
  { value: 'general', label: 'General Enquiry' },
]
