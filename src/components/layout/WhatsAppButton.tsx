import { ExternalLink } from "@/components/ui/ExternalLink";
import { whatsappUrl } from "@/content/site";

/** Floating WhatsApp shortcut (briefing: "Botão flutuante de WhatsApp"). */
export function WhatsAppButton() {
  return (
    <ExternalLink
      href={whatsappUrl()}
      aria-label="Conversar com a 4Health pelo WhatsApp (abre em nova aba)"
      className="fixed right-4 bottom-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-white shadow-lg shadow-black/40 transition-transform hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100 sm:right-6 sm:bottom-6"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8L4 20z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
          d="M9.2 8.6c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.5c.5 1 1.3 1.8 2.3 2.3l.5-.4c.2-.1.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .2 0 .5-.4.7-.6.4-1.5.5-2.5.1-1.8-.7-3.3-2.2-4-4-.4-1-.3-1.9.1-2.5z"
        />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </ExternalLink>
  );
}
