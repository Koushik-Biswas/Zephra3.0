/**
 * Analytics shim. Pushes to window.dataLayer (GTM, GA4) when present
 * and is a no-op otherwise, so CRO events are wired from day one.
 */
type Payload = Record<string, string | number | boolean | undefined>;

export function track(event: string, payload: Payload = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...payload });
}

/** Normalises "acme.com" to "https://acme.com". Returns null when invalid. */
export function normaliseUrl(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withProtocol);
    if (!url.hostname.includes(".") || url.hostname.endsWith(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function isEmail(raw: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}
