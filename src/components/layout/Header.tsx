import { Logo } from "@/components/ui/Logo";

import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

/**
 * Floating glass bar (inspired by beetogreen.com): inset from the edges,
 * rounded, frosted navy. It stays dark enough over any page top — the
 * official logo exists only for dark backgrounds — so pages can start
 * right under it (their tops are pulled up 4.5rem).
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="tone-dark glass-ink relative mx-auto flex h-15 max-w-7xl items-center justify-between gap-6 rounded-2xl pr-2 pl-5 sm:pl-6">
        <Logo priority />
        <DesktopNav />
        <MobileMenu />
        {/* Reading progress (scroll-driven; hidden where unsupported or with reduced motion). */}
        <div aria-hidden="true" className="absolute inset-x-6 bottom-0 h-px overflow-hidden">
          <div className="scroll-progress h-full bg-linear-to-r from-gold to-brand-yellow" />
        </div>
      </div>
    </header>
  );
}
