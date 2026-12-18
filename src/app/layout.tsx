import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { connection } from "next/server";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MAIN_CONTENT_ID, SkipLink } from "@/components/layout/SkipLink";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { site } from "@/content/site";
import { publicEnv } from "@/lib/env";

import "./globals.css";

// Downloaded at build time and self-hosted: browsers never contact Google.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv().NEXT_PUBLIC_SITE_URL),
  title: {
    default: `${site.name} | Tecnologia, inovação e cibersegurança na saúde`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  applicationName: site.name,
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#050b15",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  await connection();

  return (
    <html lang="pt-BR" className={jakarta.variable}>
      <body className="flex min-h-dvh flex-col font-sans">
        <SkipLink />
        <Header />
        <main id={MAIN_CONTENT_ID} tabIndex={-1} className="tone-light flex-1 bg-surface focus:outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
