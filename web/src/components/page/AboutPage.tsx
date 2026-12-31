import type { ReactNode } from 'react'
import { FaqAccordion, RichText, cleanBlocks } from '~/components/portable-text/RichText'
import { ButtonLink } from '~/components/ui/Button'
import { LotusMandala } from '~/components/ui/LotusMandala'
import { SanityImage } from '~/components/ui/SanityImage'
import { SmartLink } from '~/components/ui/SmartLink'
import { useLang, useT } from '~/lib/i18n'
import type { getPage } from '~/lib/sanity/api'
import { hasImage, type SanityImageSource } from '~/lib/sanity/image'
import type { BlockContent } from '~/lib/sanity/sanity.types'
import { clean } from '~/lib/text'
import { PageSections, type PageSectionData } from './PageSections'
import { PageView } from './PageView'

const container = 'mx-auto max-w-site px-4 sm:px-6'
const splitImageSizes = '(min-width: 1152px) 33rem, (min-width: 1024px) 46vw, calc(100vw - 2rem)'

const communityPhotos: SanityImageSource[] = [
  {
    asset: { _ref: 'image-e78b76e5b8f72e05f4a7172b92a4fdbc410727c0-1920x1081-webp' },
    alt: 'NIBA students sit on cushions with their palms joined',
    altId: 'Siswa NIBA duduk di atas bantal dengan kedua telapak tangan dirangkapkan',
  },
  {
    asset: { _ref: 'image-50c5e9bf5bef91d5a590cad70ff0300ea25eeda7-1920x1440-jpg' },
    alt: 'NIBA teenagers play chess and share snacks at classroom tables',
    altId: 'Remaja NIBA bermain catur dan berbagi makanan ringan di meja kelas',
  },
]

function SectionHeading({ section }: { section: PageSectionData }) {
  return (
    section.heading && (
      <h2 id={`section-${section._key}`} className="mb-4">
        {section.heading}
      </h2>
    )
  )
}

function AboutSection({
  section,
  children,
  className,
}: {
  section: PageSectionData
  children: ReactNode
  className: string
}) {
  return (
    <section aria-labelledby={section.heading ? `section-${section._key}` : undefined} className={className}>
      {children}
    </section>
  )
}

// The draft uses a leading bold span for each Pāli term and timeline date.
function LabeledList({ content, timeline }: { content: PageSectionData['content']; timeline?: boolean }) {
  const renderItem = (block: BlockContent[number]) => {
    if (block._type !== 'block') return null
    const [label, ...description] = block.children ?? []
    if (label?._type !== 'span' || !label.marks?.includes('strong') || !description.length) {
      return <RichText value={[{ ...block, listItem: undefined }]} />
    }
    const children = description.map((span, index) =>
      index === 0 && span._type === 'span' ? { ...span, text: span.text?.replace(/^\s*[—–]?\s*/, '') } : span,
    )
    return (
      <>
        <h3 className={timeline ? 'mb-1 text-lg' : 'mb-2'}>{label.text?.replace(/:$/, '')}</h3>
        <RichText value={[{ ...block, children, listItem: undefined }]} />
      </>
    )
  }
  const Tag = timeline ? 'ol' : 'ul'
  return (
    <Tag
      role="list"
      className={
        timeline
          ? 'ml-1.5 space-y-5 border-l border-gold-400/80'
          : 'grid gap-y-4 sm:grid-cols-2 sm:gap-x-7 lg:grid-cols-4'
      }
    >
      {cleanBlocks(content)
        .filter((block) => block._type === 'block' && block.listItem)
        .map((block) => (
          <li
            key={block._key}
            className={
              timeline
                ? 'relative pl-6 before:absolute before:top-2 before:-left-[5px] before:size-[9px] before:rounded-full before:bg-saffron-600'
                : 'border-t border-gold-400/70 pt-3.5'
            }
          >
            {renderItem(block)}
          </li>
        ))}
    </Tag>
  )
}

function Activities({ section }: { section: PageSectionData }) {
  const lead: BlockContent = []
  const cards: BlockContent[] = []
  for (const block of cleanBlocks(section.content)) {
    if (block._type === 'block' && block.style === 'h3') cards.push([])
    ;(cards.at(-1) ?? lead).push(block)
  }
  return (
    <AboutSection section={section} className="bg-cream-100 py-9 sm:py-12">
      <div className={container}>
        <SectionHeading section={section} />
        <RichText value={lead} className="prose-nu mb-5" />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {cards.map((blocks, index) => (
            <article
              key={blocks[0]?._key ?? index}
              className="rounded-card border border-gold-400/40 bg-cream-50 p-5 sm:p-6"
            >
              <RichText value={blocks} className="prose-nu [&>h3]:mt-0 [&>p]:mt-2" />
            </article>
          ))}
        </div>
      </div>
    </AboutSection>
  )
}

function LifeGallery({ section }: { section: PageSectionData }) {
  // Keep the draft's selection first, then fill out the gallery with existing community photos.
  const selected = (section.images ?? []).filter(hasImage)
  const photos = [
    ...selected,
    ...communityPhotos.filter((photo) => !selected.some((image) => image.asset?._ref === photo.asset?._ref)),
  ]
  return (
    <AboutSection section={section} className={`${container} py-10 sm:py-14`}>
      <SectionHeading section={section} />
      <RichText value={section.content} />
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3">
        {photos.map((photo, index) => (
          <SanityImage
            key={photo.asset?._ref}
            image={photo}
            aspect={3 / 2}
            sizes={`(min-width: 1152px) 22.5rem, (min-width: 768px) 31vw, ${index === 0 ? 'calc(100vw - 2rem)' : 'calc(50vw - 1.5rem)'}`}
            className={`w-full rounded-card object-cover ${index === 0 ? 'col-span-2 md:col-span-1' : ''}`}
          />
        ))}
      </div>
    </AboutSection>
  )
}

// Replace the draft's inline invitations with buttons when those are the only destinations in the block.
function withoutInvitation(content: PageSectionData['content'], links: string[]) {
  return cleanBlocks(content).filter((block) => {
    if (block._type !== 'block' || block.style !== 'normal' || block.listItem) return true
    const marks = block.markDefs ?? []
    return (
      marks.length !== links.length ||
      !links.every((href) => marks.some((mark) => mark._type === 'link' && mark.href === href))
    )
  })
}

export function AboutPage({ page }: { page: Awaited<ReturnType<typeof getPage>> }) {
  const t = useT()
  const lang = useLang()
  const sections = new Map(page?.body?.map((section) => [section._key, section]))
  const hero = sections.get('s061')
  const values = sections.get('about-values')
  const activities = sections.get('s068')
  const gallery = sections.get('about-life')
  const roots = sections.get('s077')
  const timeline = sections.get('dr146')
  const teachers = sections.get('about-teachers')
  const faq = sections.get('about-faq')
  const visit = sections.get('about-visit')
  const contactLabel = t.contactUs

  // The published document still uses the original layout until the new content is published.
  if (!hero || !values) {
    return (
      <div className="[&_.fade-in]:animate-none! [&_p]:text-left">
        <PageView page={page} fallbackTitle={t.aboutUs} />
        <p className={`${container} pb-10`}>
          <SmartLink className="text-brown-700 underline" href="/teachers/">
            {lang === 'id' ? 'Kenali para guru meditasi Na Uyana' : 'Meet the meditation teachers of Na Uyana'}
          </SmartLink>
        </p>
      </div>
    )
  }

  const [heroPhoto, visitPhoto] = hero.images?.filter(hasImage) ?? []
  const rootsPhoto = roots?.images?.find(hasImage)
  const valueCopy = cleanBlocks(values.content)
  const valueStart = valueCopy.findIndex((block) => block._type === 'block' && Boolean(block.listItem))
  const valueEnd = valueCopy.reduce(
    (last, block, index) => (block._type === 'block' && block.listItem ? index : last),
    -1,
  )
  const knownSections = new Set([hero, values, activities, gallery, roots, timeline, teachers, faq, visit])
  const otherSections = (page?.body ?? []).filter((section) => !knownSections.has(section))

  return (
    <div className="[&_p]:text-left">
      <header className="relative isolate overflow-clip bg-cream-100">
        <LotusMandala className="pointer-events-none absolute -top-20 -right-12 -z-10 size-80 text-saffron-500 opacity-[0.08] sm:size-96" />
        <div
          className={`${container} grid items-center gap-5 py-7 sm:py-10 ${heroPhoto ? 'lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-10' : ''}`}
        >
          <div className="lg:self-end">
            <h1 id={`section-${hero._key}`} className="max-w-[16ch]">
              {clean(hero.heading) || page?.title || t.aboutUs}
            </h1>
            {page?.intro && <p className="mt-3 max-w-xl text-lg text-ink/90">{page.intro}</p>}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <ButtonLink href="/programs/">{lang === 'id' ? 'Lihat Program' : 'Explore Programs'}</ButtonLink>
              <ButtonLink href="/contact/" variant="outline">
                {contactLabel}
              </ButtonLink>
            </div>
          </div>
          {heroPhoto && (
            <SanityImage
              image={heroPhoto}
              priority
              sizes={splitImageSizes}
              className="w-full rounded-card lg:row-span-2"
            />
          )}
          <RichText
            value={withoutInvitation(hero.content, ['/programs/', '/contact/'])}
            className="prose-nu lg:self-start"
          />
        </div>
      </header>

      <AboutSection section={values} className={`${container} py-8 sm:py-12`}>
        <SectionHeading section={values} />
        {valueStart < 0 ? (
          <RichText value={valueCopy} />
        ) : (
          <>
            <RichText value={valueCopy.slice(0, valueStart)} />
            <div className="my-5">
              <LabeledList content={valueCopy.slice(valueStart, valueEnd + 1)} />
            </div>
            <RichText
              value={valueCopy
                .slice(valueStart, valueEnd + 1)
                .filter((block) => block._type !== 'block' || !block.listItem)}
            />
            <RichText value={valueCopy.slice(valueEnd + 1)} />
          </>
        )}
      </AboutSection>

      {activities && <Activities section={activities} />}
      {gallery && <LifeGallery section={gallery} />}

      {(roots || timeline) && (
        <div className="bg-cream-100">
          <div className={`${container} grid gap-7 py-9 sm:py-12 lg:grid-cols-2 lg:gap-x-12`}>
            {roots && (
              <AboutSection section={roots} className="min-w-0">
                <SectionHeading section={roots} />
                <RichText value={roots.content} />
                <SanityImage
                  image={rootsPhoto}
                  sizes={splitImageSizes}
                  className="mt-5 w-full max-w-[519px] rounded-card"
                />
              </AboutSection>
            )}
            {timeline && (
              <AboutSection section={timeline} className="min-w-0">
                <SectionHeading section={timeline} />
                <LabeledList content={timeline.content} timeline />
                <RichText
                  value={cleanBlocks(timeline.content).filter((block) => block._type !== 'block' || !block.listItem)}
                  className="prose-nu mt-4"
                />
              </AboutSection>
            )}
          </div>
        </div>
      )}

      {(teachers || faq) && (
        <div className={`${container} grid gap-7 py-9 sm:py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12`}>
          {teachers && (
            <AboutSection
              section={teachers}
              className="self-start rounded-card border border-gold-400/50 bg-cream-100 p-5 sm:p-7"
            >
              <SectionHeading section={teachers} />
              <RichText value={teachers.content} />
            </AboutSection>
          )}
          {faq && (
            <AboutSection
              section={faq}
              className="min-w-0 [&_summary_h3]:font-sans [&_summary_h3]:text-body [&_summary_h3]:font-semibold"
            >
              <SectionHeading section={faq} />
              <FaqAccordion value={faq.content} />
            </AboutSection>
          )}
        </div>
      )}

      {visit && (
        <AboutSection
          section={visit}
          className="relative isolate overflow-clip border-b border-gold-400/40 bg-brown-900 text-cream-50"
        >
          <LotusMandala className="pointer-events-none absolute -right-16 -bottom-32 -z-10 size-96 text-gold-400 opacity-15" />
          <div className={`${container} flex flex-wrap items-center justify-between gap-6 py-8 sm:py-10`}>
            <div className="max-w-xl [&_h2]:text-cream-50 [&_p_a]:text-cream-50">
              <SectionHeading section={visit} />
              <RichText value={withoutInvitation(visit.content, ['/contact/'])} />
              <ButtonLink href="/contact/" variant="light" className="mt-5">
                {contactLabel}
              </ButtonLink>
            </div>
            <SanityImage
              image={
                visitPhoto && { ...visitPhoto, hotspot: visitPhoto.hotspot ?? { x: 0.5, y: 0.74, width: 0, height: 0 } }
              }
              alt={
                lang === 'id'
                  ? 'Pintu masuk Na Uyana Aranya Indonesia di Medan'
                  : 'Entrance to Na Uyana Aranya Indonesia in Medan'
              }
              aspect={3 / 2}
              sizes="(min-width: 1024px) 22rem, (min-width: 640px) 20rem, calc(100vw - 2rem)"
              className="w-full max-w-80 rounded-card object-cover lg:max-w-[22rem]"
            />
          </div>
        </AboutSection>
      )}
      <div className="[&_.fade-in]:animate-none!">
        <PageSections sections={otherSections} />
      </div>
    </div>
  )
}
