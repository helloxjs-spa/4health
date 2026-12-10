import type { Metadata } from "next";
import { connection } from "next/server";

import { publicEnv } from "@/lib/env";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv().NEXT_PUBLIC_SITE_URL),
  title: {
    default: "4Health",
    template: "%s | 4Health",
  },
  description: "Conectando pessoas, conhecimento e inovação para transformar a saúde.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Every page must render per request so Next.js can apply the CSP nonce
  // generated in src/proxy.ts. Do not remove.
  await connection();

  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
