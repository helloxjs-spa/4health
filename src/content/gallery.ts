/**
 * Photos from past 4Health events. Real people: only photos whose image-use
 * authorization was confirmed by the team (CLAUDE.md, "Regras de conteúdo").
 * Crops remove third-party brands (venue chairs, slide logos, t-shirts).
 */
import type { StaticImageData } from "next/image";

import audience from "@/assets/events/1-encontro-hac-plateia.webp";
import networking from "@/assets/events/1-encontro-hac-networking.webp";

export type GalleryPhoto = {
  image: StaticImageData;
  alt: string;
  caption: string;
};

export type EventGallery = {
  /** Event name exactly as validated (no date: the 1st edition's date is not in events.ts). */
  event: string;
  photos: readonly GalleryPhoto[];
};

/** Authorization and event confirmed by the team on 2026-12-24. */
export const firstHacGallery: EventGallery = {
  event: "1º Encontro de Cibersegurança do Hospital Amaral Carvalho",
  photos: [
    {
      image: networking,
      alt: "Participantes com crachás conversam em pé ao lado da mesa de credenciamento do encontro.",
      caption: "Conversas entre participantes",
    },
    {
      image: audience,
      alt: "Plateia sentada acompanha uma apresentação em um auditório com janelas amplas.",
      caption: "Plateia acompanhando as palestras",
    },
  ],
};
