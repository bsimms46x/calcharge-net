import { p as prisma } from './prisma-BxT1E6Q4.js';
import { s as slugify } from './format-BYtcBcBW.js';
import { C as COUNTY_CITY_MAP } from './county-map-eOV-b0lA.js';
import '@prisma/client';

const load = async () => {
  const cityCounts = await prisma.$queryRaw`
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
  }).filter((c) => c.stationCount > 0).sort((a, b) => b.stationCount - a.stationCount);
  return { counties };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 14;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CfZpDiIl.js')).default;
const server_id = "src/routes/counties/+page.server.ts";
const imports = ["_app/immutable/nodes/14.Qvit8N5u.js","_app/immutable/chunks/B1EaTQHD.js","_app/immutable/chunks/105-2-Fm.js","_app/immutable/chunks/__3f-HtR.js","_app/immutable/chunks/Dt6AUUZl.js","_app/immutable/chunks/BKQcnK1-.js","_app/immutable/chunks/0kQ7-GhH.js","_app/immutable/chunks/B03p8uHT.js"];
const stylesheets = ["_app/immutable/assets/14.BTCOsbz1.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=14-21yAz420.js.map
