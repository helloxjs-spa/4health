import { describe, expect, it } from "vitest";

import { isActivePath } from "./nav-utils";

describe("isActivePath", () => {
  it("matches the home page only on /", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/agenda", "/")).toBe(false);
  });

  it("matches a section and its children", () => {
    expect(isActivePath("/agenda", "/agenda")).toBe(true);
    expect(isActivePath("/agenda/encontro-hac-2027", "/agenda")).toBe(true);
  });

  it("does not match a different route with the same prefix", () => {
    expect(isActivePath("/agendamento", "/agenda")).toBe(false);
  });
});
