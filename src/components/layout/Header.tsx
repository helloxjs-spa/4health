import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

/**
 * Sticky dark header (the official logo exists only for dark backgrounds).
 * Transparent over the dark top of each page (hero/PageHeader are pulled up
 * under it) and solid once the page scrolls; solid where scroll timelines
 * are unsupported or motion is reduced.
 */
export function Header() {
  return (
    <header className="tone-dark header-scroll sticky top-0 z-40 border-b border-white/10 bg-navy-950/90 backdrop-blur-md">
      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        <Logo priority />
        <DesktopNav />
        <MobileMenu />
      </Container>
    </header>
  );
}
