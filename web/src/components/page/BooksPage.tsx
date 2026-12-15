import { cleanBlocks } from '~/components/portable-text/RichText'
import { PageHeader } from '~/components/ui/PageHeader'
import { SanityImage } from '~/components/ui/SanityImage'
import { SmartLink } from '~/components/ui/SmartLink'
import { useT } from '~/lib/i18n'
import type { getPage } from '~/lib/sanity/api'
import { hasImage, type SanityImageSource } from '~/lib/sanity/image'
import { clean } from '~/lib/text'
import { ComingSoon, PageSections, type PageSectionData } from './PageSections'

type Page = NonNullable<Awaited<ReturnType<typeof getPage>>>
type BooksSection = PageSectionData & Pick<NonNullable<Page['body']>[number], 'bookCovers'>
type Book = { href: string; title: string; cover: SanityImageSource; description?: string }

const grid = 'grid grid-cols-2 items-start gap-x-4 gap-y-7 sm:gap-x-7 sm:gap-y-9 lg:grid-cols-3'
const tile =
  'group block rounded-lg text-brown-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown-700'

function prepareSection(section: BooksSection) {
  const entries = new Map<string, { cover: SanityImageSource; title: string }>()
  for (const entry of section.bookCovers ?? []) {
    if (entry.href && hasImage(entry.image)) {
      entries.set(entry.href, { cover: entry.image, title: clean(entry.title) })
    }
  }

  const books = new Map<string, Book>()
  const content = cleanBlocks(section.content).filter((block, index, blocks) => {
    if (block._type !== 'block') return true
    let representedByCover = false
    for (const mark of block.markDefs ?? []) {
      if (mark._type !== 'link' || !mark.href || books.has(mark.href)) continue
      const href = mark.href
      const cover = entries.get(href)?.cover
      if (!cover) continue
      const title = clean(
        block.children
          ?.filter((child) => child._type === 'span' && child.marks?.includes(mark._key))
          .map((child) => child.text)
          .join(''),
      )
      if (!title) continue
      const details = block.children?.filter((child) => !child.marks?.includes(mark._key))
      const next = blocks[index + 1]
      const hasNestedItems = next?._type === 'block' && next.listItem && (next.level ?? 1) > 1
      const description =
        block.listItem === 'bullet' &&
        (block.level ?? 1) === 1 &&
        !hasNestedItems &&
        block.markDefs?.length === 1 &&
        details?.every((child) => child._type === 'span' && !child.marks?.length)
          ? clean(details.map((child) => child.text).join('')).replace(/^[,—–]\s*/, '')
          : undefined
      if (description !== undefined) representedByCover = true
      books.set(href, { href, title, cover, description })
    }
    return !representedByCover
  })
  for (const [href, { title, cover }] of entries) {
    if (!books.has(href) && title) books.set(href, { href, title, cover })
  }
  return { section: { ...section, content }, books: [...books.values()] }
}

export function BooksPage({ page }: { page: Page | null | undefined }) {
  const t = useT()
  const sections = (page?.body ?? []).map(prepareSection)
  const booksBySection = new Map(sections.map(({ section, books }) => [section._key, books]))

  return (
    <>
      <PageHeader title={page?.title || t.books} intro={page?.intro} />
      {sections.length ? (
        <PageSections
          sections={sections.map(({ section }) => section)}
          renderGallery={(key) => {
            const books = booksBySection.get(key)
            return books?.length ? (
              <ul className={grid}>
                {books.map(({ href, title, cover, description }) => (
                  <li key={href}>
                    <SmartLink href={href} className={tile}>
                      <CoverTile title={title} cover={cover} />
                    </SmartLink>
                    {description && <p className="text-sm text-ink/85 sm:text-base">{description}</p>}
                  </li>
                ))}
              </ul>
            ) : null
          }}
        />
      ) : (
        <ComingSoon />
      )}
    </>
  )
}

function CoverTile({ title, cover }: { title: string; cover: SanityImageSource }) {
  return (
    <>
      <div className="aspect-[2/3] rounded-lg border border-gold-400/30 bg-cream-100 p-2 shadow-sm sm:p-3">
        <SanityImage
          image={cover}
          alt=""
          sizes="(min-width: 1152px) 356px, (min-width: 1024px) 31vw, 47vw"
          widths={[160, 240, 320, 480, 640, 800]}
          className="h-full w-full object-contain"
        />
      </div>
      <span className="flex min-h-11 items-baseline justify-between gap-2 py-2 text-sm font-semibold group-hover:underline sm:text-lg">
        <span>{title}</span>
        <span aria-hidden="true" className="text-brown-700">
          ↗
        </span>
      </span>
    </>
  )
}
