import type { Prisma } from '@prisma/client';
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { slugify, stationSlug } from '$lib/server/format';

const PAGE_SIZE = 24;
const CITY_PAGE_SIZE = 60;

export const load: PageServerLoad = async ({ url }) => {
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
      totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE))
    };
  }

  const cityPage = Math.max(1, Number(url.searchParams.get('cityPage') ?? '1'));

  const [cityRows, cityTotalRows] = await Promise.all([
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
    `
  ]);

  const cityTotal = Number(cityTotalRows[0]?.total ?? 0);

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
      stateSlug: slugify(c.state)
    }))
  };
};
