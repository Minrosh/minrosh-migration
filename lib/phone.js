/**
 * Australian phone helpers for display labels and E.164 `tel:` / WhatsApp digits.
 */

/**
 * @param {string | null | undefined} value
 * @returns {string} digits only
 */
export function phoneDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

/**
 * Build an E.164 `tel:` href for Australian numbers (local 0… or already 61…).
 * @param {string | null | undefined} value
 * @returns {string} e.g. `tel:+61478100542`, or empty when unusable
 */
export function telHref(value) {
  let digits = phoneDigits(value);
  if (!digits) return "";
  if (digits.startsWith("0") && digits.length >= 9) {
    digits = `61${digits.slice(1)}`;
  } else if (!digits.startsWith("61") && digits.length === 9) {
    digits = `61${digits}`;
  }
  if (!digits.startsWith("61")) return `tel:+${digits}`;
  return `tel:+${digits}`;
}

/**
 * Human label for a brand phone field.
 * @param {"primary" | "secondary"} kind
 */
export function phoneLabel(kind) {
  return kind === "secondary" ? "Alternate phone" : "Primary phone";
}
