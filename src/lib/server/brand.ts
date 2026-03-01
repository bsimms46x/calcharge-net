import { prisma } from '$lib/server/prisma';

export type BrandKey = 'baycharge' | 'calcharge';

export interface BrandConfig {
  key: BrandKey;
  name: string;
  domain: string;
  themeColor: string;
  defaultState: string;
  scope: 'regional' | 'statewide';
}

const BRANDS: Record<BrandKey, BrandConfig> = {
  baycharge: {
    key: 'baycharge',
    name: 'BayCharge',
    domain: 'baycharge.net',
    themeColor: '#1591D7',
    defaultState: 'CA',
    scope: 'regional'
  },
  calcharge: {
    key: 'calcharge',
    name: 'CalCharge',
    domain: 'calcharge.net',
    themeColor: '#0ea5e9',
    defaultState: 'CA',
    scope: 'statewide'
  }
};

const cache = new Map<string, { value: BrandConfig; at: number }>();
const TTL_MS = 60_000;

function fallbackBrand(hostHeader: string | null): BrandConfig {
  const host = String(hostHeader || '').toLowerCase().split(':')[0];
  if (host.includes('calcharge')) return BRANDS.calcharge;
  if (host.includes('baycharge')) return BRANDS.baycharge;
  return BRANDS.baycharge;
}

export async function resolveBrandFromHost(hostHeader: string | null): Promise<BrandConfig> {
  const host = String(hostHeader || '').toLowerCase().split(':')[0] || 'localhost';

  const hit = cache.get(host);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value;

  try {
    const rows = await prisma.$queryRawUnsafe<Array<{ brand_key: string; brand_name: string; primary_domain: string; default_state: string; scope: 'regional' | 'statewide'; theme_color: string }>>(
      `SELECT b.brand_key, b.brand_name, b.primary_domain, b.default_state, b.scope, b.theme_color
       FROM brand_domains d
       JOIN brands b ON b.id = d.brand_id
       WHERE d.domain = ? AND b.is_active = 1
       LIMIT 1`,
      host
    );

    const row = rows[0];
    const value: BrandConfig = row
      ? {
          key: (row.brand_key as BrandKey) || 'baycharge',
          name: row.brand_name || 'BayCharge',
          domain: row.primary_domain || host,
          themeColor: row.theme_color || '#1591D7',
          defaultState: row.default_state || 'CA',
          scope: row.scope || 'regional'
        }
      : fallbackBrand(hostHeader);

    cache.set(host, { value, at: Date.now() });
    return value;
  } catch {
    const value = fallbackBrand(hostHeader);
    cache.set(host, { value, at: Date.now() });
    return value;
  }
}
