import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Check, ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { FaGooglePlay } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import {
  TBR_CONTENT,
  TBR_LOCALES,
  TBR_PATH_BY_LOCALE,
  type TbrContent,
  type TbrLocale
} from '@/pages/tbrContent'
import '@/styles/tbr.css'

export const PRIVACY_POLICY_URL =
  'https://itziarurbieta.notion.site/Privacy-Policy-TBR-3ce1096e5d548048a7f6e46044906eb8'

// Absolute so these links still work if this page is served on its own.
const PORTFOLIO_URL = 'https://itziarurbieta.dev'
const UNEED_URL = 'https://www.uneed.best/tool/tbr'
const UNEED_BADGE_SRC = 'https://www.uneed.best/EMBED3.png'
const TBR_FAVICON = { href: '/tbr/icon.png', type: 'image/png' }
const FRAUNCES_STYLESHEET =
  'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap'

const usePageMetadata = (locale: TbrLocale, content: TbrContent) => {
  useEffect(() => {
    const root = document.documentElement
    const previousTitle = document.title
    const previousLang = root.lang
    document.title = content.pageTitle
    root.lang = locale

    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    const previousFavicon = favicon && { href: favicon.href, type: favicon.type }
    if (favicon) Object.assign(favicon, TBR_FAVICON)

    const alternateLinks = TBR_LOCALES.map((alternateLocale) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = alternateLocale
      link.href = `${PORTFOLIO_URL}${TBR_PATH_BY_LOCALE[alternateLocale]}`
      document.head.appendChild(link)
      return link
    })

    return () => {
      document.title = previousTitle
      root.lang = previousLang
      if (favicon && previousFavicon) Object.assign(favicon, previousFavicon)
      alternateLinks.forEach((link) => link.remove())
    }
  }, [locale, content.pageTitle])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [locale])
}

const GooglePlayButton = ({ content }: { content: TbrContent }) => (
  <a
    href={content.googlePlayUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={content.playAriaLabel}
    className="inline-flex items-center gap-3 rounded-full bg-[var(--tbr-green)] px-6 py-3 text-white transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--tbr-green)]"
  >
    <FaGooglePlay className="size-5" aria-hidden="true" />
    <span className="text-left leading-tight">
      <span className="block text-[0.65rem] font-medium tracking-wide uppercase opacity-85">
        {content.playBadgeTop}
      </span>
      <span className="block text-base font-semibold tracking-wide">
        Google Play
      </span>
    </span>
  </a>
)

const LanguageSwitcher = ({ locale }: { locale: TbrLocale }) => (
  <nav aria-label="Language" className="flex justify-end gap-1 text-sm">
    {TBR_LOCALES.map((option) => {
      const isCurrent = option === locale
      return (
        <Link
          key={option}
          to={TBR_PATH_BY_LOCALE[option]}
          hrefLang={option}
          lang={option}
          aria-current={isCurrent ? 'page' : undefined}
          aria-label={TBR_CONTENT[option].languageName}
          className={`rounded-full px-2.5 py-1 font-semibold uppercase transition-colors focus-visible:outline-2 focus-visible:outline-[var(--tbr-green)] ${
            isCurrent
              ? 'bg-[var(--tbr-green-soft)] text-[var(--tbr-green-deep)]'
              : 'text-[var(--tbr-muted)] hover:text-[var(--tbr-green)]'
          }`}
        >
          {option}
        </Link>
      )
    })}
  </nav>
)

const CAROUSEL_BUTTON_CLASS =
  'rounded-full p-2 text-[var(--tbr-green)] transition-colors hover:bg-[var(--tbr-green-soft)] disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-[var(--tbr-green)]'

const ScreenshotCarousel = ({ content }: { content: TbrContent }) => {
  const listRef = useRef<HTMLUListElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const { screenshots } = content
  const lastIndex = screenshots.length - 1

  const slides = () => Array.from(listRef.current?.children ?? []) as HTMLElement[]

  const handleScroll = () => {
    const list = listRef.current
    if (!list) return
    const center = list.scrollLeft + list.clientWidth / 2
    const distances = slides().map((slide) => Math.abs(slide.offsetLeft + slide.clientWidth / 2 - center))
    setActiveIndex(distances.indexOf(Math.min(...distances)))
  }

  const showSlide = (index: number) => {
    const list = listRef.current
    const slide = slides()[index]
    if (!list || !slide) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({
      left: slide.offsetLeft - (list.clientWidth - slide.clientWidth) / 2,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    })
  }

  return (
    <>
      <ul
        ref={listRef}
        onScroll={handleScroll}
        style={{ '--tbr-screenshot-count': screenshots.length } as CSSProperties}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:gap-6 lg:mx-0 lg:grid lg:grid-cols-[repeat(var(--tbr-screenshot-count),minmax(0,1fr))] lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {screenshots.map((screenshot) => (
          <li
            key={screenshot.src}
            className="w-[62%] shrink-0 snap-center sm:w-[40%] md:w-[30%] lg:w-auto"
          >
            <img
              src={screenshot.src}
              alt={screenshot.alt}
              loading="lazy"
              decoding="async"
              width={621}
              height={1104}
              className="h-auto w-full rounded-2xl border border-[var(--tbr-border)]"
            />
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-center gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => showSlide(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label={content.previousScreenshot}
          className={CAROUSEL_BUTTON_CLASS}
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot.src}
            type="button"
            onClick={() => showSlide(index)}
            aria-label={`${content.showScreenshot} ${index + 1}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            className="flex size-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--tbr-green)]"
          >
            <span
              className={`block size-2 rounded-full transition-colors ${
                index === activeIndex ? 'bg-[var(--tbr-green)]' : 'bg-[var(--tbr-muted)] opacity-40'
              }`}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => showSlide(activeIndex + 1)}
          disabled={activeIndex === lastIndex}
          aria-label={content.nextScreenshot}
          className={CAROUSEL_BUTTON_CLASS}
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </>
  )
}

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="tbr-display mb-8 text-center md:mb-12 text-3xl font-bold text-[var(--tbr-green-deep)] md:text-4xl">
    {children}
  </h2>
)

export const Tbr = ({ locale = 'en' }: { locale?: TbrLocale }) => {
  const content = TBR_CONTENT[locale]
  usePageMetadata(locale, content)

  return (
    <div className="tbr-page min-h-screen overflow-x-hidden">
      <link rel="stylesheet" href={FRAUNCES_STYLESHEET} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-md focus:bg-[var(--tbr-green)] focus:px-4 focus:py-2 focus:text-white"
      >
        {content.skipToContent}
      </a>

      <header className="px-4 pt-4">
        <LanguageSwitcher locale={locale} />
      </header>

      <main id="main-content" tabIndex={-1} className="focus:outline-hidden">
        <section id="hero" className="px-4 pt-10 pb-14">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <img
              src="/tbr/icon.png"
              alt={content.iconAlt}
              width={80}
              height={80}
              className="mx-auto size-20 rounded-2xl opacity-0 animate-fade-in"
            />
            <h1 className="tbr-display text-7xl font-bold text-[var(--tbr-green-deep)] md:text-8xl opacity-0 animate-fade-in-delay-1">
              TBR
            </h1>
            <p className="text-sm font-semibold tracking-[0.2em] text-[var(--tbr-green)] uppercase opacity-0 animate-fade-in-delay-1">
              {content.label}
            </p>
            <p className="tbr-display mx-auto max-w-3xl text-balance text-2xl font-semibold md:text-3xl opacity-0 animate-fade-in-delay-2">
              {content.tagline}
            </p>
            <div className="flex flex-col items-center gap-5 pt-4 opacity-0 animate-fade-in-delay-3">
              <GooglePlayButton content={content} />
              <p className="text-sm text-[var(--tbr-muted)]">
                {content.availability}
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="screenshots-heading" className="px-4 pb-10 md:pb-16">
          <div className="mx-auto max-w-5xl">
            <h2 id="screenshots-heading" className="sr-only">
              {content.screenshotsHeading}
            </h2>
            <ScreenshotCarousel content={content} />
          </div>
        </section>

        <section id="features" className="px-4 py-10 md:py-16">
          <div className="mx-auto max-w-5xl">
            <SectionTitle>{content.featuresTitle}</SectionTitle>
            <ul className="grid grid-cols-1 gap-5 text-left md:grid-cols-2">
              {content.features.map(({ icon: Icon, title, description }) => (
                <li
                  key={title}
                  className="flex items-start gap-4 rounded-2xl border border-[var(--tbr-border)] bg-[var(--tbr-surface)] p-6"
                >
                  <span className="shrink-0 rounded-full bg-[var(--tbr-green-soft)] p-3">
                    <Icon
                      className="size-6 text-[var(--tbr-green-deep)]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <h3 className="tbr-display text-lg font-semibold">
                      {title}
                    </h3>
                    <p className="text-[var(--tbr-muted)]">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="pricing" className="px-4 py-10 md:py-16">
          <div className="mx-auto max-w-5xl">
            <SectionTitle>{content.pricingTitle}</SectionTitle>
            <div className="grid grid-cols-1 gap-6 text-left md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--tbr-border)] bg-[var(--tbr-surface)] p-8">
                <h3 className="tbr-display mb-1 text-2xl font-bold">
                  {content.freeTitle}
                </h3>
                <p className="mb-6 text-[var(--tbr-muted)]">
                  {content.freeSubtitle}
                </p>
                <ul className="space-y-3">
                  {content.freeFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 size-5 shrink-0 text-[var(--tbr-green)]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border-2 border-[var(--tbr-green)] bg-[var(--tbr-surface)] p-8">
                <div className="mb-1 flex items-center gap-3">
                  <h3 className="tbr-display text-2xl font-bold">
                    {content.proTitle}
                  </h3>
                  <span className="rounded-full bg-[var(--tbr-green-soft)] px-2.5 py-0.5 text-xs font-bold tracking-wide text-[var(--tbr-green-deep)] uppercase">
                    {content.proBadge}
                  </span>
                </div>
                <p className="mb-6 text-[var(--tbr-muted)]">
                  {content.proSubtitle}
                </p>
                <ul className="space-y-6">
                  {content.proFeatures.map(
                    ({ icon: Icon, title, description }) => (
                      <li key={title} className="flex items-start gap-4">
                        <span className="shrink-0 rounded-full bg-[var(--tbr-green-soft)] p-2.5">
                          <Icon
                            className="size-5 text-[var(--tbr-green-deep)]"
                            aria-hidden="true"
                          />
                        </span>
                        <div>
                          <h4 className="tbr-display font-semibold">{title}</h4>
                          <p className="text-sm text-[var(--tbr-muted)]">
                            {description}
                          </p>
                        </div>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="privacy" className="px-4 py-10 md:py-16">
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="tbr-display text-3xl font-bold text-[var(--tbr-green-deep)] md:text-4xl">
              {content.privacyTitle}
            </h2>
            <p className="text-[var(--tbr-muted)]">{content.privacyBody}</p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <GooglePlayButton content={content} />
              <a
                href={PRIVACY_POLICY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-[var(--tbr-green)] px-6 py-3 font-semibold text-[var(--tbr-green)] transition-colors hover:bg-[var(--tbr-green-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--tbr-green)]"
              >
                {content.privacyLink}
                <span className="sr-only"> {content.opensInNewTab}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--tbr-border)] px-4 py-8 text-center">
        <a
          href={UNEED_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mb-6 inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--tbr-green)]"
        >
          <img src={UNEED_BADGE_SRC} alt="Launching Soon on Uneed" width={250} className="h-auto w-[250px]" loading="lazy" />
        </a>
        <p className="text-sm text-[var(--tbr-muted)]">
          {content.madeWith}{' '}
          <Heart
            className="inline size-4 -translate-y-px fill-[var(--tbr-green)] text-[var(--tbr-green)]"
            aria-label={content.love}
          />{' '}
          {content.by}{' '}
          <a
            href={PORTFOLIO_URL}
            className="font-semibold text-[var(--tbr-green)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tbr-green)]"
          >
            Itziar Urbieta
          </a>{' '}
          &middot; &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  )
}
