import { useState, type FormEvent } from 'react'
import { useLocale } from '../lib/LocaleContext'
import type { HomePage, SiteSettings } from '../lib/types'
import { Pill } from './ui'

/**
 * Contact cards + "quick note" form. The form does not store anything: it composes
 * a message and opens WhatsApp or the visitor's email app. No data is written to Sanity.
 */
export function Contact({ home, settings }: { home: HomePage | null; settings: SiteSettings | null }) {
  const { ui, t } = useLocale()
  const heading = home?.contactSection
  const title = t(heading?.title) ?? ''
  const types = (home?.projectTypes ?? []).map((p) => t(p)).filter(Boolean) as string[]
  const wa = settings?.whatsapp
  const email = settings?.email

  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [details, setDetails] = useState('')

  const message = () =>
    [ui.msgGreeting, '', `${ui.msgName}: ${name}`, `${ui.msgType}: ${type || types[0] || ''}`, `${ui.msgDetails}: ${details}`].join('\n')

  const sendWhatsapp = (e: FormEvent) => {
    e.preventDefault()
    if (!wa) return
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(message())}`, '_blank', 'noopener,noreferrer')
  }

  const sendEmail = (form: HTMLFormElement | null) => {
    if (!email || !form?.reportValidity()) return
    const subject = `${type || types[0] || ''} — ${name}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message())}`
  }

  // Colour the trailing question mark like the design.
  const lastChar = title.slice(-1)
  const titleNode = lastChar === '؟' || lastChar === '?' ? <>{title.slice(0, -1)}<span className="text-crimson">{lastChar}</span></> : title

  const field = 'w-full rounded-xl border border-ink/20 bg-white/90 px-3.5 py-2.5 text-sm font-bold text-ink focus:border-crimson focus:outline-none'

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 pb-20 sm:px-6">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {t(heading?.eyebrow) && <Pill tone="crimson">{t(heading?.eyebrow)}</Pill>}
          <h2 className="mb-3 text-3xl leading-tight font-black text-ink sm:text-4xl">{titleNode}</h2>
          {t(heading?.intro) && <p className="mb-6 text-sm leading-relaxed text-muted">{t(heading?.intro)}</p>}

          <div className="space-y-3.5">
            {wa && (
              <ContactCard
                label={ui.whatsappLabel}
                value={settings?.whatsappDisplay ?? wa}
                href={`https://wa.me/${wa}`}
                actionLabel={ui.whatsappChat}
                actionClass="bg-whatsapp hover:bg-whatsapp-hover text-white"
                valueClass="text-base sm:text-lg hover:text-whatsapp"
              />
            )}
            {email && (
              <ContactCard
                label={ui.emailLabel}
                value={email}
                href={`mailto:${email}`}
                actionLabel={ui.sendEmail}
                actionClass="bg-ink text-paper hover:bg-crimson"
                valueClass="truncate text-xs sm:text-sm hover:text-crimson"
              />
            )}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="washi-tape -top-3 right-12 h-5.5 w-28 -rotate-2 rounded-xs bg-mustard" />
          <form onSubmit={sendWhatsapp} className="scrap-card legal-pad rotate-[0.4deg] rounded-3xl p-6 ps-10 sm:p-8 sm:ps-12">
            <div className="mb-5 flex items-center justify-between gap-2">
              <h3 className="text-lg font-black text-ink sm:text-xl">{ui.noteTitle}</h3>
              <span className="font-en text-xs font-extrabold text-muted" dir="ltr">
                {(settings?.brandName?.en ?? 'Book Design').toUpperCase()} • DESK
              </span>
            </div>
            <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inq-name" className="mb-1 block text-xs font-black text-ink">{ui.nameLabel}</label>
                <input id="inq-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder={ui.namePlaceholder} className={field} />
              </div>
              <div>
                <label htmlFor="inq-type" className="mb-1 block text-xs font-black text-ink">{ui.typeLabel}</label>
                <select id="inq-type" value={type || types[0] || ''} onChange={(e) => setType(e.target.value)} className={field}>
                  {types.map((ty) => (
                    <option key={ty} value={ty}>{ty}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mb-5">
              <label htmlFor="inq-msg" className="mb-1 block text-xs font-black text-ink">{ui.detailsLabel}</label>
              <textarea id="inq-msg" required rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder={ui.detailsPlaceholder} className={field} />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {wa && (
                <button type="submit" className="cursor-pointer rounded-2xl bg-whatsapp px-5 py-3 text-xs font-black text-white shadow-xs transition hover:bg-whatsapp-hover sm:text-sm">
                  {ui.sendWhatsapp}
                </button>
              )}
              {email && (
                <button type="button" onClick={(e) => sendEmail(e.currentTarget.form)} className="cursor-pointer rounded-2xl bg-ink px-5 py-3 text-xs font-black text-paper transition hover:bg-crimson sm:text-sm">
                  {ui.sendMail}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

function ContactCard(props: { label: string; value: string; href: string; actionLabel: string; actionClass: string; valueClass: string }) {
  const { ui } = useLocale()
  const [copied, setCopied] = useState(false)
  const external = props.href.startsWith('http')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked: ignore */
    }
  }

  return (
    <div className="scrap-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
      <div className="min-w-0 grow">
        <div className="text-xs font-extrabold text-muted">{props.label}</div>
        <a href={props.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} dir="ltr" className={`block text-start font-en font-extrabold text-ink transition ${props.valueClass}`}>
          {props.value}
        </a>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button type="button" onClick={copy} aria-live="polite" className="cursor-pointer rounded-xl border border-ink/15 bg-cream px-3 py-2 text-xs font-extrabold text-ink transition hover:bg-ink hover:text-paper">
          {copied ? ui.copied : ui.copy}
        </button>
        <a href={props.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`rounded-xl px-4 py-2 text-xs font-black transition ${props.actionClass}`}>
          {props.actionLabel}
        </a>
      </div>
    </div>
  )
}
