import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { renderPageHtml, outputFileForPath, PAGE_PATHS } from './src/seo/headTags'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Search engines read each route's canonical and hreflang from the served HTML, so every route gets its own file.
const perRouteHtml = () => ({
  name: 'per-route-html',
  apply: 'build',
  writeBundle({ dir }) {
    const template = fs.readFileSync(path.join(dir, 'index.html'), 'utf8')
    for (const pagePath of PAGE_PATHS) {
      const outputFile = path.join(dir, outputFileForPath(pagePath))
      fs.mkdirSync(path.dirname(outputFile), { recursive: true })
      fs.writeFileSync(outputFile, renderPageHtml(template, pagePath))
    }
  }
})

export default defineConfig({
  plugins: [react(), tailwindcss(), perRouteHtml()],
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true
  }
})
