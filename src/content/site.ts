/**
 * Institutional data shown across the site. Only validated information goes
 * here (see CLAUDE.md, "Regras de conteúdo"). Unknown values stay `null` and
 * the UI hides them instead of inventing placeholders.
 */

export type SocialNetwork = "linkedin" | "instagram";
export type SocialProfile = { network: SocialNetwork; label: string; url: string | null };

export const site = {
  name: "4Health",
  tagline: "Conectando pessoas, conhecimento e inovação para transformar a saúde.",
  groupLine: "Uma empresa do Grupo EDASI",
  group: {
    name: "Grupo EDASI",
    url: "https://institutoedasi.com.br/" as string | null,
  },
  contact: {
    email: "contato@4healthedasi.com",
    whatsapp: {
      number: "5511954203449",
      display: "(11) 95420-3449",
      message: "Gostaria de mais informações sobre o evento e sobre a 4Health",
    },
    address: {
      street: "Rua Reducino Germano da Silva, 31",
      district: "Baeta Neves",
      city: "São Bernardo do Campo",
      region: "SP",
      country: "BR",
    },
  },
  // Networks shown in the footer. `url: null` = profile link not provided yet:
  // the item is displayed without a link (team decision, 2026-12-14).
  social: [
    { network: "linkedin", label: "LinkedIn", url: null },
    { network: "instagram", label: "Instagram", url: null },
  ] as ReadonlyArray<SocialProfile>,
} as const;

export function whatsappUrl(): string {
  const { number, message } = site.contact.whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export type NavItem = { label: string; href: string; highlight?: boolean; hidden?: boolean };

/**
 * Full menu, in the order approved by the team. The highlighted item is
 * rendered as a button at the end of the desktop header; mobile menu and
 * footer keep this exact order.
 *
 * `hidden: true` = page has no validated content yet: it stays out of the
 * menu (briefing: publish only structured offers). Remove the flag when the
 * page is built.
 */
export const fullNav: ReadonlyArray<NavItem> = [
  { label: "Início", href: "/" },
  { label: "Quem somos", href: "/quem-somos" },
  { label: "Nossas iniciativas", href: "/iniciativas" },
  { label: "Agenda", href: "/agenda", hidden: true }, // waiting: event date and registration link
  { label: "Conhecimento", href: "/conhecimento", hidden: true }, // waiting: first articles/videos
  { label: "Seja um parceiro", href: "/seja-parceiro", highlight: true },
  { label: "Contato", href: "/contato" },
];

/** Menu actually shown on the site. */
export const mainNav: ReadonlyArray<NavItem> = fullNav.filter((item) => !item.hidden);

export const legalNav: ReadonlyArray<NavItem> = [
  { label: "Política de Privacidade", href: "/privacidade" },
  { label: "Termos de Uso", href: "/termos" },
];
