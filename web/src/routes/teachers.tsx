import { createFileRoute } from '@tanstack/react-router'
import { absoluteUrl, buildHead, breadcrumbs, headContext } from '~/lib/seo'
import { langDeps, localizePath, useLang, useT } from '~/lib/i18n'
import { getTeachers } from '~/lib/sanity/api'
import { biography } from '~/lib/teacherProfiles'
import { PageHeader } from '~/components/ui/PageHeader'
import { PageSections } from '~/components/page/PageSections'
import { TeacherPhoto } from '~/components/ui/TeacherPhoto'

const copy = {
  en: {
    title: 'Meditation Teachers & Biographies',
    description:
      'Meet Pa-Auk Sayadaw, Ariyadhamma, Ariyananda and the founders of the Galduwa tradition. Explore their lives, meditation teachings and books.',
    intro:
      'How did a meditation method from Myanmar reach a forest monastery in Sri Lanka and a community in Medan? These five biographies trace the teachers, journeys and books that connect them.',
    tradition: 'Our meditation tradition',
    body: 'Na Uyana Aranya in Sri Lanka belongs to the Galduwa forest tradition. Two teachers from this community, Ariyadhamma and Ariyananda, travelled to Myanmar to study meditation. Their journeys help explain why a Sri Lankan forest monastery teaches the Pa-Auk method. Our community in Medan follows this method too.',
    faq: 'Frequently asked questions',
    questions: [
      [
        'Who founded the Galduwa tradition?',
        'Mātara Ñāṇārāma and Kaḍaveddūwe Jinavaṁsa established the Sri Kalyāṇī Yogāśrama Saṃsthā in 1951. Galduwa is another name for this association of forest monasteries.',
      ],
      [
        'Which teacher visited Indonesia?',
        'Na Uyana records that Nauyane Ariyadhamma gave Dhamma talks and led meditation programmes in Java and Sumatra.',
      ],
      [
        'What do samatha and vipassanā mean?',
        'Samatha develops calm and concentration. Vipassanā develops insight into the changing, unsatisfactory and impersonal nature of conditioned experience.',
      ],
      [
        'Where can I read Pa-Auk Sayadaw’s teachings?',
        'Our book collection includes Knowing and Seeing, an overview of the training, and Mindfulness of Breathing, a guide to ānāpānasati.',
      ],
      [
        'Who lives at the centre in Medan?',
        'The teachers profiled here include earlier generations and teachers abroad. Our Residing Venerables page introduces the monastics living at the centre.',
      ],
    ],
    sources: 'Sources and further reading',
    links: ['About our community', 'Meditation guide', 'Dhamma books', 'Residing Venerables', 'Articles', 'Videos'],
  },
  id: {
    title: 'Biografi Guru Meditasi',
    description:
      'Kenali riwayat hidup Pa-Auk Sayadaw, Ariyadhamma, Ariyananda, dan para pendiri tradisi Galduwa serta ajaran meditasi mereka di Na Uyana.',
    intro:
      'Bagaimana metode meditasi dari Myanmar sampai ke sebuah vihara hutan di Sri Lanka dan komunitas di Medan? Riwayat hidup kelima guru ini memperlihatkan hubungan tersebut melalui perjalanan, bimbingan, dan karya mereka.',
    tradition: 'Tradisi meditasi kami',
    body: 'Na Uyana Aranya di Sri Lanka merupakan bagian dari tradisi vihara hutan Galduwa. Dua guru dari lingkungan ini, Ariyadhamma dan Ariyananda, pergi ke Myanmar untuk mendalami meditasi. Perjalanan keduanya membantu kita memahami mengapa metode Pa-Auk diajarkan di sebuah vihara hutan di Sri Lanka. Komunitas kami di Medan juga mengikuti metode ini.',
    faq: 'Pertanyaan yang sering diajukan',
    questions: [
      [
        'Siapa pendiri tradisi Galduwa?',
        'Mātara Ñāṇārāma dan Kaḍaveddūwe Jinavaṁsa mendirikan Sri Kalyāṇī Yogāśrama Saṃsthā pada 1951. Galduwa adalah nama lain bagi perhimpunan vihara hutan ini.',
      ],
      [
        'Siapa yang pernah mengajar di Indonesia?',
        'Menurut catatan Na Uyana, Nauyane Ariyadhamma pernah memberikan ceramah Dhamma dan membimbing kegiatan meditasi di Jawa serta Sumatra.',
      ],
      [
        'Apa arti samatha dan vipassanā?',
        'Samatha mengembangkan ketenangan dan pemusatan batin. Vipassanā mengembangkan pandangan terang untuk memahami bahwa segala sesuatu yang berkondisi tidak kekal, tidak memuaskan, dan bukan diri.',
      ],
      [
        'Di mana saya dapat membaca ajaran Pa-Auk Sayadaw?',
        'Koleksi buku kami memuat Knowing and Seeing yang membahas tahapan latihan serta Mindfulness of Breathing yang mengulas perhatian pada napas (ānāpānasati).',
      ],
      [
        'Siapa yang menetap di Medan?',
        'Halaman ini juga memuat riwayat guru terdahulu dan guru di luar negeri. Untuk mengenal para Bhikkhu yang menetap di Medan, lihat halaman Bhikkhu yang Tinggal Bersama Kami.',
      ],
    ],
    sources: 'Sumber dan bacaan lebih lanjut',
    links: ['Tentang kami', 'Panduan meditasi', 'Buku Dhamma', 'Bhikkhu yang Tinggal Bersama Kami', 'Artikel', 'Video'],
  },
}
const sources = [
  ['Na Uyana · Venerable Teachers', 'https://nauyana.org/venerable-teachers-english/'],
  ['Na Uyana · Na Uyana Aranya', 'https://nauyana.org/na-uyana-english/'],
  [
    'Na Uyana · Footprints on the Wonderful Path to Buddhahood',
    'https://drive.google.com/file/d/1hHvmAFqW3DVhBfkzKUg4MKjjaHELIjS5/view?usp=sharing',
  ],
  ['Pa-Auk Forest Monastery · The Principal Teacher', 'https://www.paaukforestmonastery.org/about-us'],
  [
    'Buddhist Publication Society · The Seven Stages of Purification and the Insight Knowledges',
    'https://bps.lk/book/the-seven-stages-of-purification-the-and-the-insight-knowledges',
  ],
] as const
const paths = ['/about/', '/meditation/', '/books/', '/residing-venerables/', '/blog/', '/videos/']
export const Route = createFileRoute('/teachers')({
  loaderDeps: langDeps,
  loader: ({ deps: { lang } }) => getTeachers({ data: { lang } }),
  head: ({ matches, loaderData }) => {
    const { settings, lang, t } = headContext(matches)
    const c = copy[lang]
    const list = (loaderData?.teachers ?? []).map((teacher, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Person',
        name: teacher.fullName,
        alternateName: teacher.shortName || undefined,
        url: teacher.slug ? absoluteUrl('/teachers/', lang) + '#' + teacher.slug : undefined,
        description: biography(teacher, lang)[0],
      },
    }))
    return buildHead({
      title: c.title,
      description: c.description,
      seo: loaderData?.page?.seo,
      path: '/teachers/',
      settings,
      jsonLd: [
        breadcrumbs([[t.ourTeachers, '/teachers/']], lang),
        ...(list.length
          ? [{ '@context': 'https://schema.org', '@type': 'ItemList', name: t.ourTeachers, itemListElement: list }]
          : []),
      ],
    })
  },
  component: TeachersPage,
})

function TeachersPage() {
  const { teachers, page } = Route.useLoaderData()
  const t = useT()
  const lang = useLang()
  const c = copy[lang]
  return (
    <>
      <PageHeader eyebrow={t.about} title={page?.title || t.ourTeachers} intro={page?.intro || c.intro} />
      <div className="mx-auto max-w-5xl px-4 py-section sm:px-6">
        <nav aria-label={t.teachers} className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-brown-700">
          {teachers
            .filter((teacher) => teacher.slug)
            .map((teacher) => (
              <a
                className="inline-flex min-h-11 items-center underline underline-offset-4"
                key={teacher._id}
                href={'#' + teacher.slug}
              >
                {teacher.shortName || teacher.fullName}
              </a>
            ))}
        </nav>
        {teachers.map((teacher) => (
          <article
            key={teacher._id}
            id={teacher.slug}
            className="mt-8 grid scroll-mt-28 items-start gap-6 border-t border-gold-400/30 pt-8 md:grid-cols-[13rem_1fr] md:gap-10"
          >
            <div className="mx-auto w-36 overflow-hidden rounded-card md:w-full">
              <TeacherPhoto photo={teacher.photo} name={teacher.fullName} sizes="(min-width: 768px) 208px, 144px" />
            </div>
            <div className="min-w-0 space-y-4 leading-relaxed">
              <h2 className="text-center text-2xl leading-snug md:text-left">{teacher.fullName}</h2>
              {biography(teacher, lang).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
        <section className="mx-auto mt-12 max-w-3xl space-y-4 leading-relaxed">
          <h2 className="text-2xl">{c.tradition}</h2>
          <p>{c.body}</p>
          <h2 className="pt-6 text-2xl">{c.faq}</h2>
          {c.questions.map(([q, a]) => (
            <details key={q} className="border-b border-gold-400/30 pb-4">
              <summary className="cursor-pointer py-2 font-semibold">{q}</summary>
              <p className="mt-2">{a}</p>
            </details>
          ))}
          <h2 className="pt-6 text-2xl">{c.sources}</h2>
          <ul className="list-disc space-y-2 pl-5">
            {sources.map(([label, url]) => (
              <li key={url}>
                <a className="text-brown-700 underline underline-offset-4" href={url}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-5 gap-y-3 pt-4">
            {paths.map((path, i) => (
              <a key={path} href={localizePath(path, lang)} className="text-brown-700 underline underline-offset-4">
                {c.links[i]}
              </a>
            ))}
          </div>
        </section>
      </div>
      <PageSections sections={page?.body} />
    </>
  )
}
