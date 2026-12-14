import Link from "next/link";

import logo from "@/assets/brand/4health-logo.png";

import { StaticImage } from "./StaticImage";

/**
 * 4Health logo for dark backgrounds (official artwork, not recreated).
 * Asset is 330×72: the official black-background file with only the pure
 * black keyed out (brand colors untouched). Display at ≤165px wide for 2× screens.
 */
export function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center" aria-label="4Health — página inicial">
      <StaticImage image={logo} alt="" width={116} priority={priority} />
    </Link>
  );
}
