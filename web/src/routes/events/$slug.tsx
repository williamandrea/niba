import { Link, createFileRoute, useLoaderData } from '@tanstack/react-router'
import {
  absoluteUrl,
  buildHead,
  breadcrumbs,
  headContext,
  ogImageUrl,
  organizationId,
  postalAddress,
  templeId,
} from '~/lib/seo'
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
    const { event } = data
    const eventStatus = event.eventStatus ?? 'EventScheduled'
    const previousStartDate = eventStatus === 'EventRescheduled' ? event.previousStartDate : null
    // The Pabbajjā poster and the linked teacher disagree. Use the corrected guide once published.
    const guide =
      event._id === 'event-pabbajja-2026' && event.guideSlug === 'ariyadhamma-mahathero' ? '' : clean(event.guide)
    const url = event.registrationUrl?.trim()
    const registrationUrl = url && /^https?:\/\//i.test(url) && URL.canParse(url) ? url : null
    const price = event.registrationPrice
    const registrationPrice = typeof price === 'number' && Number.isSafeInteger(price) && price >= 0 ? price : null
    return { ...data, atTemple, venue, eventStatus, previousStartDate, guide, registrationUrl, registrationPrice }
  },
  head: ({ matches, loaderData }) => {
    if (!loaderData) return {}
    const { event, atTemple, venue, eventStatus, previousStartDate, guide, registrationUrl, registrationPrice } =
      loaderData
    const { settings, lang, t } = headContext(matches)
    const path = `/events/${event.slug}/`
    const image = ogImageUrl(event.seo?.ogImage) ?? ogImageUrl(event.image)
    const description = clean(event.shortDescription) || blocksToText(event.description).slice(0, 300)
    const templeAddress = atTemple ? postalAddress(settings?.footer.address) : undefined
    const location = templeAddress
      ? { '@type': 'Place', '@id': templeId(), name: settings?.siteName, address: templeAddress }
      : venue?.name &&
        venue.addressLocality &&
        venue.addressCountry && {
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
    const eventEligible = location && !event.excludeFromEventSearch && event._id !== 'event-niba-semester-ii-2026-2027'
    const availability = event.registrationAvailability
    const offers =
      registrationUrl && registrationPrice !== null && availability
        ? {
            '@type': 'Offer',
            url: registrationUrl,
            price: registrationPrice,
            priceCurrency: 'IDR',
            availability: `https://schema.org/${availability}`,
          }
        : undefined
    return buildHead({
      title: event.title,
      description,
      seo: event.seo,
      image: event.image,
      path,
      settings,
      jsonLd: [
        ...(eventEligible
          ? [
              {
                '@context': 'https://schema.org',
                '@type': 'Event',
                name: event.title,
                inLanguage: LANG_TAGS[lang].html,
                ...(description ? { description } : {}),
                startDate: event.startDate,
                ...(event.endDate ? { endDate: event.endDate } : {}),
                eventStatus: `https://schema.org/${eventStatus}`,
                ...(previousStartDate ? { previousStartDate } : {}),
                ...(image ? { image: [image] } : {}),
                url: absoluteUrl(path, lang),
                location,
                eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
                organizer: { '@id': organizationId() },
                ...(guide ? { performer: { '@type': 'Person', name: guide } } : {}),
                ...(offers ? { offers } : {}),
              },
            ]
          : []),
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
  const { event, today, atTemple, venue, eventStatus, previousStartDate, guide, registrationUrl, registrationPrice } =
    Route.useLoaderData()
  const { footer } = useLoaderData({ from: '__root__' })
  const isPast = (event.endDate ?? event.startDate) < today
  const contacts = event.contacts?.length ? event.contacts : footer.contacts
  const lang = useLang()
  const t = useT()
  const isInterrupted = eventStatus === 'EventCancelled' || eventStatus === 'EventPostponed'
  const notice = isPast && !isInterrupted ? t.eventEnded : t.eventStatus[eventStatus]
  const availability = event.registrationAvailability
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
          {notice && <p className="mb-4 rounded-lg bg-cream-100 px-3 py-2 font-semibold text-brown-700">{notice}</p>}
          <dl className="space-y-4">
            <div>
              <dt className="font-semibold text-brown-900">{isInterrupted ? t.originallyScheduled : t.when}</dt>
              <dd>{formatDateRange(event.startDate, event.endDate, lang)}</dd>
            </div>
            {previousStartDate && (
              <div>
                <dt className="font-semibold text-brown-900">{t.originallyScheduled}</dt>
                <dd>{formatDateRange(previousStartDate, null, lang)}</dd>
              </div>
            )}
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
            {guide && (
              <div>
                <dt className="font-semibold text-brown-900">{t.guidedByLabel}</dt>
                <dd>
                  {event.guideSlug ? (
                    <Link
                      to="/teachers/"
                      hash={event.guideSlug}
                      className="underline underline-offset-4 hover:text-brown-700"
                    >
                      {guide}
                    </Link>
                  ) : (
                    guide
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
            {registrationPrice !== null && (
              <div>
                <dt className="font-semibold text-brown-900">{t.registrationPrice}</dt>
                <dd>
                  {registrationPrice === 0
                    ? t.freeAdmission
                    : new Intl.NumberFormat(lang, {
                        style: 'currency',
                        currency: 'IDR',
                        maximumFractionDigits: 0,
                      }).format(registrationPrice)}
                </dd>
              </div>
            )}
            {availability && (
              <div>
                <dt className="font-semibold text-brown-900">{t.registrationAvailability}</dt>
                <dd>{t.ticketAvailability[availability]}</dd>
              </div>
            )}
          </dl>
          {registrationUrl && (
            <a href={registrationUrl} className="mt-6 block font-semibold text-brown-700 underline underline-offset-4">
              {t.registrationDetails}
            </a>
          )}
          {!isPast && !isInterrupted && (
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
