import type { ReactNode } from 'react'
import { hasImage, type SanityImageSource } from '~/lib/sanity/image'
import type { BlockContent } from '~/lib/sanity/sanity.types'
import { clean } from '~/lib/text'
import { useT } from '~/lib/i18n'
import { PhotoCollage } from '~/components/ui/PhotoCollage'
import { SanityImage } from '~/components/ui/SanityImage'
import { FaqAccordion, RichText, cleanBlocks } from '~/components/portable-text/RichText'

export type PageSectionData = {
  _key: string
  heading?: string | null
  content?: BlockContent | null
  images?: SanityImageSource[] | null
  background?: string | null
  photoLayout?: string | null
  accordion?: boolean | null
}

/** Sanity page sections: text with an optional photo collage, alternating sides. */
export function PageSections({
  sections,
  renderGallery,
}: {
  sections: PageSectionData[] | null | undefined
  renderGallery?: (sectionKey: string) => ReactNode
}) {
  const visible = (sections ?? [])
    .map((section) => ({ section, gallery: renderGallery?.(section._key) }))
    .filter(
      ({ section, gallery }) =>
        gallery ||
        clean(section.heading) ||
        cleanBlocks(section.content).length ||
        section.images?.some((i) => i?.asset),
    )
  if (!visible.length) return null
  return (
    <>
      {visible.map(({ section, gallery }, index) => {
        const hasPhotos = section.images?.some((i) => i?.asset)
        const warm = section.background === 'warm'
        const id = `section-${section._key}`
        return (
          <section
            key={section._key}
            aria-labelledby={clean(section.heading) ? id : undefined}
            className={`py-section ${warm ? 'bg-cream-100' : 'bg-cream-50'}`}
          >
            <div
              className={`mx-auto max-w-site px-4 sm:px-6 ${hasPhotos ? 'grid items-start gap-10 lg:grid-cols-2 lg:gap-16' : ''}`}
            >
              {hasPhotos && (
                <div className={`fade-in ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  {section.photoLayout === 'whole' ? (
                    <WholePhotos images={section.images ?? []} />
                  ) : (
                    <PhotoCollage images={section.images ?? []} />
                  )}
                </div>
              )}
              <div>
                {clean(section.heading) && (
                  <h2 id={id} className={renderGallery ? 'mb-5 scroll-mt-24' : 'mb-5'}>
                    {clean(section.heading)}
                  </h2>
                )}
                {section.accordion ? <FaqAccordion value={section.content} /> : <RichText value={section.content} />}
              </div>
              {gallery && (
                <div className={hasPhotos ? 'lg:col-span-2' : section.content?.length ? 'mt-8' : undefined}>
                  {gallery}
                </div>
              )}
            </div>
          </section>
        )
      })}
    </>
  )
}

/** Posters and flyers, shown uncropped so their text stays readable. */
function WholePhotos({ images }: { images: (SanityImageSource | null | undefined)[] }) {
  return (
    <div className="space-y-4">
      {images.filter(hasImage).map((image, i) => (
        <SanityImage
          key={image.asset?._ref ?? i}
          image={image}
          sizes="(min-width: 1024px) 34rem, 100vw"
          className="w-full rounded-card shadow-md"
        />
      ))}
    </div>
  )
}

/** Friendly message for pages that admins have not filled in yet. */
export function ComingSoon() {
  const t = useT()
  return (
    <div className="mx-auto max-w-site px-4 py-section sm:px-6">
      <p className="max-w-xl text-lg">{t.comingSoon}</p>
    </div>
  )
}
