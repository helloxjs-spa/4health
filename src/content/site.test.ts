import { describe, expect, it } from "vitest";

import { fullNav, mainNav, whatsappUrl } from "./site";

describe("whatsappUrl", () => {
  it("points to wa.me with the approved, URL-encoded message", () => {
    const url = new URL(whatsappUrl());
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/5511954203449");
    expect(url.searchParams.get("text")).toBe(
      "Gostaria de mais informações sobre o evento e sobre a 4Health",
    );
  });
});

describe("navigation", () => {
  it("keeps the approved menu order", () => {
    expect(fullNav.map((item) => item.label)).toEqual([
      "Início",
      "Quem somos",
      "Nossas iniciativas",
      "Agenda",
      "Conhecimento",
      "Seja um parceiro",
      "Contato",
    ]);
    expect(fullNav.filter((item) => item.highlight).map((item) => item.label)).toEqual(["Seja um parceiro"]);
  });

  it("shows only pages that are ready, preserving the order", () => {
    const visible = fullNav.filter((item) => !item.hidden);
    expect(mainNav).toEqual(visible);
    expect(mainNav.map((item) => item.href)).not.toContain("/agenda");
    expect(mainNav.map((item) => item.href)).not.toContain("/conhecimento");
  });
});
