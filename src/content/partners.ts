/**
 * Partner profiles from the briefing (section 07: "Instituições, empresas,
 * especialistas e patrocinadores"); descriptions echo the manifesto. The ids
 * are also the options of the partnership form.
 */
export const partnerProfiles = [
  {
    id: "instituicao",
    title: "Instituições de saúde",
    option: "Instituição de saúde",
    text: "Compartilhe experiências, conheça novas possibilidades e participe da construção de iniciativas para o setor.",
  },
  {
    id: "empresa",
    title: "Empresas de tecnologia",
    option: "Empresa de tecnologia",
    text: "Compreenda as reais necessidades das instituições de saúde e participe do diálogo com o ecossistema.",
  },
  {
    id: "especialista",
    title: "Especialistas",
    option: "Especialista",
    text: "Contribua com conhecimento em tecnologia, inovação e cibersegurança na saúde.",
  },
  {
    id: "patrocinador",
    title: "Patrocinadores",
    option: "Patrocinador",
    text: "Associe sua marca aos encontros da 4Health. Nossa equipe envia o mídia kit com as opções de participação.",
  },
] as const;

export type PartnerProfileId = (typeof partnerProfiles)[number]["id"];
