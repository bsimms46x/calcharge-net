import { p as prisma } from './prisma-BxT1E6Q4.js';
import { a as stationSlug, s as slugify } from './format-BYtcBcBW.js';
import '@prisma/client';

const PAGE_SIZE = 24;
const CITY_PAGE_SIZE = 60;
const load = async ({ url }) => {
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"));
  const q = (url.searchParams.get("q") ?? "").trim();
  const connector = (url.searchParams.get("connector") ?? "").trim();
  const connectors = await prisma.$queryRaw`
    SELECT DISTINCT connector_type
    FROM ev_station_connectors
    WHERE connector_type IS NOT NULL AND connector_type <> ''
    ORDER BY connector_type ASC
  `;
  if (q || connector) {
    const where = {
      AND: [
        q ? {
          OR: [
            { station_name: { contains: q } },
            { city: { contains: q } },
            { state: { contains: q } },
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
      mode: "search",
      q,
      connector,
      connectorOptions: connectors.map((c) => c.connector_type),
      stations: stations.map((s) => ({ ...s, slugId: stationSlug(s.station_name, s.city, s.id) })),
      page,
      pageSize: PAGE_SIZE,
      total,
      totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE))
    };
  }
  const cityPage = Math.max(1, Number(url.searchParams.get("cityPage") ?? "1"));
  const [cityRows, cityTotalRows] = await Promise.all([
    prisma.$queryRaw`
      SELECT city, state, COUNT(*) AS station_count
      FROM ev_stations
      WHERE city IS NOT NULL AND city <> '' AND state IS NOT NULL AND state <> ''
      GROUP BY city, state
      ORDER BY station_count DESC, city ASC
      LIMIT ${CITY_PAGE_SIZE}
      OFFSET ${(cityPage - 1) * CITY_PAGE_SIZE}
    `,
    prisma.$queryRaw`
      SELECT COUNT(*) AS total
      FROM (
        SELECT city, state
        FROM ev_stations
        WHERE city IS NOT NULL AND city <> '' AND state IS NOT NULL AND state <> ''
        GROUP BY city, state
      ) t
    `
  ]);
  const cityTotal = Number(cityTotalRows[0]?.total ?? 0);
  return {
    mode: "cities",
    q,
    connector: "",
    connectorOptions: connectors.map((c) => c.connector_type),
    cityPage,
    cityPageSize: CITY_PAGE_SIZE,
    cityTotal,
    cityTotalPages: Math.max(1, Math.ceil(cityTotal / CITY_PAGE_SIZE)),
    cities: cityRows.map((c) => ({
      city: c.city,
      state: c.state,
      stationCount: Number(c.station_count),
      citySlug: slugify(c.city),
      stateSlug: slugify(c.state)
    }))
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 21;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-2hsGREV9.js')).default;
const server_id = "src/routes/stations/+page.server.ts";
const imports = ["_app/immutable/nodes/21.B0Sp8IX2.js","_app/immutable/chunks/S7BMpcSa.js","_app/immutable/chunks/DgG3ffAx.js","_app/immutable/chunks/ZOOa9T0x.js","_app/immutable/chunks/BRRCfdy9.js","_app/immutable/chunks/CssGN5He.js","_app/immutable/chunks/Dp1EEEIB.js","_app/immutable/chunks/BLlcWDLQ.js","_app/immutable/chunks/DWDCkr5E.js","_app/immutable/chunks/zNzHzqoa.js","_app/immutable/chunks/DAWttAgv.js"];
const stylesheets = ["_app/immutable/assets/21.Cbvu7zG5.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=21-QAOc8erG.js.map
