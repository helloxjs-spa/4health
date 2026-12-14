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
    <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
      <ul className="flex items-center gap-5">
        {links.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  active ? "text-gold" : "text-white"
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
          className={buttonClasses("outline", "min-h-10 px-4 py-2")}
        >
          {cta.label}
        </Link>
      ) : null}
    </nav>
  );
}
