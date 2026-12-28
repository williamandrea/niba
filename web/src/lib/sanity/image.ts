import { createImageUrlBuilder } from '@sanity/image-url'
import { env } from '~/env'
import type { Lang } from '../i18n'
import { clean } from '../text'

const builder = createImageUrlBuilder({
  projectId: env.SANITY_PROJECT_ID || 'missing-project-id',
  dataset: env.SANITY_DATASET,
})

/** The parts of a Sanity image field that the site needs. */
export type SanityImageSource = {
  asset?: { _ref: string } | null
  hotspot?: { x?: number; y?: number; width?: number; height?: number } | null
  crop?: { top?: number; bottom?: number; left?: number; right?: number } | null
  alt?: string | null
  altId?: string | null
  decorative?: boolean | null
}

export function urlFor(source: SanityImageSource) {
  return builder.image(source).auto('format')
}

/** Reads width and height from an asset id like `image-abc-1200x800-jpg`. */
export function imageDimensions(source: SanityImageSource) {
  const match = /-(\d+)x(\d+)-/.exec(source.asset?._ref ?? '')
  if (!match) return null
  const width = Number(match[1])
  const height = Number(match[2])
  if (!width || !height) return null
  // Apply crop so the ratio matches what the CDN returns.
  const crop = source.crop
  const w = width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0))
  const h = height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0))
  return { width: Math.round(w), height: Math.round(h) }
}

export function hasImage(source: SanityImageSource | null | undefined): source is SanityImageSource {
  return Boolean(source?.asset?._ref)
}

// Descriptions verified against the current public images. Editor text can supersede these defaults.
const auditedAlt: Record<string, Record<Lang, string>> = {
  'image-10c2d2c5e02a490bca95d7b252dda9bf6c3cf405-1440x1440-webp': {
    en: 'Seated Buddha statue in a gold robe with a colorful halo',
    id: 'Arca Buddha duduk berjubah emas dengan lingkar cahaya berwarna-warni',
  },
  'image-1610a1d60f02b6e8b8fd47b18854dd49a4128355-1353x1413-jpg': {
    en: 'Dhammapada illustration of a blue rider above a group of reclining people',
    id: 'Ilustrasi Dhammapada yang menampilkan penunggang berwarna biru di atas sekelompok orang yang berbaring',
  },
}

// Preserve existing assets and give the reviewed priority photos Indonesian descriptions
// until their editable altId fields are filled in.
const auditedAltId: Record<string, string> = {
  a3492b77748ce0ef8c3e9701a52a44539811257a:
    'Anak-anak NIBA berseragam putih membaca Dhammapada di meja saat guru berbicara di depan arca Buddha berwarna emas.',
  '0ea011662837707ba885404b0baf308edf2ed672':
    'Guru NIBA berpakaian putih merangkapkan kedua telapak tangan sambil berbicara kepada anak-anak di depan arca Buddha berwarna emas.',
  e78b76e5b8f72e05f4a7172b92a4fdbc410727c0:
    'Anak-anak NIBA berseragam putih duduk di atas bantal dan merangkapkan kedua telapak tangan sebagai tanda hormat.',
  eb3589862e788ef5bb315688a7fb73cd0809d6da:
    'Poster retret meditasi Release & Renew bersama Ven. Bopagoda Sumanadhamma Thero di Na Uyana Aranya Indonesia, 25–31 Desember 2026.',
  '9eff9d00a33e2df9b14edd4ee5e256d40f0a2a66':
    'Poster pembacaan paritta dengan arca Buddha, bunga teratai, dan pelita. Jumat, 1 Januari 2027 pukul 19.00 WIB di Na Uyana Aranya Indonesia.',
  c899b378097645614782e797de9e69f33ee41bd6:
    'Remaja NIBA duduk di meja dan mendengarkan guru berbicara melalui mikrofon.',
  c0114d09016399a622d858ffc975a22515b18069:
    'Anak-anak duduk di meja warna-warni dan mendengarkan guru yang memegang mikrofon.',
  '9c8a4efea8aa888be21af28a10a6274abea04c28':
    'Anak-anak berseragam NIBA membaca di meja merah muda saat guru mengajar di depan kelas.',
  '803b6db6b8698e61d2358ef0bdea0d387960dedc':
    'Anak laki-laki berseragam NIBA mengikuti pelajaran di layar di depan kelas.',
  '04cec12883afc73d5c8b840d65e63253945c8c77':
    'Siswa NIBA, guru, dan para Bhante berlutut dengan kedua telapak tangan dirangkapkan di depan arca Buddha dan rangkaian bunga bertuliskan NIBA.',
  adb8de4ba2721f5e12d2b169fa1858b38f74cc9f:
    'Anak laki-laki berseragam NIBA menyusun balok kecil berwarna-warni di meja merah muda.',
  '50c5e9bf5bef91d5a590cad70ff0300ea25eeda7': 'Remaja berseragam NIBA bermain catur dan berbagi makanan ringan.',
  '2d47621257478e9b501cac09abdcae8c7c243167':
    'Anak perempuan membuat kerajinan bunga dalam pot kecil dengan bantuan guru.',
  '0dd484027518cdcf3fdc476bfb51f9852b0117f4': 'Anak perempuan berseragam NIBA belajar merenda dengan benang.',
  '90fb2b1add61983793c89e673452d7daef5ee1b7':
    'Anak-anak mengerjakan kerajinan diamond painting di meja hijau dan merah muda.',
  '7473fc45ec7b6c06eede6b72961ba6be3c35346c': 'Poster kalender kelas NIBA untuk Januari hingga Juni 2027.',
  '3befedd2b9a0b6d10e9a917e86d5575fa29efd3e': 'Poster enam tata krama di kelas NIBA.',
  bb95465352446eed7ec37e7321dccff7233dddbe: 'Poster kegiatan piṇḍapāta.',
  '379e162a3aa4aefd5c2c018e2798157b9b2c4f71': 'Poster diskusi Abhidhamma dan meditasi Rūpakammaṭṭhāna.',
  '6046edfe288b20d64841209ec2222f8821fbcf31': 'Poster meditasi mettā.',
  f181c925cabfb89817d4df5f594285d3223ad588: 'Poster pembacaan paritta khusus.',
  '0a4b77a44ab4c14d4eebc77d8f6a385d9ba8ba63': 'Poster Pabbajjā 23–30 Mei 2026 di Pusdiklat Jetavana Arama.',
  '0bf99f7a20d7c4770d523bf7175c9d49030353d2':
    'Poster retret meditasi mettā 14–24 Maret 2026 di Pusdiklat Jetavana Arama.',
}

export function imageAlt(image: SanityImageSource | null | undefined, lang: Lang) {
  if (!image || image.decorative) return ''
  const ref = image.asset?._ref ?? ''
  const fallback = auditedAlt[ref]
  const asset = ref.split('-')[1] ?? ''
  const legacy = clean(image.alt)
  const english = fallback && /^(hero section$|Dhammapada Verse )/i.test(legacy) ? '' : legacy
  const translatedPortrait = english.startsWith('Portrait of ') ? `Potret ${english.slice(12)}` : ''
  return lang === 'id'
    ? clean(image.altId) || fallback?.id || auditedAltId[asset] || translatedPortrait || english
    : english || fallback?.en || ''
}
