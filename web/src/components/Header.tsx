import { useLocale } from '../lib/LocaleContext'
import { pathFor } from '../lib/i18n'
import type { SiteSettings } from '../lib/types'

export const SECTION_IDS = ['about', 'work', 'services', 'workflow', 'finance', 'prepress', 'contact'] as const

export function Header({ settings }: { settings: SiteSettings | null }) {
  const { locale, ui, t } = useLocale()
  const other = locale === 'ar' ? 'en' : 'ar'
  const primary = t(settings?.brandName)
  const secondary = locale === 'ar' ? settings?.brandName?.en : undefined

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/95 shadow-xs backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-3">
          <a href="#about" className="group flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink font-display text-base font-bold text-mustard shadow-xs transition group-hover:bg-crimson group-hover:text-white">
              {settings?.logoMark ?? 'BD'}
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-base leading-none font-black text-ink sm:text-lg">
                <span>{primary}</span>
                {secondary && <span className="font-en text-xs font-extrabold tracking-wide text-crimson">({secondary})</span>}
              </div>
              <div className="mt-0.5 text-[11px] font-bold text-muted">
                {[t(settings?.ownerName), t(settings?.tagline)].filter(Boolean).join(' • ')}
              </div>
            </div>
          </a>
          <LangSwitch href={pathFor(other)} label={ui.switchLang} lang={other} className="lg:hidden" />
        </div>

        <nav aria-label={ui.navLabel} className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {SECTION_IDS.map((id) =>
            id === 'contact' ? (
              <a key={id} href={`#${id}`} className="shrink-0 rounded-xl bg-ink px-3 py-1.5 text-xs font-extrabold text-paper transition hover:bg-crimson">
                {ui.nav[id]}
              </a>
            ) : (
              <a key={id} href={`#${id}`} className="shrink-0 rounded-xl border border-ink/12 bg-cream px-3 py-1.5 text-xs font-extrabold text-ink transition hover:bg-mustard/60">
                {ui.nav[id]}
              </a>
            ),
          )}
          <LangSwitch href={pathFor(other)} label={ui.switchLang} lang={other} className="ms-1 hidden lg:inline-flex" />
        </nav>
      </div>
    </header>
  )
}

function LangSwitch({ href, label, lang, className = '' }: { href: string; label: string; lang: string; className?: string }) {
  return (
    <a
      href={href}
      hrefLang={lang}
      lang={lang}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-ink/20 bg-mustard px-3.5 py-1.5 text-xs font-black text-ink transition hover:bg-mustard-hover ${className}`}
    >
      <span aria-hidden>🌐</span>
      {label}
    </a>
  )
}
