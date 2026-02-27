import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { slugify, stationSlug } from '$lib/server/format';

const PAGE_SIZE = 24;

export const load: PageServerLoad = async ({ params, url }) => {
  const page = Math.max(1, Number(url.searchParams.get('page') ?? '1'));
  const q = (url.searchParams.get('q') ?? '').trim();
  const connector = (url.searchParams.get('connector') ?? '').trim();
  const stateCode = params.state.toUpperCase();

  const cities = await prisma.ev_stations.findMany({
    where: { state: stateCode },
    select: { city: true },
    distinct: ['city']
  });

  const cityMatch = cities
    .map((c) => c.city)
    .find((c): c is string => Boolean(c) && slugify(c) === params.city);

  if (!cityMatch) throw error(404, 'City not found');

  const connectorOptions = await prisma.$queryRaw<Array<{ connector_type: string }>>`
    SELECT DISTINCT connector_type
    FROM ev_station_connectors
    WHERE connector_type IS NOT NULL AND connector_type <> ''
    ORDER BY connector_type ASC
  `;

  const where = {
    AND: [
      { state: stateCode, city: cityMatch },
      q
        ? {
            OR: [
              { station_name: { contains: q } },
              { ev_network: { contains: q } }
            ]
          }
        : {},
      connector
        ? {
            ev_station_connectors: {
              some: {
                connector_type: { equals: connector }
              }
            }
          }
        : {}
    ]
  } as const;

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
    city: cityMatch,
    state: stateCode,
    q,
    connector,
    connectorOptions: connectorOptions.map((c) => c.connector_type),
    page,
    total,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    stations: stations.map((s) => ({ ...s, slugId: stationSlug(s.station_name, s.city, s.id) }))
  };
};
