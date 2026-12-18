import { TBR_CONTENT, TBR_LOCALES, TBR_PATH_BY_LOCALE, type TbrLocale } from '../pages/tbrContent'

export const SITE_URL = 'https://itziarurbieta.dev'

export const HOME_PATH = '/'

export const PAGE_PATHS = [HOME_PATH, ...TBR_LOCALES.map((locale) => TBR_PATH_BY_LOCALE[locale])]

const TBR_OG_IMAGE = { url: `${SITE_URL}/tbr/og-image.png`, width: 1024, height: 500 }

const toAbsoluteUrl = (path: string) => (path === HOME_PATH ? `${SITE_URL}/` : `${SITE_URL}${path}`)

const tbrLocaleForPath = (path: string): TbrLocale | undefined =>
  TBR_LOCALES.find((locale) => TBR_PATH_BY_LOCALE[locale] === path)

const escapeAttribute = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Replaces exactly one existing tag, so a template change can't silently leave the home value or add a duplicate.
const replaceOnce = (html: string, pattern: RegExp, replacement: string): string => {
  const matches = html.match(new RegExp(pattern.source, 'g')) ?? []
  if (matches.length !== 1) {
    throw new Error(`Expected exactly one match for ${pattern} in index.html, found ${matches.length}`)
  }
  return html.replace(pattern, () => replacement)
}

const setMeta = (html: string, attribute: 'name' | 'property', key: string, value: string) =>
  replaceOnce(
    html,
    new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/>`),
    `<meta ${attribute}="${key}" content="${escapeAttribute(value)}" />`
  )

const buildLinkTags = (path: string): string => {
  const canonical = `<link rel="canonical" href="${toAbsoluteUrl(path)}" />`
  if (!tbrLocaleForPath(path)) return canonical

  const alternates = TBR_LOCALES.map(
    (locale) =>
      `<link rel="alternate" hreflang="${locale}" href="${toAbsoluteUrl(TBR_PATH_BY_LOCALE[locale])}" />`
  )
  return [canonical, ...alternates].join('\n    ')
}

const applyTbrMetadata = (html: string, locale: TbrLocale): string => {
  const { pageTitle, metaDescription } = TBR_CONTENT[locale]
  const tags: [attribute: 'name' | 'property', key: string, value: string][] = [
    ['name', 'description', metaDescription],
    ['property', 'og:title', pageTitle],
    ['property', 'og:description', metaDescription],
    ['property', 'og:image', TBR_OG_IMAGE.url],
    ['property', 'og:image:width', String(TBR_OG_IMAGE.width)],
    ['property', 'og:image:height', String(TBR_OG_IMAGE.height)],
    ['name', 'twitter:title', pageTitle],
    ['name', 'twitter:description', metaDescription],
    ['name', 'twitter:image', TBR_OG_IMAGE.url]
  ]
  const withMeta = tags.reduce((result, [attribute, key, value]) => setMeta(result, attribute, key, value), html)
  const withTitle = replaceOnce(withMeta, /<title>[^<]*<\/title>/, `<title>${escapeAttribute(pageTitle)}</title>`)
  return replaceOnce(withTitle, /<html lang="[^"]*">/, `<html lang="${locale}">`)
}

export const renderPageHtml = (template: string, path: string): string => {
  const withUrl = setMeta(template, 'property', 'og:url', toAbsoluteUrl(path))
  const locale = tbrLocaleForPath(path)
  const withMetadata = locale ? applyTbrMetadata(withUrl, locale) : withUrl
  return replaceOnce(withMetadata, /<\/head>/, `  ${buildLinkTags(path)}\n  </head>`)
}

// Where each page's HTML lives in the build output; Vercel rewrites each route to its own file.
export const outputFileForPath = (path: string): string =>
  path === HOME_PATH ? 'index.html' : `${path.slice(1)}/index.html`
