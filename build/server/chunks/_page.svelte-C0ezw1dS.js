import { h as head, X as ensure_array_like, Y as attr_class } from './index-zn2GAhdb.js';
import { a as attr, e as escape_html } from './attributes-BkpMuMEJ.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const pageUrl = (p) => {
      const params = new URLSearchParams();
      if (data.q) params.set("q", data.q);
      if (data.connector) params.set("connector", data.connector);
      params.set("page", String(p));
      return `/cities?${params.toString()}`;
    };
    const cityPageUrl = (p) => {
      const params = new URLSearchParams();
      params.set("cityPage", String(p));
      return `/cities?${params.toString()}`;
    };
    head("g4og1w", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Cities | BayCharge.net</title>`);
      });
    });
    $$renderer2.push(`<main class="container svelte-g4og1w"><h1 class="svelte-g4og1w">Cities</h1> <form method="GET" class="search-wrap svelte-g4og1w"><div class="search svelte-g4og1w"><input name="q"${attr("value", data.q)} placeholder="Search by station, city, state, network" class="svelte-g4og1w"/> `);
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
      "svelte-g4og1w"
    );
    $$renderer2.push(` <button type="submit" class="svelte-g4og1w">Search</button></div></form> <p class="mt-2 text-sm"><a href="/connectors" class="connector-link svelte-g4og1w">Browse all connector types</a></p> `);
    if (data.mode === "cities") {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="meta-row svelte-g4og1w"><span></span> <span class="total-badge svelte-g4og1w">Total: ${escape_html(data.cityTotal.toLocaleString())}</span></div> <ul class="cities svelte-g4og1w"><!--[-->`);
      const each_array_1 = ensure_array_like(data.cities);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let c = each_array_1[$$index_1];
        $$renderer2.push(`<li class="city-card svelte-g4og1w"><a${attr("href", `/city/${c.citySlug}`)} class="svelte-g4og1w"><div class="city-top svelte-g4og1w"><span class="city-name svelte-g4og1w">${escape_html(c.city)}</span> <span class="city-badge svelte-g4og1w">${escape_html(c.stationCount.toLocaleString())}</span></div> <div class="city-sub svelte-g4og1w">View charging stations <span class="city-arrow svelte-g4og1w">›</span></div></a></li>`);
      }
      $$renderer2.push(`<!--]--></ul> <nav class="pager svelte-g4og1w">`);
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
      $$renderer2.push(`<div class="meta-row svelte-g4og1w"><span></span> <span class="total-badge svelte-g4og1w">Total: ${escape_html(data.total.toLocaleString())}</span></div> <ul class="grid svelte-g4og1w"><!--[-->`);
      const each_array_2 = ensure_array_like(data.stations);
      for (let $$index_3 = 0, $$length = each_array_2.length; $$index_3 < $$length; $$index_3++) {
        let s = each_array_2[$$index_3];
        $$renderer2.push(`<li class="station-card svelte-g4og1w"><a${attr("href", `/station/${s.slugId}`)} class="svelte-g4og1w"><div class="card-top svelte-g4og1w"><h2 class="station-name svelte-g4og1w">${escape_html(s.station_name ?? `Station #${s.id}`)}</h2> <span class="view-chip svelte-g4og1w">View</span></div> <p class="city-line svelte-g4og1w">${escape_html(s.city)}</p> <p><span class="pill pill-network svelte-g4og1w">${escape_html(s.ev_network ?? "Unknown network")}</span></p> <div class="metrics-row svelte-g4og1w"><span class="metric svelte-g4og1w">⚡ L2 ${escape_html(s.ev_level2_evse_num ?? 0)}</span> <span class="metric svelte-g4og1w">🔋 DC ${escape_html(s.ev_dc_fast_num ?? 0)}</span> <span class="metric svelte-g4og1w">🔌 ${escape_html((s.ev_station_connectors ?? []).length)}</span></div> <div class="mt-2 flex flex-wrap gap-2"><!--[-->`);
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
            "svelte-g4og1w"
          )}>${escape_html(connector)}</span>`);
        }
        $$renderer2.push(`<!--]--> `);
        if ([
          ...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))
        ].length > 3) {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<span class="pill pill-network svelte-g4og1w">+${escape_html([
            ...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))
          ].length - 3)} more</span>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]--></div></a></li>`);
      }
      $$renderer2.push(`<!--]--></ul> <nav class="pager svelte-g4og1w">`);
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
//# sourceMappingURL=_page.svelte-C0ezw1dS.js.map
