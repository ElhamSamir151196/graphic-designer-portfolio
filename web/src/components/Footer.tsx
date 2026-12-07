import { useLocale } from '../lib/LocaleContext'
import type { SiteSettings } from '../lib/types'
import { SECTION_IDS } from './Header'

export function Footer({ settings }: { settings: SiteSettings | null }) {
  const { locale, ui, t } = useLocale()
  const watermark = [settings?.brandName?.en, settings?.ownerName?.en].filter(Boolean).join(' • ').toUpperCase()

  return (
    <>
      {/* Torn-paper edge */}
      <div className="-mb-px w-full overflow-hidden leading-none text-ink select-none" aria-hidden>
        <svg className="block h-6 w-full sm:h-9" fill="currentColor" preserveAspectRatio="none" viewBox="0 0 1440 48">
          <path d="M0,28 L65,12 L130,32 L210,10 L295,30 L380,14 L465,34 L550,12 L635,28 L720,8 L810,30 L895,14 L980,32 L1065,10 L1150,28 L1235,12 L1320,30 L1390,14 L1440,26 L1440,48 L0,48 Z" />
        </svg>
      </div>
      <footer className="bg-ink px-4 pt-8 pb-10 text-paper sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/12 pb-8 md:flex-row md:items-center">
            <div>
              <div className="text-lg font-black text-paper">
                {t(settings?.brandName)} {locale === 'ar' && settings?.brandName?.en && <span className="font-en text-mustard">({settings.brandName.en})</span>}
              </div>
              {settings?.footerText && <div className="mt-1 text-xs font-bold text-paper/70">{t(settings.footerText)}</div>}
            </div>
            <nav aria-label={ui.navLabel} className="flex flex-wrap items-center gap-4 text-xs font-extrabold text-paper/80">
              {SECTION_IDS.map((id) => (
                <a key={id} href={`#${id}`} className="transition hover:text-mustard">{ui.nav[id]}</a>
              ))}
            </nav>
          </div>
          <div className="flex flex-col items-center justify-between gap-4 pt-6 sm:flex-row">
            <div className="font-display text-2xl font-bold tracking-wider text-white/15 uppercase select-none sm:text-4xl" dir="ltr" aria-hidden>
              {watermark}
            </div>
            <div className="text-center text-xs font-bold text-paper/75">
              {[settings?.whatsappDisplay, settings?.email].filter(Boolean).map((v, i) => (
                <span key={v}>
                  {i > 0 && ' • '}
                  <span className="font-en" dir="ltr">{v}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
