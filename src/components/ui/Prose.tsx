import type { ReactNode } from "react";

/** Readable long-form text (legal pages, articles). */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-3xl space-y-4 leading-relaxed text-fg-muted [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-12 [&_h2]:border-l-4 [&_h2]:border-gold [&_h2]:pl-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-fg [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-fg [&_li]:pl-1 [&_strong]:text-fg [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      {children}
    </div>
  );
}

/**
 * Visible marker for text still under review. Pages containing it must not
 * go to production: `npm run check:publish` fails while the marker exists.
 */
export function DraftNotice({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="max-w-3xl rounded-2xl border border-gold bg-gold/10 p-5 text-sm text-fg">
      <strong className="text-accent">[A VALIDAR]</strong> {children}
    </div>
  );
}
