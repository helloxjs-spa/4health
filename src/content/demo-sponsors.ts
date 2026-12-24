/**
 * [A VALIDAR] FICTITIOUS sponsors (invented names, logos and texts), at the
 * user's request on 2026-12-24, to show the sponsors marquee before the real
 * list arrives. The "[A VALIDAR]" marker blocks `npm run deploy`
 * (scripts/check-publish.mjs): replace them with the real sponsors (official
 * logos in src/assets/sponsors/, brand colours, approved texts) and delete
 * this file and src/assets/sponsors-ficticios/ before publishing.
 */
import type { StaticImageData } from "next/image";

import aurivo from "@/assets/sponsors-ficticios/aurivo.svg";
import netrazen from "@/assets/sponsors-ficticios/netrazen.svg";
import orbelio from "@/assets/sponsors-ficticios/orbelio.svg";
import quorvia from "@/assets/sponsors-ficticios/quorvia.svg";
import solbrix from "@/assets/sponsors-ficticios/solbrix.svg";
import velunta from "@/assets/sponsors-ficticios/velunta.svg";

import type { EventSponsor } from "./events";

// SVG imports are typed `any` by Next; they are plain { src, width, height } objects.
const image = (value: unknown) => value as StaticImageData;

export const demoSponsors: ReadonlyArray<EventSponsor> = [
  {
    name: "Aurivo",
    logo: image(aurivo),
    url: null,
    colors: ["#3b1a06", "#e8590c"],
    about:
      "Texto fictício. A Aurivo desenvolve plataformas de monitoramento contínuo para redes hospitalares, com foco em detecção precoce de incidentes.",
  },
  {
    name: "Quorvia",
    logo: image(quorvia),
    url: null,
    colors: ["#24145e", "#5b3cc4"],
    about:
      "Texto fictício. A Quorvia apoia instituições de saúde na gestão de identidades e acessos, do pronto-socorro ao centro administrativo.",
  },
  {
    name: "Netrazen",
    logo: image(netrazen),
    url: null,
    colors: ["#063b39", "#0b7a75"],
    about:
      "Texto fictício. A Netrazen conecta equipamentos médicos e sistemas clínicos com segmentação de rede e visibilidade em tempo real.",
  },
  {
    name: "Solbrix Saúde",
    logo: image(solbrix),
    url: null,
    colors: ["#4a0a1c", "#c81e4a"],
    about:
      "Texto fictício. A Solbrix Saúde oferece prontuário eletrônico com criptografia de ponta a ponta e trilhas de auditoria para a LGPD.",
  },
  {
    name: "Velunta Cloud",
    logo: image(velunta),
    url: null,
    colors: ["#0a2a5c", "#1d6fe0"],
    about:
      "Texto fictício. A Velunta Cloud hospeda dados clínicos em nuvem com cópias de segurança imutáveis e recuperação rápida após incidentes.",
  },
  {
    name: "Orbelio",
    logo: image(orbelio),
    url: null,
    colors: ["#f5c400", "#fff1a8"],
    about:
      "Texto fictício. A Orbelio forma equipes de saúde em boas práticas de segurança da informação, com trilhas curtas e simulações de phishing.",
  },
];
