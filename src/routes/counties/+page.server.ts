import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { slugify } from '$lib/server/format';
import { COUNTY_CITY_MAP } from '$lib/server/county-map';

export const load: PageServerLoad = async () => {
  const cityCounts = await prisma.$queryRaw<Array<{ city: string; station_count: bigint | number }>>`
    SELECT city, COUNT(*) AS station_count
    FROM ev_stations
    WHERE city IS NOT NULL AND city <> ''
    GROUP BY city
  `;

  const countByCity = new Map(cityCounts.map((c) => [c.city.toLowerCase(), Number(c.station_count)]));

  const counties = Object.entries(COUNTY_CITY_MAP).map(([county, cities]) => {
    const total = cities.reduce((sum, city) => sum + (countByCity.get(city.toLowerCase()) ?? 0), 0);
    return {
      name: county,
      slug: slugify(county),
      cityCount: cities.length,
      stationCount: total
    };
  }).filter((c) => c.stationCount > 0)
    .sort((a, b) => b.stationCount - a.stationCount);

  return { counties };
};
