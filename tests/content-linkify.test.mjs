import { describe, expect, it } from "vitest";
import { linkifyPlainText } from "../lib/content-linkify.js";

describe("linkifyPlainText", () => {
  it("turns update paths and legislation URLs into labelled links", () => {
    const parts = linkifyPlainText(
      'Read more: /updates/sponsor-notifications-webform-december-2026 Official sources: https://www.legislation.gov.au/F2026L01737/asmade'
    );
    const links = parts.filter((p) => p.type === "link");
    expect(links).toHaveLength(2);
    expect(links[0].href).toBe("/updates/sponsor-notifications-webform-december-2026");
    expect(links[1].href).toBe("https://www.legislation.gov.au/F2026L01737/asmade");
  });
});
