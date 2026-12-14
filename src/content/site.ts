/**
 * Institutional data shown across the site. Only validated information goes
 * here (see CLAUDE.md, "Regras de conteúdo"). Unknown values stay `null` and
 * the UI hides them instead of inventing placeholders.
 */

export const site = {
  name: "4Health",
  tagline: "Conectando pessoas, conhecimento e inovação para transformar a saúde.",
  groupLine: "Uma empresa do Grupo EDASI",
  group: {
    name: "Grupo EDASI",
    // Official URL of Grupo EDASI — pending confirmation (null hides the link).
    url: null as string | null,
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
  // Official profiles — pending (empty list hides the block).
  social: [] as ReadonlyArray<{ label: string; url: string }>,
} as const;

export function whatsappUrl(): string {
  const { number, message } = site.contact.whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export type NavItem = { label: string; href: string; highlight?: boolean };

/**
 * Main navigation, in the order approved by the team. The highlighted item is
 * rendered as a button at the end of the desktop header; mobile menu and
 * footer keep this exact order.
 */
export const mainNav: ReadonlyArray<NavItem> = [
  { label: "Início", href: "/" },
  { label: "Quem somos", href: "/quem-somos" },
  { label: "Nossas iniciativas", href: "/iniciativas" },
  { label: "Agenda", href: "/agenda" },
  { label: "Conhecimento", href: "/conhecimento" },
  { label: "Seja um parceiro", href: "/seja-parceiro", highlight: true },
  { label: "Contato", href: "/contato" },
];

export const legalNav: ReadonlyArray<NavItem> = [
  { label: "Política de Privacidade", href: "/privacidade" },
  { label: "Termos de Uso", href: "/termos" },
];
