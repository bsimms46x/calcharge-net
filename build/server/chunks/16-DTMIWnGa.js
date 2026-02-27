import { p as prisma } from './prisma-BxT1E6Q4.js';
import { s as slugify } from './format-BYtcBcBW.js';
import '@prisma/client';

const load = async () => {
  const rows = await prisma.$queryRaw`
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

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 16;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DQoOzkWQ.js')).default;
const server_id = "src/routes/connectors/+page.server.ts";
const imports = ["_app/immutable/nodes/16.DhMRjfnv.js","_app/immutable/chunks/S7BMpcSa.js","_app/immutable/chunks/DgG3ffAx.js","_app/immutable/chunks/ZOOa9T0x.js","_app/immutable/chunks/BRRCfdy9.js","_app/immutable/chunks/Dp1EEEIB.js","_app/immutable/chunks/BLlcWDLQ.js","_app/immutable/chunks/DWDCkr5E.js"];
const stylesheets = ["_app/immutable/assets/16.X96HvG5y.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=16-DTMIWnGa.js.map
