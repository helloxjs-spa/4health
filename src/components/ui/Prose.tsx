import type { ReactNode } from "react";

/** Readable long-form text (legal pages, articles). */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-3xl space-y-4 leading-relaxed text-mist [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-white [&_li]:pl-1 [&_strong]:text-white [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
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
    <div
      role="note"
      className="max-w-3xl rounded-lg border border-brand-yellow/60 bg-brand-yellow/10 p-4 text-sm text-white"
    >
      <strong className="text-brand-yellow">[A VALIDAR]</strong> {children}
    </div>
  );
}
