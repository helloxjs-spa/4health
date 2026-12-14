import type { StaticImageData } from "next/image";

type Props = {
  image: StaticImageData;
  alt: string;
  /** Rendered width in CSS pixels; height follows the image's aspect ratio. */
  width: number;
  priority?: boolean;
  className?: string;
};

/**
 * Plain <img> for statically imported, pre-sized assets.
 *
 * We do not use next/image: it adds inline `style` attributes, which the
 * nonce-based CSP blocks (style-src has no 'unsafe-inline'), and runtime
 * optimization is disabled on Cloudflare anyway (see next.config.ts).
 */
export function StaticImage({ image, alt, width, priority = false, className }: Props) {
  const height = Math.round((image.height / image.width) * width);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- see component doc
    <img
      src={image.src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
