/**
 * Default WhatsApp lead-in for organic traffic (general information / education support).
 * Keep this nationality-neutral and non-advisory.
 */
export const WHATSAPP_LEAD_MESSAGE =
  "Hi MinRosh, I would like general migration information or education-course support.";

export function buildWhatsAppUrl(digits, message = WHATSAPP_LEAD_MESSAGE) {
  const n = String(digits ?? "").replace(/\D/g, "");
  if (!n) return "https://wa.me/";
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}

/** Bare WhatsApp profile URL without query string (for JSON-LD sameAs). */
export function buildWhatsAppSameAsUrl(digits) {
  const n = String(digits ?? "").replace(/\D/g, "");
  if (!n) return "";
  return `https://wa.me/${n}`;
}
