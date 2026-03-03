import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { slugify } from '$lib/server/format';
import { COUNTY_CITY_MAP } from '$lib/server/county-map';
import { getAffiliateItems } from '$lib/server/affiliate';
import { getCityProfileImages } from '$lib/server/city-profiles';
import { getCountyProfiles } from '$lib/server/county-profiles';

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const load: PageServerLoad = async () => {
  const cityProfiles = await getCityProfileImages();
  const countyProfiles = await getCountyProfiles();
  const imageByCity = new Map(cityProfiles.map((profile) => [profile.city, profile.heroImageUrl]));
  const imageByCounty = new Map(countyProfiles.map((profile) => [profile.countyName, profile.heroImageUrl]));
  const cityCounts = await prisma.$queryRaw<Array<{ city: string; station_count: bigint | number }>>`
    SELECT city, COUNT(*) AS station_count
    FROM ev_stations
    WHERE city IS NOT NULL AND city <> ''
    GROUP BY city
  `;

  const countByCity = new Map(cityCounts.map((c) => [c.city.toLowerCase(), Number(c.station_count)]));

  const counties = Object.entries(COUNTY_CITY_MAP).map(([county, cities]) => {
    let stationCount = 0;
    let topCity = '';
    let topCityCount = 0;

    for (const city of cities) {
      const count = countByCity.get(city.toLowerCase()) ?? 0;
      stationCount += count;
      if (count > topCityCount) {
        topCity = city;
        topCityCount = count;
      }
    }

    return {
      name: county,
      slug: slugify(county),
      cityCount: cities.length,
      stationCount,
      topCity,
      imageUrl: imageByCounty.get(county) || imageByCity.get(topCity) || '',
      density: cities.length ? Math.round(stationCount / cities.length) : 0,
      dcFastTotal: 0
    };
  }).filter((c) => c.stationCount > 0)
    .sort((a, b) => b.stationCount - a.stationCount);

  return {
    counties,
    featuredCounties: shuffle(counties).slice(0, 2),
    affiliateItems: getAffiliateItems()
  };
};
