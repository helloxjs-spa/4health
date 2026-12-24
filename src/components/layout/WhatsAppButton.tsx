import { ExternalLink } from "@/components/ui/ExternalLink";
import { whatsappUrl } from "@/content/site";

/**
 * Floating WhatsApp shortcut (briefing: "Botão flutuante de WhatsApp"):
 * round, WhatsApp green, white glyph only. The accessible name comes from
 * aria-label, since there is no visible text.
 */
export function WhatsAppButton() {
  return (
    <ExternalLink
      href={whatsappUrl()}
      aria-label="Conversar com a 4Health pelo WhatsApp (abre em nova aba)"
      className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/35 transition-transform hover:scale-110 focus-visible:outline-offset-4 motion-reduce:transition-none motion-reduce:hover:scale-100 sm:right-6 sm:bottom-6 sm:size-16"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-8 sm:size-9">
        {/* Speech bubble */}
        <path
          d="M3.6 20.4l1.2-4.3a8.4 8.4 0 1 1 3.1 3.1l-4.3 1.2z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Handset */}
        <path
          fill="currentColor"
          d="M9.1 7.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.4 1.9 2.5 2.5l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.5-.4.7-.7.5-1.6.6-2.7.2-1.9-.7-3.5-2.3-4.3-4.3-.4-1.1-.3-2 .2-2.7z"
        />
      </svg>
    </ExternalLink>
  );
}
