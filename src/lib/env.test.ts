import { describe, expect, it } from "vitest";

import { parsePublicEnv, parseServerEnv } from "./env";

describe("parseServerEnv", () => {
  it("defaults to Resend delivery to the contact mailbox", () => {
    const env = parseServerEnv({});
    expect(env.MAIL_TRANSPORT).toBe("resend");
    expect(env.CONTACT_TO_EMAIL).toBe("contato@4healthedasi.com");
    expect(env.RESEND_API_KEY).toBeUndefined();
  });

  it("treats blank values copied from .env.example as not set", () => {
    const env = parseServerEnv({ RESEND_API_KEY: "", CONTACT_TO_EMAIL: " ", MAIL_TRANSPORT: "" });
    expect(env.RESEND_API_KEY).toBeUndefined();
    expect(env.CONTACT_TO_EMAIL).toBe("contato@4healthedasi.com");
    expect(env.MAIL_TRANSPORT).toBe("resend");
  });

  it("rejects unknown transports without echoing secrets", () => {
    const secret = "re_should_not_leak";
    try {
      parseServerEnv({ MAIL_TRANSPORT: "smtp", RESEND_API_KEY: secret });
      expect.unreachable();
    } catch (error) {
      expect(String(error)).toContain("MAIL_TRANSPORT");
      expect(String(error)).not.toContain(secret);
    }
  });
});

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
