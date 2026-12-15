import type { StaticImageData } from "next/image";

import jhonatas from "@/assets/team/jhonatas-araujo.webp";
import rafael from "@/assets/team/rafael-malaquias.webp";
import thays from "@/assets/team/thays-ribeiro.webp";

/**
 * Team shown on "Quem somos". Names and roles exactly as sent by the team
 * (2026-12-14). Photos sent by the team for publication; originals in
 * _insumos/equipe.
 */
export type TeamMember = { name: string; role: string; photo: StaticImageData };

export const team: ReadonlyArray<TeamMember> = [
  { name: "Thays Ribeiro", role: "Co-founder e CEO do Grupo EDASI", photo: thays },
  { name: "Rafael Malaquias", role: "Co-founder e Diretor Pedagógico do curso de APH", photo: rafael },
  { name: "Jhonatas Araújo", role: "Diretor Executivo", photo: jhonatas },
];
