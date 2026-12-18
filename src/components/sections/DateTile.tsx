import { dateParts } from "@/content/events";

/** Calendar tile ("20 / MAR / 2027"). The full date is given in text next to it, so this is decorative. */
export function DateTile({ date, size = "md" }: { date: string; size?: "md" | "lg" }) {
  const { day, month, year } = dateParts(date);
  const big = size === "lg";
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 flex-col items-center justify-center rounded-2xl bg-linear-to-br from-gold to-brand-yellow text-navy-950 shadow-xl shadow-gold/25 ${
        big ? "size-40 sm:size-44" : "size-24"
      }`}
    >
      <span className={`font-heading leading-none font-bold ${big ? "text-6xl" : "text-4xl"}`}>{day}</span>
      <span className={`mt-1 font-bold tracking-[0.2em] uppercase ${big ? "text-lg" : "text-sm"}`}>
        {month}
      </span>
      <span className={`font-semibold ${big ? "text-sm" : "text-xs"}`}>{year}</span>
    </div>
  );
}
