import { T as head, Y as ensure_array_like } from './index-BrS9Qg4I.js';
import { q as attr, k as escape_html } from './attributes-B1PJBKSq.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let query = "";
    let connector = "";
    let fastOnly = false;
    data.cities;
    head("w85nl5", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Bay Area EV Charging Map | BayCharge.net</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Interactive Bay Area EV charging map with city-level and station-level pins."/> <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin=""/>`);
    });
    $$renderer2.push(`<main class="bc-container py-8"><h1 class="text-3xl font-bold">Bay Area EV Charging Map</h1> <p class="mt-2 text-slate-600">Zoom out for city density pins. Zoom in for individual station pins.</p> <p class="mt-2 rounded-md border border-blue-100 bg-blue-50 px-3 py-2 text-sm text-blue-900"><strong>Map tip:</strong> At wide city-level zoom, pins are aggregated. <strong>Zoom in to filter stations</strong> by connector type and fast charging.</p> <div class="map-wrap mt-5 svelte-w85nl5"><div id="bay-map" class="map-canvas svelte-w85nl5"></div> <div class="panel filter-panel bc-card svelte-w85nl5"><h3 class="svelte-w85nl5">Map filters</h3> <input${attr("value", query)} placeholder="Search city or station"/> `);
    $$renderer2.select(
      { value: connector, class: "" },
      ($$renderer3) => {
        $$renderer3.option({ value: "" }, ($$renderer4) => {
          $$renderer4.push(`All connectors`);
        });
        $$renderer3.push(`<!--[-->`);
        const each_array = ensure_array_like(data.connectorOptions);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let option = each_array[$$index];
          $$renderer3.option({ value: option }, ($$renderer4) => {
            $$renderer4.push(`${escape_html(option)}`);
          });
        }
        $$renderer3.push(`<!--]-->`);
      },
      "svelte-w85nl5"
    );
    $$renderer2.push(` <label class="check svelte-w85nl5"><input type="checkbox"${attr("checked", fastOnly, true)}/> Fast charging only</label> <div class="row svelte-w85nl5"><span class="hint svelte-w85nl5">Zoom in for station pins</span> <button type="button" class="bc-btn">Apply</button></div> <button type="button" class="bc-btn-outline w-full">Reset map view</button></div> <div class="panel legend-panel bc-card svelte-w85nl5"><h4 class="svelte-w85nl5">Legend</h4> <p><span class="dot city svelte-w85nl5"></span> City pin (station density)</p> <p><span class="dot station svelte-w85nl5"></span> Station pin (zoomed in)</p></div> `);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-Bl-ngeJl.js.map
