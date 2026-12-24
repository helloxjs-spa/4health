import { partnerProfiles } from "@/content/partners";

const STEP = [
  "[animation-delay:300ms] lg:ml-0",
  "[animation-delay:450ms] lg:ml-10",
  "[animation-delay:600ms] lg:ml-20",
  "[animation-delay:750ms] lg:ml-30",
];

/**
 * "Seja um parceiro" page top: the four partner profiles sliding in as a
 * staircase of chips. Decorative — the profiles are listed below.
 */
export function PartnerStack() {
  return (
    <ul aria-hidden="true" className="relative mx-auto flex max-w-md flex-col gap-3">
      {partnerProfiles.map((profile, index) => (
        <li
          key={profile.id}
          className={`enter-right group flex items-center gap-4 border-l-4 border-brand-yellow bg-white/10 px-5 py-4 shadow-xl shadow-black/20 backdrop-blur-md transition-transform duration-300 hover:translate-x-2 ${STEP[index] ?? ""}`}
        >
          <span className="grid size-10 shrink-0 place-items-center bg-brand-yellow font-heading text-lg font-black text-navy-950">
            {index + 1}
          </span>
          <span className="font-heading text-lg font-bold text-white">{profile.title}</span>
        </li>
      ))}
    </ul>
  );
}
