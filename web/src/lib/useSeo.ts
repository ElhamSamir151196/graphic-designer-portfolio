import { useEffect } from 'react'
import { t, type Locale } from './i18n'
import type { SiteSettings } from './types'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function setAlternate(hreflang: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = 'alternate'
    el.hreflang = hreflang
    document.head.appendChild(el)
  }
  el.href = href
}

/** Title, description, Open Graph and hreflang links from Site settings. */
export function useSeo(settings: SiteSettings | null | undefined, locale: Locale) {
  useEffect(() => {
    if (!settings) return
    const title = t(settings.seoTitle, locale) ?? t(settings.brandName, locale) ?? ''
    const description = t(settings.seoDescription, locale) ?? ''
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:locale', locale === 'ar' ? 'ar_EG' : 'en_US')
    setAlternate('ar', `${location.origin}/`)
    setAlternate('en', `${location.origin}/en`)
    setAlternate('x-default', `${location.origin}/`)
  }, [settings, locale])
}
