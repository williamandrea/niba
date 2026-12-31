import { createFileRoute } from '@tanstack/react-router'
import { absoluteUrl, buildHead, breadcrumbs, headContext, organizationId } from '~/lib/seo'
import { getPage } from '~/lib/sanity/api'
import { langDeps } from '~/lib/i18n'
import { AboutPage } from '~/components/page/AboutPage'

const path = '/about/'

export const Route = createFileRoute('/about')({
  loaderDeps: langDeps,
  loader: ({ deps: { lang } }) => getPage({ data: { slug: 'about', lang } }),
  head: ({ matches, loaderData: page }) => {
    const { settings, lang, t } = headContext(matches)
    const url = absoluteUrl(path, lang)
    const title = page?.title || t.aboutUs
    return buildHead({
      title,
      description: page?.intro,
      seo: page?.seo,
      image: page?.body?.[0]?.images?.[0],
      path,
      settings,
      jsonLd: [
        breadcrumbs([[t.aboutUs, path]], lang),
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': `${url}#aboutpage`,
          url,
          name: page?.seo?.title || title,
          description: page?.seo?.description || page?.intro || undefined,
          inLanguage: lang,
          about: { '@id': organizationId() },
        },
      ],
    })
  },
  component: function Page() {
    return <AboutPage page={Route.useLoaderData()} />
  },
})
