import { createFileRoute } from '@tanstack/react-router'
import { buildHead, breadcrumbs, headContext } from '~/lib/seo'
import { getPage } from '~/lib/sanity/api'
import { localizePath, useLang, langDeps, useT } from '~/lib/i18n'
import { PageView } from '~/components/page/PageView'

export const Route = createFileRoute('/about')({
  loaderDeps: langDeps,
  loader: ({ deps: { lang } }) => getPage({ data: { slug: 'about', lang } }),
  head: ({ matches, loaderData: page }) => {
    const { settings, lang, t } = headContext(matches)
    return buildHead({
      title: page?.title || t.aboutUs,
      description: page?.intro,
      seo: page?.seo,
      image: page?.body?.[0]?.images?.[0],
      path: '/about/',
      settings,
      jsonLd: [breadcrumbs([[t.aboutUs, '/about/']], lang)],
    })
  },
  component: function Page() {
    const t = useT()
    const lang = useLang()
    return (
      <>
        <PageView page={Route.useLoaderData()} fallbackTitle={t.aboutUs} />
        <p className="mx-auto max-w-3xl px-4 pb-12 text-center">
          <a className="text-brown-700 underline underline-offset-4" href={localizePath('/teachers/', lang)}>
            {lang === 'id' ? 'Kenali para guru meditasi Na Uyana' : 'Meet the meditation teachers of Na Uyana'}
          </a>
        </p>
      </>
    )
  },
})
