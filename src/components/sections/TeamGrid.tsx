import { StaticImage } from "@/components/ui/StaticImage";
import { team } from "@/content/team";

/** Team photos zoom slightly and a gold frame appears on hover. */
export function TeamGrid() {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member) => (
        <li key={member.name} className="reveal">
          <figure className="group">
            <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-lg shadow-navy-950/10 transition-[border-color,box-shadow] duration-500 group-hover:border-gold group-hover:shadow-2xl group-hover:shadow-gold/20">
              <StaticImage
                image={member.photo}
                alt={`Foto de ${member.name}`}
                width={280}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
              />
            </div>
            <figcaption className="mt-5">
              <p className="text-xl font-bold text-fg">{member.name}</p>
              <p className="mt-1 text-sm font-medium text-accent">{member.role}</p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
