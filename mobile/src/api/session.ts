import * as SecureStore from 'expo-secure-store';

const KEY = 'samundar.session-cookie';

let cached: string | null | undefined;

export async function getCookieHeader(): Promise<string | null> {
  if (cached !== undefined) return cached;
  try {
    cached = await SecureStore.getItemAsync(KEY);
  } catch {
    cached = null;
  }
  return cached;
}

export async function setCookieHeader(value: string | null): Promise<void> {
  cached = value;
  try {
    if (value) await SecureStore.setItemAsync(KEY, value);
    else await SecureStore.deleteItemAsync(KEY);
  } catch {
    // ponytail: session survives in memory if the keystore is unavailable
  }
}

const COOKIE_RE = /(__Host-authjs\.[\w-]+|__Secure-authjs\.[\w-]+|authjs\.[\w-]+)=([^;,\s]+)/g;

export function parseAuthCookies(setCookie: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!setCookie) return out;
  for (const match of setCookie.matchAll(COOKIE_RE)) out[match[1]] = match[2];
  return out;
}

export function toCookieHeader(cookies: Record<string, string>): string {
  return Object.entries(cookies)
    .map(([name, value]) => `${name}=${value}`)
    .join('; ');
}
