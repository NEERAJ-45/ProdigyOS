import { API_BASE } from '@/api/client';
import {
  getCookieHeader,
  parseAuthCookies,
  setCookieHeader,
  toCookieHeader,
} from '@/api/session';

export type SessionUser = { email?: string | null; name?: string | null; image?: string | null };

async function readSetCookie(res: Response): Promise<string | null> {
  const getSetCookie = (res.headers as Headers & { getSetCookie?: () => string[] }).getSetCookie;
  if (typeof getSetCookie === 'function') {
    const all = getSetCookie.call(res.headers);
    if (all.length) return all.join(', ');
  }
  return res.headers.get('set-cookie');
}

export async function fetchSession(): Promise<SessionUser | null> {
  const cookie = await getCookieHeader();
  const res = await fetch(`${API_BASE}/api/auth/session`, {
    headers: {
      Accept: 'application/json',
      ...(cookie ? { Cookie: cookie } : null),
    },
  });
  if (!res.ok) throw new Error(`Session check failed with ${res.status}`);
  const body = (await res.json()) as { user?: SessionUser } | null;
  return body?.user ?? null;
}

/**
 * Credentials sign-in for React Native.
 *
 * RN's fetch has no cookie jar, so both cookies are captured from the
 * `set-cookie` header and replayed manually on every request.
 */
export async function login(email: string, password: string): Promise<SessionUser> {
  const csrfRes = await fetch(`${API_BASE}/api/auth/csrf`, {
    headers: { Accept: 'application/json' },
  });
  if (!csrfRes.ok) throw new Error(`Could not reach the server (${csrfRes.status})`);

  const csrfCookies = parseAuthCookies(await readSetCookie(csrfRes));
  const { csrfToken } = (await csrfRes.json()) as { csrfToken?: string };
  if (!csrfToken) throw new Error('Missing CSRF token');

  const body = new URLSearchParams({
    csrfToken,
    email,
    password,
    callbackUrl: `${API_BASE}/`,
    json: 'true',
  });

  const res = await fetch(`${API_BASE}/api/auth/callback/credentials`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: toCookieHeader(csrfCookies),
      Accept: 'application/json',
    },
    body: body.toString(),
  });

  const cookies = parseAuthCookies(await readSetCookie(res));
  const sessionEntry = Object.entries(cookies).find(([name]) => name.includes('session-token'));
  if (!sessionEntry) {
    const payload = (await res.json().catch(() => null)) as { url?: string } | null;
    const match = payload?.url?.match(/[?&]error=([^&]+)/);
    const code = match ? decodeURIComponent(match[1]) : null;
    if (!code || code === 'CredentialsSignin') {
      throw new Error('Incorrect email or password');
    }
    throw new Error(
      `Sign-in failed (${code}). After 5 failed attempts the account locks for 15 minutes.`,
    );
  }

  await setCookieHeader(toCookieHeader(Object.fromEntries([sessionEntry])));
  const user = await fetchSession();
  if (!user) {
    await setCookieHeader(null);
    throw new Error('Incorrect email or password');
  }
  return user;
}

export async function logout(): Promise<void> {
  await setCookieHeader(null);
}
