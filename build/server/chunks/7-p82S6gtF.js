import { s as setSetting, g as getSettings } from './settings-d9v9aHSG.js';
import { r as redirect } from './index-B2LGyy1l.js';
import './prisma-BxT1E6Q4.js';
import '@prisma/client';

const keys = [
  "analytics_header_script",
  "analytics_footer_script",
  "ad_global_header_script",
  "ad_global_top",
  "ad_global_bottom",
  "ad_home_top",
  "ad_home_bottom",
  "ad_cities_top",
  "ad_cities_bottom",
  "ad_city_detail_top",
  "ad_city_detail_bottom",
  "ad_station_top",
  "ad_station_bottom",
  "ad_blog_top",
  "ad_blog_bottom",
  "ad_map_top",
  "ad_map_bottom",
  "monetization_affiliate_disclosure"
];
const load = async () => {
  const values = await getSettings([...keys]);
  return values;
};
const actions = {
  save: async ({ request }) => {
    const form = await request.formData();
    await Promise.all(
      keys.map((k) => setSetting(k, String(form.get(k) ?? "")))
    );
    throw redirect(303, "/admin/monetization");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 7;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CMS_G6ZU.js')).default;
const server_id = "src/routes/admin/monetization/+page.server.ts";
const imports = ["_app/immutable/nodes/7.B07mlK3j.js","_app/immutable/chunks/S7BMpcSa.js","_app/immutable/chunks/DgG3ffAx.js","_app/immutable/chunks/ZOOa9T0x.js","_app/immutable/chunks/BRRCfdy9.js","_app/immutable/chunks/Dp1EEEIB.js","_app/immutable/chunks/DWDCkr5E.js"];
const stylesheets = ["_app/immutable/assets/7.DQa_fkEv.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=7-p82S6gtF.js.map
