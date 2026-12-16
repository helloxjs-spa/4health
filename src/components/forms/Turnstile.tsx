"use client";

import { useEffect, useRef, useState } from "react";

import { TURNSTILE_FIELD } from "@/lib/forms/state";

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string | undefined;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

// Explicit rendering: the widget is created only where a form exists.
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let scriptPromise: Promise<TurnstileApi> | undefined;

/**
 * Loads the Turnstile script once. It is injected by our own (nonce-trusted)
 * bundle, which the CSP's 'strict-dynamic' allows without a nonce of its own.
 */
function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error("turnstile unavailable"));
    };
    script.onerror = () => {
      scriptPromise = undefined;
      script.remove();
      reject(new Error("turnstile failed to load"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

/**
 * Cloudflare Turnstile widget. Adds the `cf-turnstile-response` hidden field
 * to the surrounding form. `resetKey` changes after every submission: tokens
 * are single-use, so the widget gets a fresh one.
 */
export function Turnstile({
  siteKey,
  action,
  resetKey,
}: {
  siteKey: string;
  action: string;
  resetKey: unknown;
}) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !container.current) return;
        widgetId.current = turnstile.render(container.current, {
          sitekey: siteKey,
          action,
          theme: "dark",
          language: "pt-br",
          "response-field-name": TURNSTILE_FIELD,
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [siteKey, action]);

  useEffect(() => {
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }, [resetKey]);

  return (
    <div>
      <div ref={container} className="min-h-[65px]" />
      {failed ? (
        <p className="mt-2 text-sm text-danger" role="alert">
          Não foi possível carregar a verificação de segurança. Recarregue a página ou escreva para
          contato@4healthedasi.com.
        </p>
      ) : null}
    </div>
  );
}
