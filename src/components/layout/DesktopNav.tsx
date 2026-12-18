"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { buttonClasses } from "@/components/ui/ButtonLink";
import { mainNav } from "@/content/site";

import { isActivePath } from "./nav-utils";

export function DesktopNav() {
  const pathname = usePathname();
  const links = mainNav.filter((item) => !item.highlight);
  const cta = mainNav.find((item) => item.highlight);

  return (
    <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
      <ul className="flex items-center gap-7">
        {links.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              {/* Underline grows from the left on hover; stays for the current page. */}
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:rounded-full after:bg-gold after:transition-transform after:duration-300 hover:text-gold hover:after:scale-x-100 ${
                  active ? "text-gold after:scale-x-100" : "text-white after:scale-x-0"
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
          className={buttonClasses("primary", "min-h-10 px-5 py-2")}
        >
          {cta.label}
        </Link>
      ) : null}
    </nav>
  );
}
