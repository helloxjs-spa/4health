import { StaticImage } from "@/components/ui/StaticImage";
import { team } from "@/content/team";

export function TeamGrid() {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member) => (
        <li key={member.name}>
          <figure>
            <StaticImage
              image={member.photo}
              alt={`Foto de ${member.name}`}
              width={280}
              className="aspect-[4/5] w-full rounded-xl border border-navy-700 object-cover"
            />
            <figcaption className="mt-4">
              <p className="text-lg font-semibold text-white">{member.name}</p>
              <p className="mt-1 text-sm text-mist">{member.role}</p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
