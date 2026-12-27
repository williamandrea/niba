/// <reference types="vite/client" />
import { HeadContent, Outlet, Scripts, createRootRoute, retainSearchParams } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import appCss from '~/styles/app.css?url'
import { SiteHeader } from '~/components/layout/SiteHeader'
import { SiteFooter } from '~/components/layout/SiteFooter'
import { NotFound } from '~/components/layout/NotFound'
import { getSettings } from '~/lib/sanity/api'
import { resolveSettings } from '~/lib/settings'
import { organizationJsonLd } from '~/lib/seo'
import { LANG_TAGS, langDeps, parseLang, validateLangSearch } from '~/lib/i18n'

export const Route = createRootRoute({
  // `lang` comes from the /id/ prefix (see lib/i18n.ts) and stays on every link.
  validateSearch: validateLangSearch,
  search: { middlewares: [retainSearchParams(['lang'])] },
  loaderDeps: langDeps,
  loader: async ({ deps: { lang } }) => resolveSettings(await getSettings({ data: { lang } }), lang),
  // Settings change rarely; don't refetch them on every page change.
  staleTime: 5 * 60_000,
  head: ({ loaderData, matches }) => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#fdf8e1' },
      { title: loaderData?.siteName },
      ...(loaderData ? [{ 'script:ld+json': organizationJsonLd(loaderData) } as unknown as { name: string }] : []),
    ],
    links: [
      {
        rel: 'preload',
        href: '/fonts/plus-jakarta-sans-var.woff2',
        as: 'font',
        type: 'font/woff2',
        crossOrigin: 'anonymous',
      },
      ...(matches.some(({ routeId }: { routeId: string }) => routeId === '/')
        ? []
        : [
            {
              rel: 'preload',
              href: '/fonts/libre-baskerville-var.woff2',
              as: 'font',
              type: 'font/woff2',
              crossOrigin: 'anonymous' as const,
            },
          ]),
      { rel: 'stylesheet', href: appCss },
      { rel: 'ard', href: '/ard.json', type: 'application/json' },
      { rel: 'icon', href: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { rel: 'icon', href: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
  component: RootLayout,
})

function RootLayout() {
  const settings = Route.useLoaderData()
  return (
    <>
      <SiteHeader siteName={settings.siteName} menu={settings.menu} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <SiteFooter data={settings.footer} />
    </>
  )
}

// GA4 enhanced measurement handles history changes. Exclude previews and local development.
const analytics = `if (location.hostname === 'nauyana.id' && !window.gtag) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-RCFYE737BV', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-RCFYE737BV';
  document.head.appendChild(tag);
}`

function RootDocument({ children }: { children: ReactNode }) {
  const lang = parseLang(Route.useSearch().lang)
  return (
    <html lang={LANG_TAGS[lang].html}>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: analytics }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
