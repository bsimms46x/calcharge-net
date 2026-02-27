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
const imports = ["_app/immutable/nodes/16.CtiFjEGa.js","_app/immutable/chunks/DrplOfL-.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/UvjNQJyj.js","_app/immutable/chunks/DUDpDsLK.js","_app/immutable/chunks/BfiEP2yN.js","_app/immutable/chunks/D6XOvBJl.js","_app/immutable/chunks/BpbDzTRF.js"];
const stylesheets = ["_app/immutable/assets/16.X96HvG5y.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=16-PrzUl49a.js.map
