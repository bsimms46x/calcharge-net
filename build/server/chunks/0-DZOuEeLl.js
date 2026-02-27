import { g as getSettings } from './settings-d9v9aHSG.js';
import './prisma-BxT1E6Q4.js';
import '@prisma/client';

const load = async ({ url }) => {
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
    "ad_map_bottom"
  ];
  const s = await getSettings(keys);
  const path = url.pathname;
  const pageType = path === "/" ? "home" : path.startsWith("/cities") ? "cities" : path.startsWith("/city/") ? "city_detail" : path.startsWith("/station/") ? "station" : path.startsWith("/blog") ? "blog" : path.startsWith("/map") ? "map" : "global";
  const topByType = {
    home: s.ad_home_top,
    cities: s.ad_cities_top,
    city_detail: s.ad_city_detail_top,
    station: s.ad_station_top,
    blog: s.ad_blog_top,
    map: s.ad_map_top,
    global: ""
  };
  const bottomByType = {
    home: s.ad_home_bottom,
    cities: s.ad_cities_bottom,
    city_detail: s.ad_city_detail_bottom,
    station: s.ad_station_bottom,
    blog: s.ad_blog_bottom,
    map: s.ad_map_bottom,
    global: ""
  };
  return {
    monetization: {
      analyticsHeaderScript: s.analytics_header_script,
      analyticsFooterScript: s.analytics_footer_script,
      adGlobalHeaderScript: s.ad_global_header_script,
      adGlobalTop: s.ad_global_top,
      adGlobalBottom: s.ad_global_bottom,
      adPageTop: topByType[pageType] || "",
      adPageBottom: bottomByType[pageType] || ""
    }
  };
};

var _layout_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 0;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-NKXKIwBX.js')).default;
const server_id = "src/routes/+layout.server.ts";
const imports = ["_app/immutable/nodes/0.7UsZVN48.js","_app/immutable/chunks/S7BMpcSa.js","_app/immutable/chunks/DgG3ffAx.js","_app/immutable/chunks/BRRCfdy9.js","_app/immutable/chunks/CssGN5He.js","_app/immutable/chunks/kSLIbkKf.js","_app/immutable/chunks/BLlcWDLQ.js","_app/immutable/chunks/DWDCkr5E.js"];
const stylesheets = ["_app/immutable/assets/0.OHwhFPb4.css"];
const fonts = [];

export { component, fonts, imports, index, _layout_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=0-DZOuEeLl.js.map
