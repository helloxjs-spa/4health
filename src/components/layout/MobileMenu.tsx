"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { mainNav } from "@/content/site";

import { isActivePath } from "./nav-utils";

const PANEL_ID = "menu-mobile";

// Items slide in one after the other (static class names for Tailwind).
const MENU_DELAYS = [
  "[animation-delay:0ms]",
  "[animation-delay:40ms]",
  "[animation-delay:80ms]",
  "[animation-delay:120ms]",
  "[animation-delay:160ms]",
  "[animation-delay:200ms]",
  "[animation-delay:240ms]",
];

/** Disclosure menu for small screens (button + list, WAI-ARIA pattern). */
export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close after navigating (adjusting state during render, no effect needed).
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => {
          setOpen((value) => !value);
        }}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 text-sm font-medium"
      >
        <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor">
          {open ? (
            <path strokeLinecap="round" strokeWidth="2" d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path strokeLinecap="round" strokeWidth="2" d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <nav
        id={PANEL_ID}
        aria-label="Principal"
        hidden={!open}
        className="enter-fade absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-white/12 bg-navy-950/95 shadow-2xl shadow-black/50 backdrop-blur-xl [animation-duration:0.3s]"
      >
        <ul className="flex flex-col px-5 py-3">
          {mainNav.map((item, index) => {
            const active = isActivePath(pathname, item.href);
            return (
              <li key={item.href} className={`enter [animation-duration:0.45s] ${MENU_DELAYS[index] ?? ""}`}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 items-center border-b border-navy-800 text-base font-medium ${
                    item.highlight ? "text-gold" : active ? "text-gold" : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
