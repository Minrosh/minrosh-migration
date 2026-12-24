import { describe, expect, it } from "vitest";
import { phoneDigits, telHref } from "../lib/phone.js";
import { WHATSAPP_LEAD_MESSAGE, buildWhatsAppSameAsUrl, buildWhatsAppUrl } from "../lib/whatsapp-prefill.js";
import { sameAsUrlsForSchema } from "../lib/social-public.js";

describe("phone helpers", () => {
  it("builds E.164 tel hrefs for Australian numbers", () => {
    expect(telHref("0478 100 542")).toBe("tel:+61478100542");
    expect(telHref("0481 706 474")).toBe("tel:+61481706474");
    expect(phoneDigits("0478 100 542")).toBe("0478100542");
  });
});

describe("whatsapp prefill", () => {
  it("uses a nationality-neutral default message", () => {
    expect(WHATSAPP_LEAD_MESSAGE.toLowerCase()).not.toContain("sri lanka");
    expect(buildWhatsAppUrl("61478100542")).toContain(encodeURIComponent(WHATSAPP_LEAD_MESSAGE));
  });

  it("omits query strings from sameAs WhatsApp URLs", () => {
    expect(buildWhatsAppSameAsUrl("61478100542")).toBe("https://wa.me/61478100542");
    const sameAs = sameAsUrlsForSchema({
      whatsapp: "61478100542",
      whatsappSecondary: "61481706474",
      social: { facebook: "https://www.facebook.com/example/" },
    });
    expect(sameAs).toContain("https://wa.me/61478100542");
    expect(sameAs.every((u) => !u.includes("?text="))).toBe(true);
  });
});
