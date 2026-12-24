import { StaticImage } from "@/components/ui/StaticImage";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import type { EventGallery as Gallery } from "@/content/gallery";

/**
 * Editorial photo band for a past event: label, giant title and photos in
 * glass frames (one large, one offset). Ivory tone to break the dark blocks.
 */
export function EventGallery({
  gallery,
  id = "como-foi",
  alt = false,
}: {
  gallery: Gallery;
  id?: string;
  /** Use the alternate ivory when the previous section is also light. */
  alt?: boolean;
}) {
  const [main, ...rest] = gallery.photos;
  if (!main) return null;
  const headingId = `${id}-titulo`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`tone-light relative overflow-hidden py-20 sm:py-28 ${alt ? "bg-surface-2" : "bg-surface"}`}
    >
      <Container>
        <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Label>Edição anterior</Label>
            <h2
              id={headingId}
              className="mt-4 font-heading text-4xl leading-[0.95] font-black tracking-tight text-fg sm:text-6xl"
            >
              Como foi o <span className="text-accent">1º encontro</span>
            </h2>
          </div>
          <p className="text-lg text-fg-muted lg:col-span-4">{gallery.event}</p>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-start">
          <li className="reveal-left lg:col-span-7">
            <Photo photo={main} width={868} />
          </li>
          {rest.map((photo) => (
            <li key={photo.caption} className="reveal-right lg:col-span-5 lg:mt-24">
              <Photo photo={photo} width={600} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Photo({ photo, width }: { photo: Gallery["photos"][number]; width: number }) {
  return (
    <figure className="glass-light glass-reflect rounded-[1.75rem] p-2.5">
      <div className="overflow-hidden rounded-[1.25rem]">
        <StaticImage
          image={photo.image}
          alt={photo.alt}
          width={width}
          className="h-auto w-full transition-transform duration-700 ease-out hover:scale-[1.04] motion-reduce:transition-none motion-reduce:hover:scale-100"
        />
      </div>
      <figcaption className="flex items-center gap-3 px-3 pt-3 pb-1.5 text-sm text-fg-muted">
        <span aria-hidden="true" className="h-px w-6 bg-gold" />
        {photo.caption}
      </figcaption>
    </figure>
  );
}
