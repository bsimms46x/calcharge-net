import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { COUNTY_CITY_MAP } from '$lib/server/county-map';
import { slugify } from '$lib/server/format';
import { getAffiliateItems } from '$lib/server/affiliate';
import { getCityProfileImages } from '$lib/server/city-profiles';
import { getCountyProfiles } from '$lib/server/county-profiles';

export const load: PageServerLoad = async ({ params }) => {
  const cityProfiles = await getCityProfileImages();
  const countyProfiles = await getCountyProfiles();
  const imageByCity = new Map(cityProfiles.map((profile) => [profile.city, profile.heroImageUrl]));
  const countyProfileByName = new Map(countyProfiles.map((profile) => [profile.countyName, profile]));
  const countyEntry = Object.entries(COUNTY_CITY_MAP).find(([name]) => slugify(name) === params.county);
  if (!countyEntry) throw error(404, 'County not found');

  const [countyName, countyCities] = countyEntry;

  const rows = await prisma.$queryRaw<Array<{ city: string; state: string; station_count: bigint | number }>>`
    SELECT city, state, COUNT(*) AS station_count
    FROM ev_stations
    WHERE city IS NOT NULL AND city <> ''
    GROUP BY city, state
    ORDER BY station_count DESC
  `;

  const rowMap = new Map(rows.map((r) => [r.city.toLowerCase(), r]));

  const cities = countyCities
    .map((city) => rowMap.get(city.toLowerCase()))
    .filter((r): r is { city: string; state: string; station_count: bigint | number } => Boolean(r))
    .map((r) => ({
      city: r.city,
      state: r.state,
      stationCount: Number(r.station_count),
      citySlug: slugify(r.city),
      stateSlug: slugify(r.state),
      imageUrl: imageByCity.get(r.city) || ''
    }))
    .sort((a, b) => b.stationCount - a.stationCount);

  return {
    countyName,
    total: cities.reduce((sum, c) => sum + c.stationCount, 0),
    cities,
    countyHeroImageUrl: countyProfileByName.get(countyName)?.heroImageUrl || '',
    countyHeroPool: cities.map((city) => city.imageUrl).filter(Boolean),
    affiliateItems: getAffiliateItems()
  };
};
