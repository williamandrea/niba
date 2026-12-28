import type { ReactNode } from 'react'
import { SmartLink } from '~/components/ui/SmartLink'
import type { ReadingLink } from '~/lib/reading-links'

const linkStyle =
  'inline-flex min-h-11 items-center font-semibold text-brown-700 underline underline-offset-4 hover:text-brown-900'

export function ReadingNavigation({
  previous,
  next,
  previousLabel,
  nextLabel,
  collection,
}: {
  previous: ReadingLink | null
  next: ReadingLink | null
  previousLabel: string
  nextLabel: string
  collection: ReactNode
}) {
  return (
    <nav aria-labelledby="reading-collection" className="border-y border-gold-400/30 bg-cream-50">
      <div className="mx-auto max-w-site px-4 py-6 sm:px-6">
        <h2
          id="reading-collection"
          className="text-h3 text-brown-700 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:underline"
        >
          {collection}
        </h2>
        <div className="grid gap-x-8 sm:grid-cols-2">
          {previous && (
            <SmartLink href={previous.href} rel="prev" className={linkStyle}>
              {previousLabel} · {previous.title}
            </SmartLink>
          )}
          {next && (
            <SmartLink href={next.href} rel="next" className={`${linkStyle} sm:col-start-2`}>
              {nextLabel} · {next.title}
            </SmartLink>
          )}
        </div>
      </div>
    </nav>
  )
}

export function RelatedArticles({ title, links }: { title: string; links: ReadingLink[] }) {
  if (!links.length) return null
  return (
    <section aria-labelledby="related-title" className="bg-cream-100">
      <div className="mx-auto max-w-site px-4 py-8 sm:px-6">
        <h2 id="related-title" className="text-h3">
          {title}
        </h2>
        <ul className="mt-3 grid gap-x-8 md:grid-cols-3">
          {links.map((link) => (
            <li key={link.href}>
              <SmartLink href={link.href} className={linkStyle}>
                {link.title}
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
