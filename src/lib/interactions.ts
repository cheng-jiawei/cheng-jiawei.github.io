const VISITOR_ID_KEY = 'prism-visitor-id-v1';
const LAST_LIKED_AT_KEY = 'prism-last-liked-at-v1';
export const LIKE_COOLDOWN_MS = 24 * 60 * 60 * 1000;

export interface LikeCountResponse {
  ok: boolean;
  count: number;
  updatedAt?: string | null;
}

export interface SubmitLikeResponse {
  ok: boolean;
  count: number;
  counted: boolean;
  alreadyLikedWithin24h: boolean;
  nextAvailableAt?: string;
  emailNotified?: boolean;
  error?: string;
}

export interface GuestbookPayload {
  anonymous: boolean;
  name?: string;
  email?: string;
  message: string;
  locale: string;
  website?: string;
}

export interface GuestbookResponse {
  ok: boolean;
  id?: string;
  emailNotified?: boolean;
  error?: string;
}

function normalizeBaseUrl(apiUrl?: string): string {
  return (apiUrl || '').trim().replace(/\/+$/, '');
}

export function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') return '';
  try {
    const existing = localStorage.getItem(VISITOR_ID_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,128}$/.test(existing)) {
      return existing;
    }
    const bytes = new Uint8Array(16);
    if (window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    const generated = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(VISITOR_ID_KEY, generated);
    return generated;
  } catch {
    return `fallback_${Date.now().toString(36)}`;
  }
}

export function getLocalNextLikeAvailableMs(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = localStorage.getItem(LAST_LIKED_AT_KEY);
    if (!raw) return 0;
    const ts = Number(raw);
    if (!Number.isFinite(ts) || ts <= 0) return 0;
    return ts;
  } catch {
    return 0;
  }
}

export function isLikedWithin24hLocally(): boolean {
  const nextAvailable = getLocalNextLikeAvailableMs();
  return nextAvailable > Date.now();
}

export function saveLocalNextLikeAvailable(isoOrMs?: string | number): void {
  if (typeof window === 'undefined') return;
  try {
    let targetMs = Date.now() + LIKE_COOLDOWN_MS;
    if (typeof isoOrMs === 'number' && Number.isFinite(isoOrMs)) {
      targetMs = isoOrMs;
    } else if (typeof isoOrMs === 'string') {
      const parsed = Date.parse(isoOrMs);
      if (Number.isFinite(parsed)) {
        targetMs = parsed;
      }
    }
    localStorage.setItem(LAST_LIKED_AT_KEY, String(targetMs));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs = 8000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchLikeCount(apiUrl?: string): Promise<number | null> {
  const base = normalizeBaseUrl(apiUrl);
  if (!base) return null;
  try {
    const res = await fetchWithTimeout(`${base}/api/likes`, { method: 'GET' }, 7000);
    if (!res.ok) return null;
    const data = (await res.json()) as LikeCountResponse;
    return typeof data.count === 'number' ? data.count : null;
  } catch {
    return null;
  }
}

export async function submitLike(apiUrl: string | undefined, locale: string): Promise<SubmitLikeResponse | null> {
  const base = normalizeBaseUrl(apiUrl);
  if (!base) return null;
  const visitorId = getOrCreateVisitorId();
  const res = await fetchWithTimeout(
    `${base}/api/likes`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitorId, locale }),
    },
    9000
  );
  const data = (await res.json().catch(() => ({ ok: false }))) as SubmitLikeResponse;
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

export async function submitGuestbookMessage(
  apiUrl: string | undefined,
  payload: GuestbookPayload
): Promise<GuestbookResponse> {
  const base = normalizeBaseUrl(apiUrl);
  if (!base) {
    throw new Error('Interactions API URL is not configured');
  }
  const res = await fetchWithTimeout(
    `${base}/api/messages`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    },
    10000
  );
  const data = (await res.json().catch(() => ({ ok: false }))) as GuestbookResponse;
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}
