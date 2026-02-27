import { e as error } from './index-B2LGyy1l.js';
import { p as prisma } from './prisma-BxT1E6Q4.js';
import { s as slugify, a as stationSlug } from './format-BYtcBcBW.js';
import '@prisma/client';

const PAGE_SIZE = 24;
const load = async ({ params, url }) => {
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"));
  const q = (url.searchParams.get("q") ?? "").trim();
  const connector = (url.searchParams.get("connector") ?? "").trim();
  const stateCode = params.state.toUpperCase();
  const cities = await prisma.ev_stations.findMany({
    where: { state: stateCode },
    select: { city: true },
    distinct: ["city"]
  });
  const cityMatch = cities.map((c) => c.city).find((c) => Boolean(c) && slugify(c) === params.city);
  if (!cityMatch) throw error(404, "City not found");
  const connectorOptions = await prisma.$queryRaw`
    SELECT DISTINCT connector_type
    FROM ev_station_connectors
    WHERE connector_type IS NOT NULL AND connector_type <> ''
    ORDER BY connector_type ASC
  `;
  const where = {
    AND: [
      { state: stateCode, city: cityMatch },
      q ? {
        OR: [
          { station_name: { contains: q } },
          { ev_network: { contains: q } }
        ]
      } : {},
      connector ? {
        ev_station_connectors: {
          some: {
            connector_type: { equals: connector }
          }
        }
      } : {}
    ]
  };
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
      orderBy: { id: "desc" },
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

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 15;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-B_TzvMHg.js')).default;
const server_id = "src/routes/city/[state]/[city]/+page.server.ts";
const imports = ["_app/immutable/nodes/15.BIVT2jT3.js","_app/immutable/chunks/DrplOfL-.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/UvjNQJyj.js","_app/immutable/chunks/DUDpDsLK.js","_app/immutable/chunks/BKWntG-s.js","_app/immutable/chunks/BfiEP2yN.js","_app/immutable/chunks/D6XOvBJl.js","_app/immutable/chunks/BpbDzTRF.js","_app/immutable/chunks/CojEXgMO.js","_app/immutable/chunks/BsIKblrW.js"];
const stylesheets = ["_app/immutable/assets/15.CPAmLCkL.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=15-DJg3l_eX.js.map
