/**
 * Where documents live on the website. Keep in sync with web/src/lib/paths.ts.
 */

/** Page slugs that fill a special page on the site. */
export const PAGE_SLUG_PATHS: Record<string, string> = {
  about: '/about/',
  niba: '/niba/',
  books: '/books/',
  chanting: '/chanting/',
  videos: '/videos/',
  contact: '/contact/',
  teachers: '/teachers/',
  'residing-venerables': '/residing-venerables/',
  programs: '/programs/',
  events: '/events/',
  blog: '/blog/',
}

/** Pages whose slug starts with this live under /chanting/. */
export const CHANTING_PREFIX = 'paritta-'

/** Path on the site for a page slug. */
export function pagePath(slug: string) {
  const staticPath = PAGE_SLUG_PATHS[slug]
  if (staticPath && Object.hasOwn(PAGE_SLUG_PATHS, slug)) return staticPath
  return slug.startsWith(CHANTING_PREFIX) ? `/chanting/${slug}/` : `/${slug}/`
}

/** First path segments the site already uses. Pages and categories cannot use them. */
export const RESERVED_SLUGS = [
  ...Object.keys(PAGE_SLUG_PATHS),
  // Indonesian pages live under /id/.
  'id',
  'sitemap.xml',
  'robots.txt',
  'feed',
  'fonts',
  'assets',
]

type Doc = {
  _type: string
  slug?: { current?: string }
  role?: string
  categorySlug?: string | null
}

/** Path on the site for a document, or null if it has no page. */
export function pathFor(doc: Doc): string | null {
  const slug = doc.slug?.current
  switch (doc._type) {
    case 'siteSettings':
    case 'homepage':
      return '/'
    case 'post':
      return slug && doc.categorySlug ? `/${doc.categorySlug}/${slug}/` : null
    case 'category':
      return slug ? `/blog/?category=${slug}` : '/blog/'
    case 'event':
      return slug ? `/events/${slug}/` : '/events/'
    case 'program':
      return slug ? `/programs/#${slug}` : '/programs/'
    case 'teacher':
      return doc.role === 'resident' ? '/residing-venerables/' : slug ? `/teachers/#${slug}` : '/teachers/'
    case 'video':
      return '/videos/'
    case 'page':
      return slug ? pagePath(slug) : null
    default:
      return null
  }
}
