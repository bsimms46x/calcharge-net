import { T as head, Y as ensure_array_like, Z as attr_class } from './index-BrS9Qg4I.js';
import { q as attr, k as escape_html } from './attributes-B1PJBKSq.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const pageUrl = (p) => {
      const params = new URLSearchParams();
      if (data.q) params.set("q", data.q);
      if (data.connector) params.set("connector", data.connector);
      params.set("page", String(p));
      return `/stations?${params.toString()}`;
    };
    const cityPageUrl = (p) => {
      const params = new URLSearchParams();
      params.set("cityPage", String(p));
      return `/stations?${params.toString()}`;
    };
    head("10145a", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>EV Stations Directory | BayCharge.net</title>`);
      });
    });
    $$renderer2.push(`<main class="container svelte-10145a"><h1>EV Stations</h1> <form method="GET" class="search-wrap svelte-10145a"><div class="search svelte-10145a"><input name="q"${attr("value", data.q)} placeholder="Search by station, city, state, network" class="svelte-10145a"/> `);
    $$renderer2.select(
      { name: "connector", value: data.connector, class: "" },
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
      "svelte-10145a"
    );
    $$renderer2.push(` <button type="submit" class="svelte-10145a">Search</button></div></form> <p class="mt-2 text-sm"><a href="/connectors" class="text-blue-700">Browse all connector types</a></p> `);
    if (data.mode === "cities") {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="meta-row svelte-10145a"><span></span> <span class="total-badge svelte-10145a">Total: ${escape_html(data.cityTotal.toLocaleString())}</span></div> <ul class="cities svelte-10145a"><!--[-->`);
      const each_array_1 = ensure_array_like(data.cities);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let c = each_array_1[$$index_1];
        $$renderer2.push(`<li class="city-card svelte-10145a"><a${attr("href", `/city/${c.citySlug}`)} class="svelte-10145a"><div class="city-top svelte-10145a"><span class="city-name svelte-10145a">${escape_html(c.city)}</span> <span class="city-badge svelte-10145a">${escape_html(c.stationCount.toLocaleString())}</span></div> <div class="city-sub svelte-10145a">View charging stations <span class="city-arrow svelte-10145a">›</span></div></a></li>`);
      }
      $$renderer2.push(`<!--]--></ul> <nav class="pager svelte-10145a">`);
      if (data.cityPage > 1) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<a${attr("href", cityPageUrl(data.cityPage - 1))}>← Prev</a>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--> <span>Page ${escape_html(data.cityPage)} / ${escape_html(data.cityTotalPages)}</span> `);
      if (data.cityPage < data.cityTotalPages) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<a${attr("href", cityPageUrl(data.cityPage + 1))}>Next →</a>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></nav>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="meta-row svelte-10145a"><span></span> <span class="total-badge svelte-10145a">Total: ${escape_html(data.total.toLocaleString())}</span></div> <ul class="grid svelte-10145a"><!--[-->`);
      const each_array_2 = ensure_array_like(data.stations);
      for (let $$index_3 = 0, $$length = each_array_2.length; $$index_3 < $$length; $$index_3++) {
        let s = each_array_2[$$index_3];
        $$renderer2.push(`<li class="station-card svelte-10145a"><a${attr("href", `/station/${s.slugId}`)} class="svelte-10145a"><div class="card-top svelte-10145a"><h2 class="station-name svelte-10145a">${escape_html(s.station_name ?? `Station #${s.id}`)}</h2> <span class="view-chip svelte-10145a">View</span></div> <p class="city-line svelte-10145a">${escape_html(s.city)}</p> <p><span class="pill pill-network svelte-10145a">${escape_html(s.ev_network ?? "Unknown network")}</span></p> <div class="metrics-row svelte-10145a"><span class="metric svelte-10145a">⚡ L2 ${escape_html(s.ev_level2_evse_num ?? 0)}</span> <span class="metric svelte-10145a">🔋 DC ${escape_html(s.ev_dc_fast_num ?? 0)}</span> <span class="metric svelte-10145a">🔌 ${escape_html((s.ev_station_connectors ?? []).length)}</span></div> <div class="mt-2 flex flex-wrap gap-2"><!--[-->`);
        const each_array_3 = ensure_array_like([
          ...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))
        ].slice(0, 3));
        for (let i = 0, $$length2 = each_array_3.length; i < $$length2; i++) {
          let connector = each_array_3[i];
          $$renderer2.push(`<span${attr_class(
            `pill ${[
              "pill-cyan",
              "pill-sky",
              "pill-emerald",
              "pill-teal",
              "pill-indigo"
            ][i % 5]}`,
            "svelte-10145a"
          )}>${escape_html(connector)}</span>`);
        }
        $$renderer2.push(`<!--]--> `);
        if ([
          ...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))
        ].length > 3) {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<span class="pill pill-network svelte-10145a">+${escape_html([
            ...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))
          ].length - 3)} more</span>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]--></div></a></li>`);
      }
      $$renderer2.push(`<!--]--></ul> <nav class="pager svelte-10145a">`);
      if (data.page > 1) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<a${attr("href", pageUrl(data.page - 1))}>← Prev</a>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--> <span>Page ${escape_html(data.page)} / ${escape_html(data.totalPages)}</span> `);
      if (data.page < data.totalPages) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<a${attr("href", pageUrl(data.page + 1))}>Next →</a>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></nav>`);
    }
    $$renderer2.push(`<!--]--></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-2hsGREV9.js.map
