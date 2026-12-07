import { useEffect } from 'react'
import type { PageMeta } from '@/data/seo'
import { siteConfig } from '@/data/site'

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

interface SeoProps {
  meta: PageMeta
  noIndex?: boolean
}

/** Keeps the document title and meta tags in sync with the current page. */
export function Seo({ meta, noIndex = false }: SeoProps) {
  useEffect(() => {
    const origin = siteConfig.siteUrl || `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}`
    const url = `${origin}${meta.path}`

    document.title = meta.title
    upsertMeta('name', 'description', meta.description)
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('property', 'og:title', meta.title)
    upsertMeta('property', 'og:description', meta.description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('name', 'twitter:title', meta.title)
    upsertMeta('name', 'twitter:description', meta.description)
    upsertCanonical(url)
  }, [meta, noIndex])

  return null
}
