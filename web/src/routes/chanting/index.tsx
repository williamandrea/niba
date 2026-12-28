import { Link, createFileRoute } from '@tanstack/react-router'
import { buildHead, breadcrumbs, headContext } from '~/lib/seo'
import { getChantingList, getPage } from '~/lib/sanity/api'
import { langDeps, useT } from '~/lib/i18n'
import { PageView } from '~/components/page/PageView'

export const Route = createFileRoute('/chanting/')({
  loaderDeps: langDeps,
  loader: async ({ deps: { lang } }) => {
    const [page, chants] = await Promise.all([
      getPage({ data: { slug: 'chanting', lang } }),
      getChantingList({ data: { lang } }),
    ])
    return { page, chants }
  },
  head: ({ matches, loaderData }) => {
    const page = loaderData?.page
    const { settings, lang, t } = headContext(matches)
    return buildHead({
      title: page?.title || t.chanting,
      description: page?.intro,
      seo: page?.seo,
      image: page?.body?.[0]?.images?.[0],
      path: '/chanting/',
      settings,
      jsonLd: [breadcrumbs([[t.chanting, '/chanting/']], lang)],
    })
  },
  component: function Page() {
    const t = useT()
    const { page, chants } = Route.useLoaderData()
    return (
      <>
        <PageView page={page} fallbackTitle={t.chanting} />
        {chants.length > 0 && (
          <section aria-labelledby="chanting-texts" className="py-section">
            <div className="mx-auto max-w-site px-4 sm:px-6">
              <h2 id="chanting-texts" className="text-h2">
                {t.chantingTexts}
              </h2>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {chants.map((chant) => (
                  <li key={chant._id}>
                    <Link
                      to="/chanting/$slug/"
                      params={{ slug: chant.slug }}
                      className="font-semibold text-brown-700 underline underline-offset-4"
                    >
                      {chant.title || chant.slug}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </>
    )
  },
})
