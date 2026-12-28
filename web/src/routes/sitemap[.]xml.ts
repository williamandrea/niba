import { createFileRoute } from '@tanstack/react-router'
import { sanityClient } from '~/lib/sanity/client'
import { SITEMAP_QUERY } from '~/lib/sanity/queries'
import { pagePath, RESERVED_SLUGS } from '~/lib/paths'
import { legacyRedirect } from '~/lib/legacy-redirects'
import { absoluteUrl, languageAlternates } from '~/lib/seo'
import { LANGS } from '~/lib/i18n'

const STATIC_PATHS = [
  '/',
  '/about/',
  '/teachers/',
  '/residing-venerables/',
  '/niba/',
  '/programs/',
  '/events/',
  '/events/past/',
  '/books/',
  '/chanting/',
  '/videos/',
  '/contact/',
]

const isSlug = (value: string | null | undefined): value is string =>
  Boolean(value && /^[\p{L}\p{N}][\p{L}\p{M}\p{N}_-]*$/u.test(value))
const isPublicPath = (path: string) => !legacyRedirect(new URL(absoluteUrl(path)))

const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const data = await sanityClient.fetch(SITEMAP_QUERY)
        const entries = new Map<string, string | undefined>(STATIC_PATHS.map((p) => [p, undefined]))
        const categories = new Map<string, string>()
        for (const post of data.posts) {
          if (!isSlug(post.slug) || !isSlug(post.category) || RESERVED_SLUGS.includes(post.category)) continue
          const path = `/${post.category}/${post.slug}/`
          if (!isPublicPath(path)) continue
          entries.set(path, post._updatedAt)
          const latest = categories.get(post.category)
          if (!latest || post._updatedAt > latest) categories.set(post.category, post._updatedAt)
        }
        if (categories.size) entries.set('/blog/', undefined)
        // A sole category lists the same articles as /blog/ and uses that canonical.
        if (categories.size > 1) {
          for (const [category, updated] of categories) {
            entries.set(`/blog/?${new URLSearchParams({ category })}`, updated)
          }
        }
        for (const event of data.events) {
          if (!isSlug(event.slug) || event.slug === 'past') continue
          const path = `/events/${event.slug}/`
          if (isPublicPath(path)) entries.set(path, event._updatedAt)
        }
        for (const page of data.pages) {
          if (!isSlug(page.slug)) continue
          const path = pagePath(page.slug)
          if (path === '/blog/' && !categories.size) continue
          if (!entries.has(path) && (RESERVED_SLUGS.includes(page.slug) || !isPublicPath(path))) continue
          entries.set(path, page._updatedAt)
        }

        // The bilingual guide also has editorial content outside Sanity.
        const guide = '/meditation/'
        if (entries.has(guide) && (entries.get(guide) ?? '') < '2026-12-27') entries.set(guide, '2026-12-27')

        // The bilingual biographies live outside Sanity.
        const teachersUpdated = entries.get('/teachers/')
        if (!teachersUpdated || teachersUpdated < '2026-12-27') entries.set('/teachers/', '2026-12-27')

        // Every page in both languages, each listing its translations.
        const urls = [...entries]
          .flatMap(([path, updated]) => {
            const lastmod = updated ? `<lastmod>${updated.slice(0, 10)}</lastmod>` : ''
            const alternates = languageAlternates(path)
              .map(
                ({ hrefLang, href }) =>
                  `<xhtml:link rel="alternate" hreflang="${hrefLang}" href="${escapeXml(href)}"/>`,
              )
              .join('')
            return LANGS.map(
              (lang) => `  <url><loc>${escapeXml(absoluteUrl(path, lang))}</loc>${lastmod}${alternates}</url>`,
            )
          })
          .join('\n')
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
        return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
      },
    },
  },
})
