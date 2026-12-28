import type { JSX } from 'react'
import { env } from '~/env'
import type { ResolvedSettings } from './settings'
import { hasImage, imageAlt, urlFor, type SanityImageSource } from './sanity/image'
import { clean } from './text'
import { DEFAULT_LANG, LANGS, LANG_TAGS, localizePath, type Lang } from './i18n'
import { messages } from './messages'
import { SITE_NAME, SITE_SHORT_NAME } from './site'

type MetaTag = JSX.IntrinsicElements['meta']

type SeoFields = {
  title?: string | null
  description?: string | null
  ogImage?: SanityImageSource | null
} | null

type HeadInput = {
  /** Page title without the site name. Omit for the homepage. */
  title?: string
  description?: string | null
  /** Path with trailing slash, e.g. /about/ (the English address; /id/ is added for Indonesian) */
  path: string
  /** The document's own SEO fields from Sanity, if any. */
  seo?: SeoFields
  /** Fallback sharing image (e.g. the article's cover). */
  image?: SanityImageSource | null
  type?: 'website' | 'article'
  settings?: ResolvedSettings
  jsonLd?: object[]
  noindex?: boolean
  /** For articles: ISO dates for article:published_time and article:modified_time. */
  published?: string | null
  modified?: string | null
}

/** Full URL for a site path, in the given language. */
export const absoluteUrl = (path: string, lang: Lang = DEFAULT_LANG) => `${env.SITE_URL}${localizePath(path, lang)}`

export function languageAlternates(path: string) {
  return [
    ...LANGS.map((lang) => ({ hrefLang: LANG_TAGS[lang].html, href: absoluteUrl(path, lang) })),
    { hrefLang: 'x-default', href: absoluteUrl(path) },
  ]
}

export function ogImageUrl(image: SanityImageSource | null | undefined) {
  return hasImage(image) ? urlFor(image).width(1200).height(630).fit('crop').format('jpg').url() : undefined
}

function trimDescription(text: string, max = 160) {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const end = t.lastIndexOf(' ', max - 1)
  return `${t.slice(0, end > 0 ? end : max - 1)}…`
}

/** Title, description, canonical, Open Graph, Twitter card, and JSON-LD for a route's `head`. */
export function buildHead({
  title,
  description,
  path,
  seo,
  image,
  type = 'website',
  settings,
  jsonLd = [],
  noindex,
  published,
  modified,
}: HeadInput) {
  const lang = settings?.lang ?? DEFAULT_LANG
  const siteName = settings?.siteName ?? SITE_NAME
  const defaults = settings?.seo
  const pageTitle = clean(seo?.title) || clean(title)
  const branded = `${pageTitle} | ${siteName}`
  const fullTitle = pageTitle
    ? branded.length <= 60 && !pageTitle.toLowerCase().includes(siteName.toLowerCase())
      ? branded
      : pageTitle
    : clean(defaults?.title) || siteName
  const desc = trimDescription(
    clean(seo?.description) || clean(description) || clean(defaults?.description) || messages(lang).siteDescription,
  )
  const url = absoluteUrl(path, lang)
  const shareImage = [seo?.ogImage, image, defaults?.ogImage].find(hasImage)
  const img = ogImageUrl(shareImage)
  const alt = imageAlt(shareImage, lang)

  const meta: MetaTag[] = [
    { title: fullTitle },
    { name: 'description', content: desc },
    { property: 'og:title', content: pageTitle || fullTitle },
    { property: 'og:description', content: desc },
    { property: 'og:url', content: url },
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: siteName },
    { property: 'og:locale', content: LANG_TAGS[lang].og },
    ...LANGS.filter((l) => l !== lang && !noindex).map((l) => ({
      property: 'og:locale:alternate',
      content: LANG_TAGS[l].og,
    })),
    { name: 'twitter:card', content: img ? 'summary_large_image' : 'summary' },
    { name: 'twitter:title', content: pageTitle || fullTitle },
    { name: 'twitter:description', content: desc },
    ...(img
      ? [
          { property: 'og:image', content: img },
          { property: 'og:image:type', content: 'image/jpeg' },
          ...(alt
            ? [
                { property: 'og:image:alt', content: alt },
                { name: 'twitter:image:alt', content: alt },
              ]
            : []),
          { property: 'og:image:width', content: '1200' },
          { property: 'og:image:height', content: '630' },
          { name: 'twitter:image', content: img },
        ]
      : []),
    ...(published ? [{ property: 'article:published_time', content: published }] : []),
    ...(modified ? [{ property: 'article:modified_time', content: modified }] : []),
    ...(noindex ? [{ name: 'robots', content: 'noindex' }] : []),
    // Rendered by HeadContent as <script type="application/ld+json"> in <head>.
    // The router supports this key at runtime, but its types don't list it.
    ...jsonLd.map((data) => ({ 'script:ld+json': data }) as unknown as MetaTag),
  ]

  return {
    meta,
    links: [
      { rel: 'canonical', href: url },
      ...(noindex ? [] : languageAlternates(path).map((link) => ({ rel: 'alternate', ...link }))),
    ],
  }
}

/** schema.org BreadcrumbList from [name, path] pairs (Home is added first). */
export function breadcrumbs(items: [string, string][], lang: Lang = DEFAULT_LANG) {
  const all: [string, string][] = [[messages(lang).home, '/'], ...items]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absoluteUrl(path, lang),
    })),
  }
}

/** The footer address as a schema.org PostalAddress. */
export function postalAddress(address: string | null | undefined) {
  const lines = clean(address)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  if (!lines.length) return undefined
  const street = lines.filter((line) => !/^\d{5}\s+Medan\b/i.test(line)).join(', ')
  return {
    '@type': 'PostalAddress',
    ...(street ? { streetAddress: street } : {}),
    addressLocality: 'Medan',
    addressRegion: 'North Sumatra',
    postalCode: /\b\d{5}\b/.exec(lines.join(' '))?.[0],
    addressCountry: 'ID',
  }
}

export const organizationId = () => `${absoluteUrl('/')}#organization`
export const templeId = () => `${absoluteUrl('/')}#temple`

export function organizationJsonLd(settings: ResolvedSettings) {
  const f = settings.footer
  const logo = hasImage(settings.logo) ? urlFor(settings.logo).width(512).url() : absoluteUrl('/logo.webp')
  const sameAs = [
    ...new Set(
      f.socialLinks
        .map((s) => s.url)
        .filter((url) => url && /^https:\/\//i.test(url) && !/\/niba_nauyana\/?$/i.test(url)),
    ),
  ]
  const address = postalAddress(f.address)
  const location = {
    '@type': 'BuddhistTemple',
    '@id': templeId(),
    name: settings.siteName,
    url: absoluteUrl('/'),
    ...(address ? { address } : {}),
    ...(f.mapsUrl ? { hasMap: f.mapsUrl } : {}),
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId(),
    name: settings.siteName,
    url: absoluteUrl('/'),
    logo,
    location,
    ...(f.email ? { email: f.email } : {}),
    ...(f.whatsapp ? { telephone: f.whatsapp } : {}),
    ...(address ? { address } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  }
}

/** schema.org EducationalOrganization for NIBA, the temple's Sunday Dhamma school. */
export function nibaJsonLd(settings: ResolvedSettings, description?: string | null) {
  const address = postalAddress(settings.footer.address)
  const sameAs = settings.footer.socialLinks
    .map((s) => s.url)
    .filter((url) => url && /^https:\/\//i.test(url) && /\/niba_nauyana\/?$/i.test(url))
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': `${absoluteUrl('/niba/')}#niba`,
    name: 'Na Uyana International Buddhist Association',
    alternateName: 'NIBA',
    url: absoluteUrl('/niba/'),
    ...(clean(description) ? { description: clean(description) } : {}),
    parentOrganization: { '@id': organizationId() },
    ...(address ? { address } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  }
}

/** schema.org WebSite for the homepage, so Google shows the site's name in results. */
export function websiteJsonLd(settings: ResolvedSettings | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${absoluteUrl('/')}#website`,
    name: settings?.siteName ?? SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    url: absoluteUrl('/'),
    inLanguage: LANGS.map((lang) => LANG_TAGS[lang].html),
    publisher: { '@id': organizationId() },
  }
}

/** Root loader data, for child routes' `head`. */
export function rootSettings(matches: { routeId: string; loaderData?: unknown }[]) {
  return matches.find((m) => m.routeId === '__root__')?.loaderData as ResolvedSettings | undefined
}

/** Settings, language and fixed texts for a child route's `head`. */
export function headContext(matches: { routeId: string; loaderData?: unknown }[]) {
  const settings = rootSettings(matches)
  const lang = settings?.lang ?? DEFAULT_LANG
  return { settings, lang, t: messages(lang) }
}
