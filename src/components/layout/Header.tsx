import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy-800 bg-navy-950/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo priority />
        <DesktopNav />
        <MobileMenu />
      </Container>
    </header>
  );
}
