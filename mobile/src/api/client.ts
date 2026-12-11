import { Platform } from 'react-native';

import { getCookieHeader } from '@/api/session';

const fallbackHost = __DEV__
  ? Platform.OS === 'android'
    ? 'http://10.0.2.2:3000'
    : 'http://localhost:3000'
  : 'https://prodigydevs.vercel.app';

export const API_BASE = (process.env.EXPO_PUBLIC_API_URL ?? fallbackHost).replace(/\/$/, '');

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(
  path: string,
  init: { method?: string; body?: unknown; timeoutMs?: number } = {},
): Promise<T> {
  const { method = 'GET', body, timeoutMs = 25000 } = init;
  const cookie = await getCookieHeader();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : null),
        ...(cookie ? { Cookie: cookie } : null),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    if (!res.ok) throw new ApiError(`Request failed with ${res.status}`, res.status);
    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export const apiGet = <T>(path: string, timeoutMs?: number) => request<T>(path, { timeoutMs });

export const apiSend = <T>(
  path: string,
  method: 'POST' | 'PUT' | 'DELETE' | 'PATCH',
  body?: unknown,
) => request<T>(path, { method, body });

export async function apiFetch(path: string, init: RequestInit = {}) {
  const cookie = await getCookieHeader();
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      ...(cookie ? { Cookie: cookie } : null),
      ...(init.headers ?? null),
    },
  });
  if (!res.ok) throw new ApiError(`Request failed with ${res.status}`, res.status);
  return res;
}
