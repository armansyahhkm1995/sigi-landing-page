import type { Screen } from '@/features/site/components/screen-shot'
import type { Media } from '@/types/cms'

/** Gambar tegak adalah layar HP, gambar mendatar adalah layar web. */
export function toScreen(media: Media | null | undefined): Screen | null {
  if (!media?.url) return null
  return { src: media.url, phone: (media.height ?? 0) > (media.width ?? 1) }
}
