/**
 * Client IP for rate limiting (prefer Cloudflare connecting IP, then proxies).
 * @param {Request} request
 */
export function getClientIp(request) {
  const cf = request.headers.get("cf-connecting-ip");
  if (cf) {
    const trimmed = cf.trim();
    if (trimmed) return trimmed;
  }
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) {
    const first = fwd.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip") || "unknown";
}
