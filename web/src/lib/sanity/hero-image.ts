import { env } from '~/env'

export const HERO_IMAGE_PATH = '/_hero-image/'
export const HERO_IMAGE_WIDTHS = [320, 480, 640, 736, 800, 1024, 1280, 1600, 2000]
const rasterAsset = /^[a-f0-9]{40}-\d+x\d+\.(avif|gif|jpe?g|png|webp)$/i

// Request the same WebP rendition directly from Sanity, avoiding the extra app hop.
export function heroImageUrl(sanityUrl: string) {
  const url = new URL(sanityUrl)
  const asset = url.pathname.slice(url.pathname.lastIndexOf('/') + 1)
  if (!rasterAsset.test(asset)) return sanityUrl
  url.searchParams.delete('auto')
  url.searchParams.set('q', '64')
  url.searchParams.set('fm', 'webp')
  return url.href
}

export async function serveHeroImage(url: URL, method: 'GET' | 'HEAD') {
  const asset = url.pathname.slice(HERO_IMAGE_PATH.length)
  const width = Number(url.searchParams.get('w'))
  const rect = url.searchParams.get('rect')
  // Requests only address raster assets in this site's public dataset.
  if (
    !rasterAsset.test(asset) ||
    !Number.isInteger(width) ||
    width < 1 ||
    (width >= HERO_IMAGE_WIDTHS[0]! && !HERO_IMAGE_WIDTHS.includes(width)) ||
    (rect !== null && !/^\d+,\d+,[1-9]\d*,[1-9]\d*$/.test(rect))
  ) {
    return new Response(null, { status: 404 })
  }

  const source = new URL(`https://cdn.sanity.io/images/${env.SANITY_PROJECT_ID}/${env.SANITY_DATASET}/${asset}`)
  if (rect) source.searchParams.set('rect', rect)
  source.searchParams.set('w', String(width))
  source.searchParams.set('q', '72')
  source.searchParams.set('fm', 'webp')
  try {
    const image = await fetch(source, { method, signal: AbortSignal.timeout(3_000) })
    const contentType = image.headers.get('Content-Type')
    if (image.ok && contentType?.startsWith('image/')) {
      return new Response(image.body, {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
          'CDN-Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=86400',
        },
      })
    }
  } catch {
    // Allow the browser to try Sanity directly if this server cannot reach it.
  }
  return new Response(null, { status: 302, headers: { Location: source.href, 'Cache-Control': 'no-store' } })
}
