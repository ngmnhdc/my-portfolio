import Image from 'next/image'
import { asset } from '~/lib/asset'

/**
 * An image drawn as a halftone "print": grayscale and high contrast under a fine dot screen. It develops into
 * full color when the image itself, or its parent link (.blog-row / .dock-item), is hovered or the dock item is active.
 * Size and shape come from the parent and `className`; the dot size can be changed with `--print-dot`.
 * Pass `priority` for an above-the-fold image so it is preloaded.
 */
export function PrintImage({
  src,
  width,
  height,
  alt = '',
  className = '',
  priority = false,
}: {
  src: string
  width: number
  height: number
  alt?: string
  className?: string
  priority?: boolean
}) {
  return (
    <span className={`print-img ${className}`}>
      <Image src={asset(src)} alt={alt} width={width} height={height} priority={priority} />
    </span>
  )
}
