import { describe, expect, it } from 'vitest'

import { buildHeadTags, injectHeadTags, outputFileForPath, PAGE_PATHS } from './headTags'

describe('buildHeadTags', () => {
  it('gives the home page only its own canonical', () => {
    expect(buildHeadTags('/')).toBe('<link rel="canonical" href="https://itziarurbieta.dev/" />')
  })

  it('gives each TBR page its own canonical plus both language alternates', () => {
    const englishTags = buildHeadTags('/tbr')
    const spanishTags = buildHeadTags('/tbr/es')

    expect(englishTags).toContain('<link rel="canonical" href="https://itziarurbieta.dev/tbr" />')
    expect(spanishTags).toContain('<link rel="canonical" href="https://itziarurbieta.dev/tbr/es" />')
    for (const tags of [englishTags, spanishTags]) {
      expect(tags).toContain('<link rel="alternate" hreflang="en" href="https://itziarurbieta.dev/tbr" />')
      expect(tags).toContain('<link rel="alternate" hreflang="es" href="https://itziarurbieta.dev/tbr/es" />')
    }
  })
})

describe('injectHeadTags', () => {
  it('adds the tags right before </head>', () => {
    const html = injectHeadTags('<html><head><title>x</title></head><body></body></html>', '/tbr/es')

    expect(html.indexOf('rel="canonical"')).toBeLessThan(html.indexOf('</head>'))
    expect(html.match(/rel="canonical"/g)).toHaveLength(1)
  })

  it('fails loudly when the template has no head', () => {
    expect(() => injectHeadTags('<html></html>', '/')).toThrow()
  })
})

describe('outputFileForPath', () => {
  it('maps every page to its own HTML file', () => {
    expect(PAGE_PATHS.map(outputFileForPath)).toEqual(['index.html', 'tbr/index.html', 'tbr/es/index.html'])
  })
})
