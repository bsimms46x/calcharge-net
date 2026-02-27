import { e as error } from './index-B2LGyy1l.js';
import { p as prisma } from './prisma-BxT1E6Q4.js';
import { C as COUNTY_CITY_MAP } from './county-map-eOV-b0lA.js';
import { s as slugify } from './format-BYtcBcBW.js';
import '@prisma/client';

const load = async ({ params }) => {
  const countyEntry = Object.entries(COUNTY_CITY_MAP).find(([name]) => slugify(name) === params.county);
  if (!countyEntry) throw error(404, "County not found");
  const [countyName, countyCities] = countyEntry;
  const rows = await prisma.$queryRaw`
    SELECT city, state, COUNT(*) AS station_count
    FROM ev_stations
    WHERE city IS NOT NULL AND city <> ''
    GROUP BY city, state
    ORDER BY station_count DESC
  `;
  const rowMap = new Map(rows.map((r) => [r.city.toLowerCase(), r]));
  const cities = countyCities.map((city) => rowMap.get(city.toLowerCase())).filter((r) => Boolean(r)).map((r) => ({
    city: r.city,
    state: r.state,
    stationCount: Number(r.station_count),
    citySlug: slugify(r.city),
    stateSlug: slugify(r.state)
  })).sort((a, b) => b.stationCount - a.stationCount);
  return {
    countyName,
    total: cities.reduce((sum, c) => sum + c.stationCount, 0),
    cities
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 13;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-t85HFSUo.js')).default;
const server_id = "src/routes/cities/county/[county]/+page.server.ts";
const imports = ["_app/immutable/nodes/13.CE1uu6i6.js","_app/immutable/chunks/DrplOfL-.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/UvjNQJyj.js","_app/immutable/chunks/DUDpDsLK.js","_app/immutable/chunks/BfiEP2yN.js","_app/immutable/chunks/D6XOvBJl.js","_app/immutable/chunks/BpbDzTRF.js"];
const stylesheets = ["_app/immutable/assets/13.C_yGUKGF.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=13-CfDiLqhs.js.map
