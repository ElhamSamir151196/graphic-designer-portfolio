import { useLocale } from '../lib/LocaleContext'
import type { HomePage, SiteSettings } from '../lib/types'
import { SanityImg, cycle } from './ui'

const statColors = ['text-ink', 'text-crimson', 'text-tealPrint'] as const

export function About({ home, settings }: { home: HomePage | null; settings: SiteSettings | null }) {
  const { ui, t } = useLocale()
  const caption = [settings?.ownerName?.en, settings?.brandName?.en].filter(Boolean).join(' • ')

  return (
    <section id="about" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
      {/* Floating sticky note (desktop decoration) */}
      <div className="pointer-events-none absolute top-6 end-4 hidden w-44 -rotate-6 rounded-2xl border border-ink/15 bg-skyNote p-3 shadow-md xl:block">
        <div className="red-pin -top-2 left-1/2 -translate-x-1/2" />
        <div className="text-[11px] font-black text-ink">{ui.printReady}</div>
        <div className="mt-0.5 font-en text-[11px] font-bold text-ink/75" dir="ltr">CMYK • Bleed • PDF/X-1a</div>
      </div>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Polaroid character card */}
        <div className="relative lg:col-span-5">
          <div className="washi-tape -top-3 right-8 h-6 w-28 -rotate-3 rounded-xs" />
          <div className="red-pin top-3 left-6" />
          <div className="scrap-card relative -rotate-[1.3deg] rounded-3xl p-4 hover:rotate-0 sm:p-5">
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-ink/15 bg-cream">
              {home?.characterImage?.asset ? (
                <SanityImg image={home.characterImage} width={560} eager alt={t(home.characterImage.alt) ?? ui.characterAlt} className="h-full w-full object-cover" />
              ) : (
                <CharacterFallback mark={settings?.logoMark ?? 'BD'} />
              )}
            </div>
            <div className="mt-4">
              <div className="font-display text-base leading-tight font-bold text-ink sm:text-lg" dir="ltr">{caption}</div>
              <div className="text-xs font-bold text-muted">{t(home?.characterCaption)}</div>
            </div>
          </div>
        </div>

        {/* Bio + stats */}
        <div className="relative lg:col-span-7">
          <div className="washi-tape -top-2.5 left-10 hidden h-5 w-32 rotate-2 rounded-xs bg-pinkNote/90 sm:block" />
          <div className="scrap-card rotate-[0.4deg] rounded-3xl p-6 sm:p-8">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-crimson/25 bg-crimson/12 px-3 py-1 text-xs font-black text-crimson">
                {ui.aboutBadge} • {t(settings?.brandName)}
              </span>
              {home?.experienceBadge && (
                <span className="rounded-full border border-ink/15 bg-mustard/50 px-3 py-1 text-xs font-extrabold text-ink">{t(home.experienceBadge)}</span>
              )}
            </div>

            <div className="mb-2" aria-hidden>
              <span className="font-display text-3xl font-bold tracking-tight text-ink uppercase sm:text-5xl">PORTFOLIO</span>
              <span className="ms-2 inline-block rounded-lg bg-ink px-2.5 py-0.5 align-middle font-en text-xs font-extrabold text-mustard sm:text-sm">
                {(settings?.brandName?.en ?? 'Book Design').toUpperCase()}
              </span>
            </div>

            <h1 className="mb-3 text-xl leading-snug font-black text-ink sm:text-2xl">{t(home?.headline)}</h1>
            <p className="mb-6 text-sm leading-relaxed whitespace-pre-line text-muted sm:text-base">{t(home?.bio)}</p>

            {!!home?.stats?.length && (
              <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
                {home.stats.map((s, i) => (
                  <div key={s._key} className="rounded-2xl border border-ink/12 bg-cream p-3.5 text-center sm:p-4">
                    <div className={`font-display text-2xl font-bold sm:text-3xl ${cycle(statColors, i)}`} dir="ltr">{s.value}</div>
                    <div className="mt-0.5 text-xs font-extrabold text-muted">{t(s.label)}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <a href="#work" className="rounded-2xl bg-ink px-5 py-3 text-xs font-black text-paper shadow-xs transition hover:bg-crimson sm:text-sm">
                {ui.viewWork}
              </a>
              <a href="#contact" className="rounded-2xl border border-ink/20 bg-mustard px-5 py-3 text-xs font-black text-ink transition hover:bg-mustard-hover sm:text-sm">
                {ui.startProject}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Shown until a character image is uploaded in the Studio. */
function CharacterFallback({ mark }: { mark: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-paper to-cream p-5">
      <div className="flex h-36 w-36 rotate-3 items-center justify-center rounded-[2rem] border-2 border-ink bg-mustard font-display text-6xl font-bold text-ink shadow-md">
        {mark}
      </div>
    </div>
  )
}
