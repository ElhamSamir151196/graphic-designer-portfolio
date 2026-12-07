import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocale } from '../lib/LocaleContext'
import type { Project } from '../lib/types'
import { SanityImg } from './ui'

/** Lightbox to flip through a project's pages, with zoom and keyboard support. */
export function ProjectViewer({ project, onClose }: { project: Project; onClose: () => void }) {
  const { locale, ui, t } = useLocale()
  const pages = project.pages?.length ? project.pages : project.coverImage ? [{ ...project.coverImage, _key: 'cover' }] : []
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const go = useCallback(
    (delta: number) => {
      setZoom(false)
      setIndex((i) => Math.min(pages.length - 1, Math.max(0, i + delta)))
    },
    [pages.length],
  )

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'

    // In RTL, the "next" page is to the left.
    const nextKey = locale === 'ar' ? 'ArrowLeft' : 'ArrowRight'
    const prevKey = locale === 'ar' ? 'ArrowRight' : 'ArrowLeft'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === nextKey) go(1)
      else if (e.key === prevKey) go(-1)
      else if (e.key === 'Tab' && dialogRef.current) {
        // Keep focus inside the dialog.
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])')
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [go, locale, onClose])

  const page = pages[index]
  const title = t(project.title)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-3 backdrop-blur-xs sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div ref={dialogRef} className="scrap-card relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-paper p-5 sm:p-7">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={ui.close}
          className="absolute top-4 left-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-cream text-lg text-ink transition hover:bg-crimson hover:text-white"
        >
          ✕
        </button>

        <div className="mb-4 pe-12">
          {project.categoryTitle && (
            <span className="mb-1.5 inline-block rounded-full bg-mustard/55 px-3 py-0.5 text-[11px] font-black text-ink">{t(project.categoryTitle)}</span>
          )}
          <h2 id="viewer-title" className="text-xl font-black text-ink sm:text-2xl">{title}</h2>
          <p className="mt-1 text-sm text-muted">{t(project.summary)}</p>
        </div>

        {page && (
          <div className={`relative rounded-2xl border border-ink/12 bg-cream ${zoom ? 'max-h-[65vh] overflow-auto' : 'overflow-hidden'}`}>
            <button
              type="button"
              onClick={() => setZoom((z) => !z)}
              aria-label={zoom ? ui.zoomOut : ui.zoomIn}
              className={`block w-full ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
            >
              <SanityImg
                key={page._key}
                image={page}
                width={zoom ? 2000 : 1000}
                eager
                alt={t(page.alt) ?? `${title} — ${ui.pageOf(index + 1, pages.length)}`}
                className={zoom ? 'w-[200%] max-w-none' : 'mx-auto max-h-[60vh] w-auto object-contain'}
              />
            </button>
          </div>
        )}

        {pages.length > 1 && (
          <>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button type="button" onClick={() => go(-1)} disabled={index === 0} className="cursor-pointer rounded-xl border border-ink/15 bg-cream px-4 py-2 text-xs font-black text-ink transition hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-40">
                {locale === 'ar' ? '→' : '←'} {ui.prev}
              </button>
              <span className="text-xs font-extrabold text-muted" aria-live="polite">{ui.pageOf(index + 1, pages.length)}</span>
              <button type="button" onClick={() => go(1)} disabled={index === pages.length - 1} className="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-black text-paper transition hover:bg-crimson disabled:cursor-not-allowed disabled:opacity-40">
                {ui.next} {ui.arrow}
              </button>
            </div>
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
              {pages.map((p, i) => (
                <button
                  key={p._key}
                  type="button"
                  onClick={() => { setZoom(false); setIndex(i) }}
                  aria-label={ui.pageOf(i + 1, pages.length)}
                  aria-current={i === index}
                  className={`h-16 w-12 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition ${i === index ? 'border-crimson' : 'border-ink/15 opacity-70 hover:opacity-100'}`}
                >
                  <SanityImg image={p} width={96} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
