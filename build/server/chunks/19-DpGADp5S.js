import { p as prisma } from './prisma-BxT1E6Q4.js';
import { s as slugify } from './format-BYtcBcBW.js';
import '@prisma/client';

const load = async () => {
  const cities = await prisma.$queryRaw`
    SELECT city, state, COUNT(*) AS station_count,
           AVG(CAST(latitude AS DOUBLE)) AS lat,
           AVG(CAST(longitude AS DOUBLE)) AS lng
    FROM ev_stations
    WHERE state = 'CA'
      AND latitude BETWEEN 36.8 AND 38.9
      AND longitude BETWEEN -123.2 AND -121.3
      AND city IS NOT NULL AND city <> ''
    GROUP BY city, state
    ORDER BY station_count DESC
  `;
  const connectors = await prisma.$queryRaw`
    SELECT DISTINCT connector_type
    FROM ev_station_connectors
    WHERE connector_type IS NOT NULL AND connector_type <> ''
    ORDER BY connector_type ASC
  `;
  return {
    cities: cities.map((c) => ({
      ...c,
      station_count: Number(c.station_count),
      citySlug: slugify(c.city),
      stateSlug: slugify(c.state)
    })),
    connectorOptions: connectors.map((c) => c.connector_type)
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 19;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Bl-ngeJl.js')).default;
const server_id = "src/routes/map/+page.server.ts";
const imports = ["_app/immutable/nodes/19.OJh6dCnQ.js","_app/immutable/chunks/BapAUJpM.js","_app/immutable/chunks/DrplOfL-.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/C6Oo4B76.js","_app/immutable/chunks/UvjNQJyj.js","_app/immutable/chunks/DUDpDsLK.js","_app/immutable/chunks/BKWntG-s.js","_app/immutable/chunks/BfiEP2yN.js","_app/immutable/chunks/D6XOvBJl.js","_app/immutable/chunks/BpbDzTRF.js","_app/immutable/chunks/BsIKblrW.js"];
const stylesheets = ["_app/immutable/assets/19.C1KBJYnF.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=19-DpGADp5S.js.map
