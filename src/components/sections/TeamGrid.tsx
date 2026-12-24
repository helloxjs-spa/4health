import { StaticImage } from "@/components/ui/StaticImage";
import { team } from "@/content/team";

/**
 * Team photos inside frosted glass frames; on hover the photo zooms slightly
 * and a reflection crosses the frame. Name and role sit below the photo.
 */
export function TeamGrid() {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member, index) => (
        <li key={member.name} className="reveal">
          <figure className="group">
            <div className="glass-light glass-reflect rounded-[2rem] p-2.5 transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:group-hover:translate-y-0">
              <div className="overflow-hidden rounded-[1.6rem]">
                <StaticImage
                  image={member.photo}
                  alt={`Foto de ${member.name}`}
                  width={280}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                />
              </div>
            </div>
            <figcaption className="mt-6 flex items-baseline gap-4 border-t border-line pt-5">
              <span aria-hidden="true" className="font-heading text-sm font-bold text-accent tabular-nums">
                ({String(index + 1).padStart(2, "0")})
              </span>
              <span>
                <span className="block text-2xl font-black tracking-[-0.02em] text-fg">{member.name}</span>
                <span className="mt-1 block text-sm font-medium text-accent">{member.role}</span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
