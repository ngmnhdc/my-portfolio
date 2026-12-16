import Image from 'next/image'
import { asset } from '~/lib/asset'

/**
 * An image drawn as a halftone "print": grayscale and high contrast under a fine dot screen. It develops into
 * full color when the image itself, or its parent link (.blog-row / .dock-item), is hovered.
 * Size and shape come from the parent and `className`; the dot size can be changed with `--print-dot`.
 */
export function PrintImage({ src, width, height, alt = '', className = '' }: { src: string; width: number; height: number; alt?: string; className?: string }) {
  return (
    <span className={`print-img ${className}`}>
      <Image src={asset(src)} alt={alt} width={width} height={height} />
    </span>
  )
}
