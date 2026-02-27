import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { slugify } from '$lib/server/format';

export const load: PageServerLoad = async () => {
  const cities = await prisma.$queryRaw<Array<{ city: string; state: string; station_count: bigint | number; lat: number; lng: number }>>`
    SELECT city, state, COUNT(*) AS station_count,
           AVG(CAST(latitude AS DOUBLE)) AS lat,
           AVG(CAST(longitude AS DOUBLE)) AS lng
    FROM ev_stations
    WHERE state = 'CA'
      AND latitude BETWEEN 36.8 AND 38.9
      AND longitude BETWEEN -123.2 AND -121.3
      AND city IS NOT NULL AND city <> ''
    GROUP BY city, state
    ORDER BY station_count DESC
  `;

  const connectors = await prisma.$queryRaw<Array<{ connector_type: string }>>`
    SELECT DISTINCT connector_type
    FROM ev_station_connectors
    WHERE connector_type IS NOT NULL AND connector_type <> ''
    ORDER BY connector_type ASC
  `;

  return {
    cities: cities.map((c) => ({
      ...c,
      station_count: Number(c.station_count),
      citySlug: slugify(c.city),
      stateSlug: slugify(c.state)
    })),
    connectorOptions: connectors.map((c) => c.connector_type)
  };
};
