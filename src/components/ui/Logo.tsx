import Link from "next/link";

import logo from "@/assets/brand/4health-logo.png";

import { StaticImage } from "./StaticImage";

/**
 * 4Health logo for dark backgrounds (official artwork, not recreated).
 * Source file is low resolution (233×53); replace with the high-resolution
 * original when available — keep it at most ~half its pixel width on screen.
 */
export function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center" aria-label="4Health — página inicial">
      <StaticImage image={logo} alt="" width={116} priority={priority} />
    </Link>
  );
}
