import { createFileRoute } from '@tanstack/react-router'
import { buildHead, breadcrumbs, headContext } from '~/lib/seo'
import { getPage } from '~/lib/sanity/api'
import { langDeps } from '~/lib/i18n'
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
    return <BooksPage page={Route.useLoaderData()} />
  },
})
