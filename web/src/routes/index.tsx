import { createFileRoute, useLoaderData } from '@tanstack/react-router'
import { buildHead, rootSettings, websiteJsonLd } from '~/lib/seo'
import { langDeps } from '~/lib/i18n'
import { getHome } from '~/lib/sanity/api'
import { clean } from '~/lib/text'
import {
  DhammaResources,
  EventsSection,
  FeaturedVerse,
  Hero,
  InstagramSection,
  Intro,
  LatestArticles,
  ProgramsSection,
  TeacherQuote,
  TeachersSection,
  VenerablesSection,
} from '~/components/home/HomeSections'

export const Route = createFileRoute('/')({
  loaderDeps: langDeps,
  loader: ({ deps: { lang } }) => getHome({ data: { lang } }),
  head: ({ loaderData, matches }) => {
    const settings = rootSettings(matches)
    const head = buildHead({ path: '/', settings, jsonLd: [websiteJsonLd(settings)] })
    const hero = loaderData?.home?.hero
    const verse = clean(hero?.paliVerse)
    const fonts = [
      ...(verse ? ['/fonts/amita-bold-latin.woff2'] : []),
      ...(/[\u0100-\u02ff\u1d00-\u1eff]/u.test(verse) ? ['/fonts/amita-bold-latin-ext.woff2'] : []),
      ...(clean(hero?.meaning) ? ['/fonts/libre-baskerville-italic-var.woff2'] : []),
    ]
    return {
      ...head,
      links: [
        ...fonts.map((href) => ({ rel: 'preload', href, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })),
        ...head.links,
      ],
    }
  },
  component: HomePage,
})

function HomePage() {
  const data = Route.useLoaderData()
  const { siteName } = useLoaderData({ from: '__root__' })
  const home = data.home
  return (
    <>
      <Hero
        siteName={siteName}
        image={home?.hero?.image}
        heading={home?.hero?.heading}
        paliVerse={home?.hero?.paliVerse}
        meaning={home?.hero?.meaning}
        tagline={home?.hero?.tagline}
        button={home?.hero?.button}
      />
      <Intro
        heading={home?.intro?.heading}
        text={home?.intro?.text}
        images={home?.intro?.images}
        buttons={home?.intro?.buttons}
      />
      <TeacherQuote quote={home?.teacherQuote?.quote} teacher={home?.teacherQuote?.teacher} />
      <EventsSection events={data.events} hasPastEvents={data.hasPastEvents} />
      <TeachersSection teachers={data.teachers} />
      <VenerablesSection venerables={data.venerables} intro={home?.venerablesIntro} />
      <ProgramsSection programs={data.programs} intro={home?.programsIntro} />
      <DhammaResources />
      <LatestArticles articles={data.articles} />
      <InstagramSection feed={data.instagram} heading={home?.instagram?.heading} />
      <FeaturedVerse featured={data.featured} />
    </>
  )
}
