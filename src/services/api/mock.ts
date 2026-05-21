import { apiClient } from './client';
import type { InternalAxiosRequestConfig, AxiosResponse } from 'axios';

const MOCK_USER_ID = 'mock-user-00001';
const MOCK_TOKEN   = 'mock-jwt-token-dev';

function respond(data: unknown, config: InternalAxiosRequestConfig): Promise<AxiosResponse> {
  return Promise.resolve({
    data,
    status: 200,
    statusText: 'OK',
    headers: { 'content-type': 'application/json' },
    config,
  } as AxiosResponse);
}

function parseBody(config: InternalAxiosRequestConfig): Record<string, unknown> {
  try {
    return typeof config.data === 'string' ? JSON.parse(config.data) : (config.data ?? {});
  } catch {
    return {};
  }
}

function mockAdapter(config: InternalAxiosRequestConfig): Promise<AxiosResponse> {
  const url    = config.url ?? '';
  const method = (config.method ?? 'get').toLowerCase();
  const body   = parseBody(config);
  const now    = new Date().toISOString();

  // ── User ──────────────────────────────────────────────────────
  if (method === 'post' && /\/user\/register/.test(url)) {
    return respond({ ...body, Id: MOCK_USER_ID, Created: now, IsActive: true }, config);
  }

  if (method === 'post' && /\/user\/login/.test(url)) {
    return respond({
      Id:         MOCK_USER_ID,
      Token:      MOCK_TOKEN,
      IsActive:   true,
      Created:    now,
      Last_login: now,
    }, config);
  }

  if (method === 'post' && /\/user\/forgot-password/.test(url)) {
    return respond('Password reset email sent.', config);
  }

  if (method === 'get' && /\/user\/get-by-id\//.test(url)) {
    return respond({ Id: MOCK_USER_ID, Name: 'Demo', Email: 'demo@matchfi.com', Role: 0, IsActive: true, Created: now }, config);
  }

  // ── RequestedProduct ──────────────────────────────────────────
  if (method === 'post' && /\/requestedproduct/.test(url)) {
    return respond({ Id: `rp-${Date.now()}`, ...body, Created: now }, config);
  }

  if (method === 'get' && /\/requestedproduct\/get-by-user/.test(url)) {
    return respond([], config);
  }

  // ── FinancialCapacity ─────────────────────────────────────────
  if (method === 'post' && /\/financialcapacity/.test(url)) {
    return respond({ Id: `fc-${Date.now()}`, ...body, Created: now }, config);
  }

  if (method === 'get' && /\/financialcapacity\/get-by-user/.test(url)) {
    return respond([], config);
  }

  // ── Condition ─────────────────────────────────────────────────
  if (method === 'post' && /\/condition/.test(url)) {
    return respond({ Id: `co-${Date.now()}`, ...body, Created: now }, config);
  }

  if (method === 'get' && /\/condition\/get-by-user/.test(url)) {
    return respond([], config);
  }

  // ── Intention ─────────────────────────────────────────────────
  if (method === 'post' && /\/intention/.test(url)) {
    return respond({ Id: `in-${Date.now()}`, ...body, Created: now }, config);
  }

  if (method === 'get' && /\/intention\/get-by-user/.test(url)) {
    return respond([], config);
  }

  // ── Fallback: PUT / DELETE ─────────────────────────────────────
  return respond({ success: true }, config);
}

export function activateMocks() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (apiClient.defaults as any).adapter = mockAdapter;
  console.info('[MatchFi] API mocks activos — todas las peticiones son simuladas.');
}
