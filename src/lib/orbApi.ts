/**
 * Calls from the public website to the booking management system's public API (no login).
 *
 *   GET  /public/scan/:code             is this a valid Curator card code? (first name + tier)
 *   POST /public/scan/:code             record an introduction for that Curator (rotates the code)
 *   GET  /public/request/config         booking deposit and whether card payment is set up
 *   POST /public/request                send a trip request (REQ-…) to the desk
 *   POST /public/request/:ref/check     after the Stripe deposit checkout: is it paid?
 *   GET  /public/trip/:token            the client's Folio (trip page)
 *   POST /public/trip/:token/passport   passport details for one passenger
 *   POST /public/trip/:token/passengers add a passenger by name
 *
 * Base URL: NEXT_PUBLIC_API_URL (with or without the trailing /api), default http://localhost:5000/api.
 */

const base = (() => {
  const raw = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api").trim().replace(/\/+$/, "");
  return raw.endsWith("/api") ? raw : `${raw}/api`;
})();

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function call<T>(path: string, init: RequestInit = {}, timeoutMs = 20000): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(`${base}${path}`, {
      ...init,
      headers: { Accept: "application/json", ...(init.body ? { "Content-Type": "application/json" } : {}), ...(init.headers || {}) },
      signal: ctrl.signal,
      cache: "no-store",
    });
  } catch (e) {
    const aborted = e instanceof DOMException && e.name === "AbortError";
    throw new ApiError(
      aborted ? "Our system is taking too long to answer. Please try again in a moment." : "We couldn't reach our desk system. Check your connection and try again.",
      0
    );
  } finally {
    clearTimeout(timer);
  }
  let body: { success?: boolean; message?: string; data?: unknown } = {};
  try {
    body = await res.json();
  } catch {
    /* empty or non-JSON answer */
  }
  if (!res.ok || body.success === false) {
    const fallback =
      res.status === 429
        ? "Too many tries from this connection. Please wait a few minutes."
        : res.status >= 500
          ? "Something went wrong on our side. Please try again shortly."
          : "That didn't work. Please check and try again.";
    throw new ApiError(body.message || fallback, res.status);
  }
  return body.data as T;
}

/* ─── Curators ─────────────────────────────────────────────── */

/** Card codes look like "AB-7Q4M": two letters, a dash, four letters or digits. */
export const normaliseCuratorCode = (v: string) => v.toUpperCase().replace(/\s+/g, "").replace(/^([A-Z]{2})([A-Z0-9]{4})$/, "$1-$2");
export const isCuratorCode = (v: string) => /^[A-Z]{2}-[A-Z0-9]{4}$/.test(normaliseCuratorCode(v));

export type CuratorCheck = { curator: { name: string; tier: string }; code: string };

export function verifyCurator(code: string) {
  return call<CuratorCheck>(`/public/scan/${encodeURIComponent(normaliseCuratorCode(code))}`);
}

export function introduceToCurator(code: string, body: { name: string; phone?: string; email?: string; need?: string }) {
  return call<{ curator: string }>(`/public/scan/${encodeURIComponent(normaliseCuratorCode(code))}`, { method: "POST", body: JSON.stringify(body) });
}

/** Only the first name is ever shown on the public site. */
export const firstName = (full: string) => String(full || "").trim().split(/\s+/)[0] || "";

/* ─── Trip requests ────────────────────────────────────────── */

export type RequestLeg = { from: string; to: string; date: string; time?: string; pax: number };

export type TripRequest = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  category?: string;
  notes?: string;
  legs: RequestLeg[];
  /** where Stripe sends the client back after the deposit checkout */
  origin?: string;
  /** spam trap: always empty */
  website?: string;
};

export type TripRequestResult = {
  requestNumber: string;
  key: string;
  checkoutUrl: string;
  deposit: { amount: number; currency: string; terms: string } | null;
};

export function sendTripRequest(body: TripRequest) {
  return call<TripRequestResult>(`/public/request`, { method: "POST", body: JSON.stringify(body) }, 30000);
}

export type DepositCheck = {
  requestNumber: string;
  route: string;
  deposit: { amount: number; currency: string; status: string } | null;
};

export function checkDeposit(ref: string, k: string) {
  return call<DepositCheck>(`/public/request/${encodeURIComponent(ref)}/check`, { method: "POST", body: JSON.stringify({ k }) }, 30000);
}

/* ─── Folio (client trip page) ─────────────────────────────── */

export type FolioFlight = {
  n: number;
  date: string;
  from: { code: string; place: string; fbo: string; map: string; embed?: string; airport?: string; address?: string };
  to: { code: string; place: string; fbo: string; map: string; embed?: string; airport?: string; address?: string };
  departs: string;
  arrives: string;
  beAtTerminal: string;
  aircraft: string;
  registration: string;
  flightNumber: string;
  follow: string;
  pax?: number;
  names?: string[];
  pets?: number;
  services?: { kind: string; title: string; detail: string; extra: string; from?: string; to?: string; confirmed: boolean }[];
  crew?: { role: string; name: string }[];
};

export type Folio = {
  trip: string;
  client: string;
  status: string;
  flights: FolioFlight[];
  ground: string[];
  passengers: { index: number; name: string; complete: boolean }[];
  documents: { label: string; state: string }[];
  payment: {
    currency: string;
    total: number;
    paid: number;
    open: number;
    invoices: { number: string; amount: number; open: number; payUrl: string }[];
  } | null;
  contacts: { role: string; name: string; email: string; phone: string }[];
  expiresAt: string | null;
};

/** Folio tokens: 20–80 characters of letters, digits, "_" and "-". */
export const isFolioToken = (t: string) => /^[A-Za-z0-9_-]{20,80}$/.test(t);

/** Takes a pasted Folio link (…/t/<token> or …/folio/<token>) or a bare token and returns the token. */
export function folioTokenFrom(input: string): string | null {
  const s = String(input || "").trim();
  if (!s) return null;
  const m = s.match(/\/(?:t|folio)\/([A-Za-z0-9_-]{20,80})(?:[/?#]|$)/);
  if (m) return m[1];
  return isFolioToken(s) ? s : null;
}

export function getFolio(token: string) {
  return call<Folio>(`/public/trip/${encodeURIComponent(token)}`);
}

export function savePassport(token: string, body: { index: number; passportNumber: string; nationality?: string; passportExpiry?: string; dateOfBirth?: string }) {
  return call<unknown>(`/public/trip/${encodeURIComponent(token)}/passport`, { method: "POST", body: JSON.stringify(body) });
}

export function addFolioPassenger(token: string, body: { firstName: string; middleName?: string; lastName: string; legs?: number[] }) {
  return call<{ name: string; legs: number[] }>(`/public/trip/${encodeURIComponent(token)}/passengers`, { method: "POST", body: JSON.stringify(body) });
}
