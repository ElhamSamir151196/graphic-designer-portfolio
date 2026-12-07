import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { dirFor, t as pick, ui, type Locale, type Localized, type UI } from './i18n'

type Ctx = { locale: Locale; ui: UI; t: <T>(v: Localized<T> | undefined | null) => T | undefined }
const LocaleContext = createContext<Ctx | null>(null)

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dirFor(locale)
  }, [locale])

  return (
    <LocaleContext.Provider value={{ locale, ui: ui[locale], t: (v) => pick(v, locale) }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside <LocaleProvider>')
  return ctx
}
