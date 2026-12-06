interface ImportMetaEnv {
  /** Public production URL, e.g. https://www.example.com (used for canonical and social tags). */
  readonly VITE_SITE_URL?: string
  /** Form-handling endpoint that accepts a JSON POST. See src/services/enquiry.ts. */
  readonly VITE_ENQUIRY_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
