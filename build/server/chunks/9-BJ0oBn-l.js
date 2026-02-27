import { p as prisma } from './prisma-BxT1E6Q4.js';
import { f as fail, r as redirect } from './index-B2LGyy1l.js';
import '@prisma/client';

const load = async ({ url }) => {
  const q = (url.searchParams.get("q") ?? "").trim();
  const rows = await prisma.ev_stations.findMany({
    where: q ? {
      OR: [
        { station_name: { contains: q } },
        { city: { contains: q } },
        { ev_network: { contains: q } }
      ]
    } : void 0,
    select: { id: true, station_name: true, city: true, state: true, ev_network: true, ev_dc_fast_num: true, ev_level2_evse_num: true },
    orderBy: { id: "desc" },
    take: 200
  });
  return { q, rows };
};
const actions = {
  quick: async ({ request }) => {
    const f = await request.formData();
    const id = Number(f.get("id"));
    if (!id) return fail(400, { message: "Missing id" });
    await prisma.ev_stations.update({
      where: { id },
      data: {
        station_name: String(f.get("station_name") ?? "").trim() || null,
        ev_network: String(f.get("ev_network") ?? "").trim() || null,
        ev_level2_evse_num: Number(f.get("ev_level2_evse_num") ?? 0) || 0,
        ev_dc_fast_num: Number(f.get("ev_dc_fast_num") ?? 0) || 0
      }
    });
    throw redirect(303, "/admin/stations");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 9;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-ub7nvCp6.js')).default;
const server_id = "src/routes/admin/stations/+page.server.ts";
const imports = ["_app/immutable/nodes/9.mzziwLb-.js","_app/immutable/chunks/DrplOfL-.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/UvjNQJyj.js","_app/immutable/chunks/DUDpDsLK.js","_app/immutable/chunks/BfiEP2yN.js","_app/immutable/chunks/BpbDzTRF.js"];
const stylesheets = ["_app/immutable/assets/9.Irm0XygX.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=9-BJ0oBn-l.js.map
