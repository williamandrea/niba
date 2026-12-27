import { createFileRoute } from '@tanstack/react-router'
import { buildHead, breadcrumbs, headContext } from '~/lib/seo'
import { getPage } from '~/lib/sanity/api'
import { localizePath, useLang, langDeps } from '~/lib/i18n'
import { BooksPage } from '~/components/page/BooksPage'

export const Route = createFileRoute('/books')({
  loaderDeps: langDeps,
  loader: ({ deps: { lang } }) => getPage({ data: { slug: 'books', lang } }),
  head: ({ matches, loaderData: page }) => {
    const { settings, lang, t } = headContext(matches)
    return buildHead({
      title: page?.title || t.books,
      description: page?.intro,
      seo: page?.seo,
      image: page?.body?.[0]?.images?.[0],
      path: '/books/',
      settings,
      jsonLd: [breadcrumbs([[t.books, '/books/']], lang)],
    })
  },
  component: function Page() {
    const lang = useLang()
    return (
      <>
        <BooksPage page={Route.useLoaderData()} />
        <p className="mx-auto max-w-3xl px-4 pb-12 text-center">
          <a className="text-brown-700 underline underline-offset-4" href={localizePath('/teachers/', lang)}>
            {lang === 'id' ? 'Kenali para guru meditasi Na Uyana' : 'Meet the meditation teachers of Na Uyana'}
          </a>
        </p>
      </>
    )
  },
})
