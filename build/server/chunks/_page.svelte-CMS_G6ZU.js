import { Y as ensure_array_like } from './index-BrS9Qg4I.js';
import { k as escape_html, q as attr } from './attributes-B1PJBKSq.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const fields = [
      ["analytics_header_script", "Analytics Script (Header)"],
      ["analytics_footer_script", "Analytics Script (Footer)"],
      ["ad_global_header_script", "Ad Network Global Header Script"],
      ["ad_global_top", "Global Ad Slot — Top"],
      ["ad_global_bottom", "Global Ad Slot — Bottom"],
      ["ad_home_top", "Home Page — Top Slot"],
      ["ad_home_bottom", "Home Page — Bottom Slot"],
      ["ad_cities_top", "Cities Page — Top Slot"],
      ["ad_cities_bottom", "Cities Page — Bottom Slot"],
      ["ad_city_detail_top", "City Detail Page — Top Slot"],
      ["ad_city_detail_bottom", "City Detail Page — Bottom Slot"],
      ["ad_station_top", "Station Detail Page — Top Slot"],
      ["ad_station_bottom", "Station Detail Page — Bottom Slot"],
      ["ad_blog_top", "Blog Page — Top Slot"],
      ["ad_blog_bottom", "Blog Page — Bottom Slot"],
      ["ad_map_top", "Map Page — Top Slot"],
      ["ad_map_bottom", "Map Page — Bottom Slot"],
      ["monetization_affiliate_disclosure", "Affiliate Disclosure"]
    ];
    $$renderer2.push(`<main class="container svelte-1c52bjq"><h1 class="svelte-1c52bjq">Monetization Manager</h1> <p class="sub svelte-1c52bjq">Per-page ad slots + analytics script injection.</p> <form method="POST" action="?/save" class="stack svelte-1c52bjq"><!--[-->`);
    const each_array = ensure_array_like(fields);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let [key, label] = each_array[$$index];
      $$renderer2.push(`<label class="svelte-1c52bjq">${escape_html(label)} <textarea${attr("name", key)}${attr("rows", key.includes("script") ? 6 : 4)} placeholder="Paste HTML/script snippet here" class="svelte-1c52bjq">`);
      const $$body = escape_html(data[key] ?? "");
      if ($$body) {
        $$renderer2.push(`${$$body}`);
      }
      $$renderer2.push(`</textarea></label>`);
    }
    $$renderer2.push(`<!--]--> <button class="svelte-1c52bjq">Save monetization settings</button></form> <section class="ideas svelte-1c52bjq"><h2>Monetization roadmap (next)</h2> <ul class="svelte-1c52bjq"><li>Featured provider placement auctions by city</li> <li>Sponsored station cards on city detail pages</li> <li>Affiliate modules on charger/accessory comparison pages</li> <li>Email sponsorship placements in BayCharge updates</li> <li>Provider analytics upsell tier</li></ul></section></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-CMS_G6ZU.js.map
