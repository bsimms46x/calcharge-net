import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { slugify } from '$lib/server/format';

export const load: PageServerLoad = async () => {
  const rows = await prisma.$queryRaw<Array<{ connector_type: string; station_count: bigint | number }>>`
    SELECT c.connector_type, COUNT(DISTINCT c.station_id) AS station_count
    FROM ev_station_connectors c
    WHERE c.connector_type IS NOT NULL AND c.connector_type <> ''
    GROUP BY c.connector_type
    ORDER BY station_count DESC, connector_type ASC
  `;

  return {
    connectors: rows.map((r) => ({
      name: r.connector_type,
      slug: slugify(r.connector_type),
      stationCount: Number(r.station_count)
    }))
  };
};
