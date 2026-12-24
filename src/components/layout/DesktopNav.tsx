"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNav } from "@/content/site";

import { isActivePath } from "./nav-utils";

export function DesktopNav() {
  const pathname = usePathname();
  const links = mainNav.filter((item) => !item.highlight);
  const cta = mainNav.find((item) => item.highlight);

  return (
    <nav aria-label="Principal" className="hidden items-center gap-4 lg:flex">
      <ul className="flex items-center gap-1">
        {links.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              {/* Pill that lights up on hover; filled for the current page. */}
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors duration-300 ${
                  active ? "bg-white/12 text-gold" : "text-white hover:bg-white/8 hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      {cta ? (
        <Link
          href={cta.href}
          aria-current={isActivePath(pathname, cta.href) ? "page" : undefined}
          className="group/btn shine inline-flex min-h-11 items-center gap-3 rounded-xl bg-brand-yellow py-1.5 pr-1.5 pl-5 text-sm font-bold text-navy-950 transition-colors duration-300 hover:bg-gold"
        >
          {cta.label}
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-lg bg-navy-950 text-brand-yellow transition-transform duration-300 group-hover/btn:rotate-45"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 14 14 6m-6.5 0H14v6.5" />
            </svg>
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
