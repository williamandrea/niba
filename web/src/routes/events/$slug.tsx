import { Link, createFileRoute, useLoaderData } from '@tanstack/react-router'
import { absoluteUrl, buildHead, breadcrumbs, headContext, ogImageUrl, organizationId, templeId } from '~/lib/seo'
import { LANG_TAGS, langDeps, useLang, useT } from '~/lib/i18n'
import { blocksToText } from '~/lib/portable-text'
import { getEvent } from '~/lib/sanity/api'
import { formatDateRange } from '~/lib/dates'
import { clean } from '~/lib/text'
import { PageHeader } from '~/components/ui/PageHeader'
import { SanityImage } from '~/components/ui/SanityImage'
import { RichText } from '~/components/portable-text/RichText'
import { AudienceBadge } from '~/components/cards/ProgramCard'
import { WhatsAppButtons } from '~/components/ui/WhatsApp'

// These published posters show the temple's complete address. Studio editors
// can confirm the same venue for other events or override these defaults.
const templeEventPosters = new Set([
  'image-eb3589862e788ef5bb315688a7fb73cd0809d6da-1200x1600-jpg',
  'image-9eff9d00a33e2df9b14edd4ee5e256d40f0a2a66-1132x1600-jpg',
])

const jetavanaPosters = new Set([
  'image-0a4b77a44ab4c14d4eebc77d8f6a385d9ba8ba63-1152x1440-webp',
  'image-0bf99f7a20d7c4770d523bf7175c9d49030353d2-1152x1440-webp',
])
const jetavanaVenue = {
  name: 'Pusdiklat Jetavana Arama',
  streetAddress: null,
  addressLocality: 'Namorambe, Deli Serdang',
  addressRegion: 'Sumatera Utara',
  postalCode: '20353',
  addressCountry: 'ID',
}

export const Route = createFileRoute('/events/$slug')({
  loaderDeps: langDeps,
  loader: async ({ params, deps: { lang } }) => {
    const data = await getEvent({ data: { slug: params.slug, lang } })
    const poster = data.event.image?.asset?._ref ?? ''
    const atTemple = data.event.atTemple ?? (!data.event.venue && templeEventPosters.has(poster))
    const venue = atTemple ? null : (data.event.venue ?? (jetavanaPosters.has(poster) ? jetavanaVenue : null))
    return { ...data, atTemple, venue }
  },
  head: ({ matches, loaderData }) => {
    if (!loaderData) return {}
    const { event, atTemple, venue } = loaderData
    const { settings, lang, t } = headContext(matches)
    const path = `/events/${event.slug}/`
    const image = ogImageUrl(event.seo?.ogImage) ?? ogImageUrl(event.image)
    const description = clean(event.shortDescription) || blocksToText(event.description).slice(0, 300)
    const location =
      atTemple && clean(settings?.footer.address)
        ? { '@id': templeId() }
        : venue && {
            '@type': 'Place',
            name: venue.name,
            address: {
              '@type': 'PostalAddress',
              streetAddress: venue.streetAddress || undefined,
              addressLocality: venue.addressLocality,
              addressRegion: venue.addressRegion || undefined,
              postalCode: venue.postalCode || undefined,
              addressCountry: venue.addressCountry,
            },
          }
    return buildHead({
      title: event.title,
      description,
      seo: event.seo,
      image: event.image,
      path,
      settings,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: event.title,
          inLanguage: LANG_TAGS[lang].html,
          ...(description ? { description } : {}),
          startDate: event.startDate,
          ...(event.endDate ? { endDate: event.endDate } : {}),
          ...(image ? { image: [image] } : {}),
          url: absoluteUrl(path, lang),
          ...(location ? { location, eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode' } : {}),
          organizer: { '@id': organizationId() },
        },
        breadcrumbs(
          [
            [t.events, '/events/'],
            [event.title, path],
          ],
          lang,
        ),
      ],
    })
  },
  component: EventPage,
})

function EventPage() {
  const { event, today, atTemple, venue } = Route.useLoaderData()
  const { footer } = useLoaderData({ from: '__root__' })
  const isPast = (event.endDate ?? event.startDate) < today
  const contacts = event.contacts?.length ? event.contacts : footer.contacts
  const lang = useLang()
  const t = useT()
  return (
    <article>
      <PageHeader eyebrow={t.eventTypes[event.type] ?? t.event} title={event.title} />
      <div className="mx-auto grid max-w-site gap-10 px-4 py-section sm:px-6 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0">
          {event.image?.asset && (
            <SanityImage
              image={event.image}
              sizes="(min-width: 1024px) 44rem, 100vw"
              priority
              className="mb-10 w-full rounded-card shadow-md"
            />
          )}
          <RichText value={event.description} />
        </div>
        <aside
          aria-label={t.eventDetails}
          className="h-fit rounded-card border border-gold-400/30 bg-white/70 p-6 shadow-sm lg:sticky lg:top-28"
        >
          {isPast && (
            <p className="mb-4 rounded-lg bg-cream-100 px-3 py-2 font-semibold text-brown-700">{t.eventEnded}</p>
          )}
          <dl className="space-y-4">
            <div>
              <dt className="font-semibold text-brown-900">{t.when}</dt>
              <dd>{formatDateRange(event.startDate, event.endDate, lang)}</dd>
            </div>
            {atTemple && clean(footer.address) && (
              <div>
                <dt className="font-semibold text-brown-900">{t.address}</dt>
                <dd>
                  <Link to="/contact/" className="underline underline-offset-4 hover:text-brown-700">
                    {footer.siteName}
                  </Link>
                  <p className="whitespace-pre-line">{clean(footer.address)}</p>
                </dd>
              </div>
            )}
            {venue && (
              <div>
                <dt className="font-semibold text-brown-900">{t.address}</dt>
                <dd>
                  <p>{venue.name}</p>
                  {venue.streetAddress && <p>{venue.streetAddress}</p>}
                  <p>{[venue.addressLocality, venue.addressRegion, venue.postalCode].filter(Boolean).join(', ')}</p>
                </dd>
              </div>
            )}
            {event.sessions && event.sessions.length > 0 && (
              <div>
                <dt className="font-semibold text-brown-900">{t.sessions}</dt>
                {event.sessions.map((s) => (
                  <dd key={s._key}>
                    {s.label}: {formatDateRange(s.start, s.end, lang)}
                  </dd>
                ))}
              </div>
            )}
            {clean(event.guide) && (
              <div>
                <dt className="font-semibold text-brown-900">{t.guidedByLabel}</dt>
                <dd>
                  {event.guideSlug ? (
                    <Link
                      to="/teachers/"
                      hash={event.guideSlug}
                      className="underline underline-offset-4 hover:text-brown-700"
                    >
                      {clean(event.guide)}
                    </Link>
                  ) : (
                    clean(event.guide)
                  )}
                </dd>
              </div>
            )}
            <div>
              <dt className="sr-only">{t.whoCanJoin}</dt>
              <dd>
                <AudienceBadge audience={event.audience} />
              </dd>
            </div>
          </dl>
          {!isPast && (
            <div className="mt-6">
              <p className="mb-3 font-semibold text-brown-900">{t.questionsOrRegistration}</p>
              <WhatsAppButtons contacts={contacts} message={t.askAbout(event.title)} />
            </div>
          )}
          <Link
            to={isPast ? '/events/past/' : '/events/'}
            className="mt-6 inline-flex min-h-11 items-center font-semibold text-brown-700 hover:underline"
          >
            {isPast ? t.allPastEvents : t.allUpcomingEvents}
          </Link>
        </aside>
      </div>
    </article>
  )
}
