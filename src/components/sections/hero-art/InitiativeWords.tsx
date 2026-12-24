// Words from the approved lead text ("…combina conteúdo, educação e relacionamento…").
const WORDS = ["Conteúdo", "Educação", "Relacionamento"] as const;
// Static class names (Tailwind): each word lights up in turn.
const DELAYS = ["[animation-delay:0s]", "[animation-delay:2.4s]", "[animation-delay:4.8s]"] as const;

/**
 * "Iniciativas" page top: kinetic type — the three words of the approved
 * text, oversized, lighting up one after another inside the glass showcase.
 * Decorative (the same words are in the lead text beside it).
 */
export function InitiativeWords() {
  return (
    <div aria-hidden="true" className="py-2">
      <p className="text-sm font-medium text-fg-muted">
        <span className="text-accent">(</span> Uma atuação que combina <span className="text-accent">)</span>
      </p>
      <ul className="mt-6 space-y-2 border-t border-line pt-6">
        {WORDS.map((word, index) => (
          <li key={word} className="flex items-baseline gap-4">
            <span className="font-heading text-sm font-bold text-accent tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span
              className={`word-cycle font-heading text-[2.6rem] leading-[1.05] font-black tracking-[-0.045em] sm:text-6xl xl:text-7xl ${DELAYS[index] ?? ""}`}
            >
              {word}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6 border-t border-line pt-5 text-sm text-fg-muted">
        para ampliar o diálogo entre pessoas e organizações.
      </p>
    </div>
  );
}
