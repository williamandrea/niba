import handler, { createServerEntry } from '@tanstack/react-start/server-entry'
import { legacyRedirect } from './lib/legacy-redirects'
import { HERO_IMAGE_PATH, serveHeroImage } from './lib/sanity/hero-image'
import { env } from './env'

/** The live site's host. Preview hosts stay out of search engines. */
const SITE_HOST = new URL(env.SITE_URL).host

const CACHE_OK = 'public, s-maxage=300, stale-while-revalidate=86400'

const ARTICLE_ROUTE_PATTERN = /^\/(?:id\/)?(?:\$|%24)category\/(?:\$|%24)slug\/?$/

function withCaching(response: Response) {
  if (response.headers.has('Cache-Control')) return response
  const res = new Response(response.body, response)
  if (res.status === 200) {
    res.headers.set('Cache-Control', CACHE_OK)
  } else if (res.status === 301 || res.status === 308) {
    res.headers.set('Cache-Control', 'public, max-age=86400')
  } else if (res.status === 404) {
    res.headers.set('Cache-Control', 'public, s-maxage=60')
  } else {
    res.headers.set('Cache-Control', 'no-store')
  }
  return res
}

function redirect(location: string) {
  return new Response(null, { status: 301, headers: { Location: location, 'Cache-Control': 'public, max-age=86400' } })
}

export default createServerEntry({
  async fetch(request) {
    const url = new URL(request.url)
    const isRead = request.method === 'GET' || request.method === 'HEAD'

    if (isRead) {
      // Keep one public copy of the crawler endpoints.
      const discoveryFile = /^\/(?:id\/)?(robots\.txt|sitemap\.xml)\/?$/.exec(url.pathname)?.[1]
      if (discoveryFile && url.pathname !== `/${discoveryFile}`) {
        return redirect(new URL(`/${discoveryFile}`, url.origin).href)
      }

      // The literal route template can be discovered in TanStack's page metadata.
      if (ARTICLE_ROUTE_PATTERN.test(url.pathname)) return withCaching(new Response(null, { status: 404 }))

      if (url.pathname.startsWith(HERO_IMAGE_PATH))
        return serveHeroImage(url, request.method === 'HEAD' ? 'HEAD' : 'GET')

      // Old WordPress addresses (?p=85, /feed/, /category/…).
      const legacy = legacyRedirect(url)
      if (legacy) return redirect(new URL(legacy, url.origin).toString())

      // WordPress-style trailing slashes: /about -> /about/ (permanent).
      const last = url.pathname.split('/').pop() ?? ''
      const internal =
        url.pathname.startsWith('/_') || url.pathname.startsWith('/@') || url.pathname.startsWith('/cdn-cgi')
      if (!internal && last && !last.includes('.')) {
        url.pathname += '/'
        return redirect(url.toString())
      }
    }

    const response = await handler.fetch(request)
    const res = isRead ? withCaching(response) : response
    if (url.host === SITE_HOST) return res
    const hidden = new Response(res.body, res)
    hidden.headers.set('X-Robots-Tag', 'noindex')
    return hidden
  },
})
