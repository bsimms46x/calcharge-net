import type { PageServerLoad } from './$types';
import type { Prisma } from '@prisma/client';
import { prisma } from '$lib/server/prisma';
import { slugify, stationSlug } from '$lib/server/format';
import { getAffiliateItems } from '$lib/server/affiliate';
import { getCityProfileImages } from '$lib/server/city-profiles';

const PAGE_SIZE = 24;
const CITY_PAGE_SIZE = 60;

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const load: PageServerLoad = async ({ url }) => {
  const cityProfiles = await getCityProfileImages();
  const imageByCity = new Map(cityProfiles.map((profile) => [profile.city, profile.heroImageUrl]));
  const page = Math.max(1, Number(url.searchParams.get('page') ?? '1'));
  const q = (url.searchParams.get('q') ?? '').trim();
  const connector = (url.searchParams.get('connector') ?? '').trim();

  const connectors = await prisma.$queryRaw<Array<{ connector_type: string }>>`
    SELECT DISTINCT connector_type
    FROM ev_station_connectors
    WHERE connector_type IS NOT NULL AND connector_type <> ''
    ORDER BY connector_type ASC
  `;

  if (q || connector) {
    const filters: Prisma.ev_stationsWhereInput[] = [];

    if (q) {
      filters.push({
        OR: [
          { station_name: { contains: q } },
          { city: { contains: q } },
          { state: { contains: q } },
          { ev_network: { contains: q } }
        ]
      });
    }

    if (connector) {
      filters.push({
        ev_station_connectors: {
          some: {
            connector_type: { equals: connector }
          }
        }
      });
    }

    const where: Prisma.ev_stationsWhereInput = filters.length ? { AND: filters } : {};

    const [total, stations] = await Promise.all([
      prisma.ev_stations.count({ where }),
      prisma.ev_stations.findMany({
        where,
        select: {
          id: true,
          station_name: true,
          city: true,
          state: true,
          ev_network: true,
          ev_level2_evse_num: true,
          ev_dc_fast_num: true,
          ev_station_connectors: {
            select: {
              connector_type: true
            }
          }
        },
        orderBy: { id: 'desc' },
        skip: (page - 1) * PAGE_SIZE,
        take: PAGE_SIZE
      })
    ]);

    return {
      mode: 'search' as const,
      q,
      connector,
      connectorOptions: connectors.map((c) => c.connector_type),
      stations: stations.map((s) => ({ ...s, slugId: stationSlug(s.station_name, s.city, s.id) })),
      page,
      pageSize: PAGE_SIZE,
      total,
      totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
      affiliateItems: getAffiliateItems()
    };
  }

  const cityPage = Math.max(1, Number(url.searchParams.get('cityPage') ?? '1'));

  const [cityRows, cityTotalRows, connectorRows] = await Promise.all([
    prisma.$queryRaw<Array<{ city: string; state: string; station_count: bigint | number }>>`
      SELECT city, state, COUNT(*) AS station_count
      FROM ev_stations
      WHERE city IS NOT NULL AND city <> '' AND state IS NOT NULL AND state <> ''
      GROUP BY city, state
      ORDER BY station_count DESC, city ASC
      LIMIT ${CITY_PAGE_SIZE}
      OFFSET ${(cityPage - 1) * CITY_PAGE_SIZE}
    `,
    prisma.$queryRaw<Array<{ total: bigint | number }>>`
      SELECT COUNT(*) AS total
      FROM (
        SELECT city, state
        FROM ev_stations
        WHERE city IS NOT NULL AND city <> '' AND state IS NOT NULL AND state <> ''
        GROUP BY city, state
      ) t
    `,
    prisma.$queryRaw<Array<{ city: string; state: string; connector_type: string | null; dc_fast_total: bigint | number }>>`
      SELECT s.city, s.state, c.connector_type, SUM(COALESCE(s.ev_dc_fast_num, 0)) AS dc_fast_total
      FROM ev_stations s
      LEFT JOIN ev_station_connectors c ON c.station_id = s.id
      WHERE s.city IS NOT NULL AND s.city <> '' AND s.state IS NOT NULL AND s.state <> ''
      GROUP BY s.city, s.state, c.connector_type
    `
  ]);

  const cityTotal = Number(cityTotalRows[0]?.total ?? 0);
  const cityMeta = new Map<string, { topConnectors: string[]; topNetworks: string[]; dcFastTotal: number }>();

  for (const row of connectorRows) {
    const key = `${row.state}:${row.city}`;
    const current = cityMeta.get(key) ?? { topConnectors: [], topNetworks: [], dcFastTotal: 0 };
    if (row.connector_type && current.topConnectors.length < 3 && !current.topConnectors.includes(row.connector_type)) {
      current.topConnectors.push(row.connector_type);
    }
    current.dcFastTotal = Math.max(current.dcFastTotal, Number(row.dc_fast_total ?? 0));
    cityMeta.set(key, current);
  }

  return {
    mode: 'cities' as const,
    q,
    connector: '',
    connectorOptions: connectors.map((c) => c.connector_type),
    cityPage,
    cityPageSize: CITY_PAGE_SIZE,
    cityTotal,
    cityTotalPages: Math.max(1, Math.ceil(cityTotal / CITY_PAGE_SIZE)),
    cities: cityRows.map((c) => ({
      city: c.city,
      state: c.state,
      stationCount: Number(c.station_count),
      citySlug: slugify(c.city),
      stateSlug: slugify(c.state),
      topNetworks: [],
      topConnectors: cityMeta.get(`${c.state}:${c.city}`)?.topConnectors ?? [],
      dcFastTotal: cityMeta.get(`${c.state}:${c.city}`)?.dcFastTotal ?? 0,
      imageUrl: imageByCity.get(c.city) || ''
    })),
    featuredCities: shuffle(
      cityRows.map((c) => ({
        city: c.city,
        state: c.state,
        stationCount: Number(c.station_count),
        citySlug: slugify(c.city),
        stateSlug: slugify(c.state),
        topNetworks: [],
        topConnectors: cityMeta.get(`${c.state}:${c.city}`)?.topConnectors ?? [],
        dcFastTotal: cityMeta.get(`${c.state}:${c.city}`)?.dcFastTotal ?? 0,
        imageUrl: imageByCity.get(c.city) || ''
      }))
    ).slice(0, 4),
    affiliateItems: getAffiliateItems()
  };
};
