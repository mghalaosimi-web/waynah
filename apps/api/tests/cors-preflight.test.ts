import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PrismaClient } from '@waynah/database';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('production CORS preflight contract', () => {
  async function createProductionApp() {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('CORS_ORIGIN', 'https://preview.waynah.app');
    vi.stubEnv('INGESTION_API_KEY', 'cors-test-only-key');
    vi.resetModules();
    const { createServer } = await import('../src/server.js');
    return createServer({} as PrismaClient);
  }

  it('returns the exact canonical origin for the production web preflight', async () => {
    const app = await createProductionApp();
    const response = await app.request('/v1/search', {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://waynah.vercel.app',
        'Access-Control-Request-Method': 'GET',
        'Access-Control-Request-Headers': 'authorization,content-type',
      },
    });

    expect(response.status).toBe(204);
    expect(response.headers.get('access-control-allow-origin')).toBe('https://waynah.vercel.app');
    expect(response.headers.get('access-control-allow-credentials')).toBe('true');
    expect(response.headers.get('access-control-allow-methods')).toContain('GET');
    expect(response.headers.get('access-control-allow-headers')).toContain('authorization');
  });

  it('does not grant an untrusted origin an allow-origin response header', async () => {
    const app = await createProductionApp();
    const response = await app.request('/v1/search', {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://example.invalid',
        'Access-Control-Request-Method': 'GET',
        'Access-Control-Request-Headers': 'authorization,content-type',
      },
    });

    expect(response.status).toBe(204);
    expect(response.headers.get('access-control-allow-origin')).toBeNull();
    expect(response.headers.get('access-control-allow-credentials')).toBeNull();
  });
});
