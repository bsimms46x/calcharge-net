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

const index = 17;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DvkR40Gk.js')).default;
const server_id = "src/routes/counties/+page.server.ts";
const imports = ["_app/immutable/nodes/17.BoSb0GA4.js","_app/immutable/chunks/S7BMpcSa.js","_app/immutable/chunks/DgG3ffAx.js","_app/immutable/chunks/ZOOa9T0x.js","_app/immutable/chunks/BRRCfdy9.js","_app/immutable/chunks/Dp1EEEIB.js","_app/immutable/chunks/BLlcWDLQ.js","_app/immutable/chunks/DWDCkr5E.js"];
const stylesheets = ["_app/immutable/assets/17.BTCOsbz1.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=17-BfcP62GZ.js.map
