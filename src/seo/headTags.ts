import { TBR_LOCALES, TBR_PATH_BY_LOCALE } from '../pages/tbrContent'

export const SITE_URL = 'https://itziarurbieta.dev'

export const HOME_PATH = '/'

export const PAGE_PATHS = [HOME_PATH, ...TBR_LOCALES.map((locale) => TBR_PATH_BY_LOCALE[locale])]

const TBR_PATHS = new Set(Object.values(TBR_PATH_BY_LOCALE))

const toAbsoluteUrl = (path: string) => (path === HOME_PATH ? `${SITE_URL}/` : `${SITE_URL}${path}`)

export const buildHeadTags = (path: string): string => {
  const canonical = `<link rel="canonical" href="${toAbsoluteUrl(path)}" />`
  if (!TBR_PATHS.has(path)) return canonical

  const alternates = TBR_LOCALES.map(
    (locale) =>
      `<link rel="alternate" hreflang="${locale}" href="${toAbsoluteUrl(TBR_PATH_BY_LOCALE[locale])}" />`
  )
  return [canonical, ...alternates].join('\n    ')
}

export const injectHeadTags = (html: string, path: string): string => {
  if (!html.includes('</head>')) throw new Error('index.html has no </head> to inject SEO tags into')
  return html.replace('</head>', `  ${buildHeadTags(path)}\n  </head>`)
}

// Where each page's HTML lives in the build output; Vercel rewrites each route to its own file.
export const outputFileForPath = (path: string): string =>
  path === HOME_PATH ? 'index.html' : `${path.slice(1)}/index.html`
