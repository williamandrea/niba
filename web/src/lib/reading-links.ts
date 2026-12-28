type Entry = { slug: string; title: string }
export type ReadingLink = { href: string; title: string }

function uniqueEntries<T extends Entry>(entries: T[]) {
  return [...new Map(entries.filter((entry) => entry.title && entry.slug).map((entry) => [entry.slug, entry])).values()]
}

function readingLinks(entries: Entry[], index: number, category: string, related: Entry[]) {
  function link(entry: Entry): ReadingLink {
    return { href: `/${category}/${entry.slug}/`, title: entry.title }
  }
  const previous = index > 0 ? entries[index - 1] : undefined
  const next = index >= 0 ? entries[index + 1] : undefined
  return {
    previous: previous ? link(previous) : null,
    next: next ? link(next) : null,
    related: related
      .filter((entry) => entry !== previous && entry !== next)
      .slice(0, 3)
      .map(link),
  }
}

export function articleLinks(siblings: (Entry & { storyHeading: string | null })[], category: string, slug: string) {
  const articles = uniqueEntries(siblings)
  const others = articles.filter((item) => item.slug !== slug)
  if (category !== 'dhammapada') return readingLinks([], -1, category, others)

  // Use the first verse in the published slug. Multi-verse stories share one URL.
  const verses = articles
    .flatMap((entry) => {
      const match = /^dhammapada-verse-(\d+)(?:-|$)/.exec(entry.slug)
      return match
        ? [
            {
              ...entry,
              number: Number(match[1]),
              chapter: /^(\d+)\s*\(\d+\)/.exec(entry.storyHeading ?? '')?.[1],
              subject: entry.slug.split('-the-story-of-')[1],
            },
          ]
        : []
    })
    .sort((a, b) => a.number - b.number)
  const index = verses.findIndex((entry) => entry.slug === slug)
  const current = verses[index]
  if (!current) return readingLinks([], -1, category, others)
  const sameSubject = (entry: typeof current) => Boolean(current.subject && entry.subject === current.subject)
  const related = verses
    .filter(
      (entry) => entry !== current && (sameSubject(entry) || (current.chapter && entry.chapter === current.chapter)),
    )
    .sort(
      (a, b) =>
        Number(sameSubject(b)) - Number(sameSubject(a)) ||
        Math.abs(a.number - current.number) - Math.abs(b.number - current.number),
    )
  return readingLinks(verses, index, category, related)
}

export function chantLinks(siblings: Entry[], order: (string | null)[], slug: string) {
  const pages = uniqueEntries(siblings)
  const byPath = new Map(pages.map((entry) => [`/chanting/${entry.slug}/`, entry]))
  const chants = [...new Set(order.flatMap((href) => (href && byPath.get(href)) || []))]
  const index = chants.findIndex((entry) => entry.slug === slug)
  // These terms occur in the published page slugs, including numbered parts of a chant.
  const terms = ['metta', 'maranassati', 'bhumivasena', 'disapharana', 'anodhiso', 'odhiso']
  const topics = terms.filter((term) => slug.split('-').includes(term))
  const related = pages
    .filter((entry) => entry.slug !== slug)
    .map((entry) => ({
      entry,
      matches: topics.filter((topic) => entry.slug.split('-').includes(topic)).length,
    }))
    .filter(({ matches }) => matches > 0)
    .sort((a, b) => b.matches - a.matches || a.entry.slug.localeCompare(b.entry.slug))
  return readingLinks(
    chants,
    index,
    'chanting',
    related.map(({ entry }) => entry),
  )
}
