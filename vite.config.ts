import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { pageMeta } from './src/data/seo.ts'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Emits one pre-rendered HTML shell per route (about/index.html, contact/index.html, ...) with that
 * page's own <title>, description and canonical URL, plus 404.html, robots.txt and (when
 * VITE_SITE_URL is set) sitemap.xml. Benefits: correct SEO tags for crawlers and link previews, and
 * deep links that work on any static host without rewrite rules. The React app takes over on load.
 */
function staticRoutes(siteUrl: string): Plugin {
  const pages = Object.values(pageMeta).filter((page) => page.path !== '/404')

  return {
    name: 'denexsage-static-routes',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const entry = bundle['index.html']
      if (!entry || entry.type !== 'asset') return
      const template = String(entry.source)

      const replaceContent = (html: string, selector: RegExp, value: string) =>
        html.replace(selector, (_match, open: string, close: string) => `${open}${escapeHtml(value)}${close}`)

      const render = (meta: { path: string; title: string; description: string }, noIndex = false) => {
        let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
        html = replaceContent(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, meta.description)
        html = replaceContent(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, meta.title)
        html = replaceContent(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, meta.description)

        const extra: string[] = []
        if (siteUrl) {
          html = html.replace(
            /(<meta\s+property="og:image"\s+content=")(\/[^"]*")/,
            (_match, open: string, path: string) => `${open}${escapeHtml(siteUrl)}${path}`,
          )
          const url = `${siteUrl}${meta.path}`
          extra.push(`<link rel="canonical" href="${escapeHtml(url)}" />`)
          extra.push(`<meta property="og:url" content="${escapeHtml(url)}" />`)
        }
        if (noIndex) extra.push('<meta name="robots" content="noindex, nofollow" />')
        return extra.length ? html.replace('</head>', `    ${extra.join('\n    ')}\n  </head>`) : html
      }

      for (const page of pages) {
        if (page.path === '/') {
          entry.source = render(page)
        } else {
          this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}/index.html`, source: render(page) })
        }
      }

      this.emitFile({ type: 'asset', fileName: '404.html', source: render(pageMeta.notFound, true) })

      const robots = ['User-agent: *', 'Allow: /']
      if (siteUrl) robots.push(`Sitemap: ${siteUrl}/sitemap.xml`)
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n` })

      if (siteUrl) {
        const urls = pages.map((page) => `  <url><loc>${escapeHtml(siteUrl + page.path)}</loc></url>`).join('\n')
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL ?? '').replace(/\/$/, '')
  // Hosting under a sub-path (e.g. GitHub Pages project site): VITE_BASE_PATH=/RepoName/
  const basePath = (env.VITE_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '')

  return {
    base: basePath ? `/${basePath}/` : '/',
    plugins: [react(), tailwindcss(), staticRoutes(siteUrl)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
