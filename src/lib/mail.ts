import { serverEnv, type ServerEnv } from "@/lib/env";

/**
 * Outgoing e-mail to the team mailbox, through the Resend REST API (plain
 * fetch: no SDK in the Worker bundle). Plain-text body only, so submitted
 * content can never become HTML. Nothing is stored; nothing is sent to the
 * person who filled the form (the team answers manually).
 */

export type MailMessage = {
  subject: string;
  text: string;
  /** Submitter's address, so the team can just hit "reply". */
  replyTo: string;
};

type FetchLike = (input: string, init: RequestInit) => Promise<Response>;

const RESEND_URL = "https://api.resend.com/emails";

/** Header values must stay on one line (no header injection). */
function headerSafe(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function sendMail(
  message: MailMessage,
  { env = serverEnv(), fetchImpl = fetch }: { env?: ServerEnv; fetchImpl?: FetchLike } = {},
): Promise<boolean> {
  if (env.MAIL_TRANSPORT === "log") {
    // Never log the content: only that a message was not delivered.
    console.warn("[mail] MAIL_TRANSPORT=log: message suppressed, not delivered");
    return true;
  }

  if (!env.RESEND_API_KEY || !env.MAIL_FROM) {
    console.error("[mail] Resend is not configured (RESEND_API_KEY / MAIL_FROM)");
    return false;
  }

  try {
    const response = await fetchImpl(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.MAIL_FROM,
        to: [env.CONTACT_TO_EMAIL],
        reply_to: headerSafe(message.replyTo),
        subject: headerSafe(message.subject).slice(0, 200),
        text: message.text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      // Status only: the provider's body may echo submitted data.
      console.error(`[mail] Resend responded ${response.status}`);
      return false;
    }
    return true;
  } catch {
    console.error("[mail] Resend request failed (network or timeout)");
    return false;
  }
}
