import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { MeditationGuide, guideMeta } from './-MeditationGuide'
import { absoluteUrl, buildHead, breadcrumbs, headContext } from '~/lib/seo'
import { getPage } from '~/lib/sanity/api'
import { langDeps, useLang, useT } from '~/lib/i18n'
import { pagePath } from '~/lib/paths'
import { ButtonLink } from '~/components/ui/Button'
import { PageView } from '~/components/page/PageView'

/** Any other Sanity `page`, at /<slug>/. */
export const Route = createFileRoute('/$slug')({
  loaderDeps: langDeps,
  loader: async ({ params, deps: { lang } }) => {
    const path = pagePath(params.slug)
    if (path !== `/${params.slug}/`)
      // CMS paths are plain strings, so they can't be checked against the route tree.
      throw redirect({ to: path as '/', search: { lang: lang === 'id' ? lang : undefined }, statusCode: 301 })
    const page = await getPage({ data: { slug: params.slug, lang } })
    if (!page) throw notFound()
    return page
  },
  head: ({ matches, loaderData: page }) => {
    if (!page) return {}
    const { settings, lang } = headContext(matches)
    if (page.slug === 'meditation') {
      const path = '/meditation/'
      const { title, description } = guideMeta[lang]
      return buildHead({
        title,
        description,
        path,
        settings,
        image: page.seo?.ogImage ?? page.body?.[0]?.images?.[0],
        jsonLd: [
          breadcrumbs([[title, path]], lang),
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: title,
            description,
            url: absoluteUrl(path, lang),
            inLanguage: lang,
            publisher: { '@id': absoluteUrl('/') + '#organization' },
          },
        ],
      })
    }
    return buildHead({
      title: page.title,
      description: page.intro,
      seo: page.seo,
      image: page.body?.[0]?.images?.[0],
      path: `/${page.slug}/`,
      settings,
      jsonLd: [breadcrumbs([[page.title, `/${page.slug}/`]], lang)],
    })
  },
  component: function GenericPage() {
    const page = Route.useLoaderData()
    const lang = useLang()
    const t = useT()
    return (
      <>
        {page.slug === 'meditation' ? <MeditationGuide lang={lang} /> : <PageView page={page} fallbackTitle="" />}
        {page.slug === 'meditation' && (
          <div className="mx-auto max-w-site px-4 pb-section sm:px-6">
            <ButtonLink href="/contact/" variant="outline">
              {t.contactUs}
            </ButtonLink>
          </div>
        )}
      </>
    )
  },
})
