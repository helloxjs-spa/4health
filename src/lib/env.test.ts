import { describe, expect, it } from "vitest";

import { parsePublicEnv } from "./env";

describe("parsePublicEnv", () => {
  it("uses localhost when the site URL is not set", () => {
    expect(parsePublicEnv({}).NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
  });

  it("accepts an https URL", () => {
    expect(parsePublicEnv({ NEXT_PUBLIC_SITE_URL: "https://4healthedasi.com" }).NEXT_PUBLIC_SITE_URL).toBe(
      "https://4healthedasi.com",
    );
  });

  it("rejects invalid values without echoing them", () => {
    const secretLooking = "javascript:alert(1)";
    expect(() => parsePublicEnv({ NEXT_PUBLIC_SITE_URL: secretLooking })).toThrow(
      /Invalid public environment variables: NEXT_PUBLIC_SITE_URL/,
    );
    try {
      parsePublicEnv({ NEXT_PUBLIC_SITE_URL: secretLooking });
    } catch (error) {
      expect(String(error)).not.toContain(secretLooking);
    }
  });
});
