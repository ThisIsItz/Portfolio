import { describe, expect, it } from 'vitest'

import TEMPLATE from '../../index.html?raw'
import { TBR_CONTENT } from '../pages/tbrContent'
import { outputFileForPath, PAGE_PATHS, renderPageHtml } from './headTags'

const HOME_TITLE = 'Itziar Urbieta — Product Engineer'

const parse = (html: string) => new DOMParser().parseFromString(html, 'text/html')

const metaContents = (document: Document, selector: string) =>
  Array.from(document.head.querySelectorAll(selector)).map((meta) => meta.getAttribute('content'))

const headOf = (pagePath: string) => parse(renderPageHtml(TEMPLATE, pagePath))

describe('renderPageHtml', () => {
  it.each([
    ['/', 'https://itziarurbieta.dev/'],
    ['/tbr', 'https://itziarurbieta.dev/tbr'],
    ['/tbr/es', 'https://itziarurbieta.dev/tbr/es']
  ])('gives %s one canonical and an og:url that matches it', (pagePath, url) => {
    const document = headOf(pagePath)

    const canonicals = Array.from(document.head.querySelectorAll('link[rel="canonical"]'))
    expect(canonicals.map((link) => link.getAttribute('href'))).toEqual([url])
    expect(metaContents(document, 'meta[property="og:url"]')).toEqual([url])
  })

  it('leaves the home page metadata as it is in index.html', () => {
    const document = headOf('/')

    expect(document.documentElement.lang).toBe('en')
    expect(metaContents(document, 'meta[property="og:title"]')).toEqual([HOME_TITLE])
    expect(document.head.querySelector('link[rel="alternate"]')).toBeNull()
  })

  it.each([
    ['/tbr', 'en'],
    ['/tbr/es', 'es']
  ] as const)('replaces the home metadata on %s with its own, without duplicates', (pagePath, locale) => {
    const { pageTitle, metaDescription } = TBR_CONTENT[locale]
    const html = renderPageHtml(TEMPLATE, pagePath)
    const document = parse(html)

    expect(html).not.toContain(HOME_TITLE)
    expect(document.documentElement.lang).toBe(locale)
    expect(document.querySelectorAll('title')).toHaveLength(1)
    expect(document.title).toBe(pageTitle)
    expect(metaContents(document, 'meta[name="description"]')).toEqual([metaDescription])
    expect(metaContents(document, 'meta[property="og:title"]')).toEqual([pageTitle])
    expect(metaContents(document, 'meta[property="og:description"]')).toEqual([metaDescription])
    expect(metaContents(document, 'meta[property="og:image"]')).toEqual([
      'https://itziarurbieta.dev/tbr/og-image.png'
    ])
    expect(metaContents(document, 'meta[name="twitter:title"]')).toEqual([pageTitle])
    expect(metaContents(document, 'meta[name="twitter:description"]')).toEqual([metaDescription])
    expect(metaContents(document, 'meta[name="twitter:image"]')).toEqual([
      'https://itziarurbieta.dev/tbr/og-image.png'
    ])
  })

  it.each(['/tbr', '/tbr/es'])('links %s to both language versions', (pagePath) => {
    const alternates = Array.from(headOf(pagePath).head.querySelectorAll('link[rel="alternate"]')).map(
      (link) => [link.getAttribute('hreflang'), link.getAttribute('href')]
    )

    expect(alternates).toEqual([
      ['en', 'https://itziarurbieta.dev/tbr'],
      ['es', 'https://itziarurbieta.dev/tbr/es']
    ])
  })

  it('fails loudly when a tag it has to replace is missing from the template', () => {
    const withoutTitle = TEMPLATE.replace(/<title>[^<]*<\/title>/, '')

    expect(() => renderPageHtml(withoutTitle, '/tbr')).toThrow(/title/)
  })
})

describe('outputFileForPath', () => {
  it('maps every page to its own HTML file', () => {
    expect(PAGE_PATHS.map(outputFileForPath)).toEqual(['index.html', 'tbr/index.html', 'tbr/es/index.html'])
  })
})
