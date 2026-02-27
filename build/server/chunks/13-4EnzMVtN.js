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

const index = 13;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CwmlaDip.js')).default;
const server_id = "src/routes/connectors/+page.server.ts";
const imports = ["_app/immutable/nodes/13.Ru2vbc-Q.js","_app/immutable/chunks/B1EaTQHD.js","_app/immutable/chunks/105-2-Fm.js","_app/immutable/chunks/__3f-HtR.js","_app/immutable/chunks/Dt6AUUZl.js","_app/immutable/chunks/BKQcnK1-.js","_app/immutable/chunks/0kQ7-GhH.js","_app/immutable/chunks/B03p8uHT.js"];
const stylesheets = ["_app/immutable/assets/13.X96HvG5y.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=13-4EnzMVtN.js.map
