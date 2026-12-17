import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const spatialHealthMock = vi.hoisted(() => ({
  verifySpatialConnection: vi.fn(),
  prisma: {},
}));

vi.mock('@waynah/database', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@waynah/database')>();
  return { ...actual, verifySpatialConnection: spatialHealthMock.verifySpatialConnection };
});

import { createServer } from '../src/server.js';

describe('GET /health public contract', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns HTTP 200 and ok only when the PostGIS probe confirms connectivity', async () => {
    spatialHealthMock.verifySpatialConnection.mockResolvedValueOnce({
      connected: true,
      postgisVersion: 'POSTGIS_VERSION_TEST',
    });

    const response = await createServer({} as never).request('/health');
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.success).toBe(true);
    expect(payload.data.status).toBe('ok');
    expect(payload.data.database).toEqual({
      connected: true,
      postgisVersion: 'POSTGIS_VERSION_TEST',
    });
    expect(payload.data.timestamp).toEqual(expect.any(String));
  });

  it('returns HTTP 503 and degraded when the PostGIS probe reports disconnected', async () => {
    spatialHealthMock.verifySpatialConnection.mockResolvedValueOnce({
      connected: false,
      error: 'Database unavailable',
    });

    const response = await createServer({} as never).request('/health');
    const payload = await response.json();

    expect(response.status).toBe(503);
    expect(payload.data.status).toBe('degraded');
    expect(payload.data.database.connected).toBe(false);
  });

  it('does not return raw diagnostics when the health probe rejects', async () => {
    spatialHealthMock.verifySpatialConnection.mockRejectedValueOnce(
      new Error('sensitive Prisma datasource diagnostic')
    );

    const response = await createServer({} as never).request('/health');
    const body = await response.text();

    expect(response.status).toBe(503);
    expect(body).toContain('degraded');
    expect(body).not.toContain('sensitive Prisma datasource diagnostic');
  });
});
