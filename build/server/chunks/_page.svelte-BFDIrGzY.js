import { h as head, X as ensure_array_like, Y as attr_class } from './index-zn2GAhdb.js';
import { e as escape_html, a as attr } from './attributes-BkpMuMEJ.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const citySlug = data.city.toLowerCase().replaceAll(" ", "-");
    const pageUrl = (p) => {
      const params = new URLSearchParams();
      if (data.q) params.set("q", data.q);
      if (data.connector) params.set("connector", data.connector);
      params.set("page", String(p));
      return `/city/${data.state.toLowerCase()}/${citySlug}?${params.toString()}`;
    };
    head("12eff74", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>EV Charging in ${escape_html(data.city)} | BayCharge.net</title>`);
      });
    });
    $$renderer2.push(`<main class="container svelte-12eff74"><a href="/cities" class="back-link svelte-12eff74" aria-label="Back to city directory"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true" class="svelte-12eff74"><path d="M12.5 4.5 7 10l5.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg> City directory</a> <div class="title-row svelte-12eff74"><h1 class="svelte-12eff74">${escape_html(data.city)}</h1> <span class="total-badge svelte-12eff74">Total: ${escape_html(data.total.toLocaleString())}</span></div> <form method="GET" class="search-wrap svelte-12eff74"><div class="search svelte-12eff74"><input name="q"${attr("value", data.q)} placeholder="Search this city by station or network" class="svelte-12eff74"/> `);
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
      "svelte-12eff74"
    );
    $$renderer2.push(` <button type="submit" class="svelte-12eff74">Search</button></div></form> <ul class="grid svelte-12eff74"><!--[-->`);
    const each_array_1 = ensure_array_like(data.stations);
    for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
      let s = each_array_1[$$index_2];
      $$renderer2.push(`<li class="station-card svelte-12eff74"><a${attr("href", `/station/${s.slugId}`)} class="svelte-12eff74"><div class="card-top svelte-12eff74"><h2 class="station-name svelte-12eff74">${escape_html(s.station_name ?? `Station #${s.id}`)}</h2> <span class="view-chip svelte-12eff74">View</span></div> <p class="city-line svelte-12eff74">${escape_html(s.city)}</p> <p><span class="pill pill-network svelte-12eff74">${escape_html(s.ev_network ?? "Unknown network")}</span></p> <div class="metrics-row svelte-12eff74"><span class="metric svelte-12eff74">⚡ L2 ${escape_html(s.ev_level2_evse_num ?? 0)}</span> <span class="metric svelte-12eff74">🔋 DC ${escape_html(s.ev_dc_fast_num ?? 0)}</span> <span class="metric svelte-12eff74">🔌 ${escape_html((s.ev_station_connectors ?? []).length)}</span></div> <div class="mt-2 flex flex-wrap gap-2"><!--[-->`);
      const each_array_2 = ensure_array_like([
        ...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))
      ].slice(0, 3));
      for (let i = 0, $$length2 = each_array_2.length; i < $$length2; i++) {
        let connector = each_array_2[i];
        $$renderer2.push(`<span${attr_class(
          `pill ${[
            "pill-cyan",
            "pill-sky",
            "pill-emerald",
            "pill-teal",
            "pill-indigo"
          ][i % 5]}`,
          "svelte-12eff74"
        )}>${escape_html(connector)}</span>`);
      }
      $$renderer2.push(`<!--]--> `);
      if ([
        ...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))
      ].length > 3) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<span class="pill pill-network svelte-12eff74">+${escape_html([
          ...new Set((s.ev_station_connectors ?? []).map((c) => c.connector_type).filter(Boolean))
        ].length - 3)} more</span>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div></a></li>`);
    }
    $$renderer2.push(`<!--]--></ul> <nav class="pager svelte-12eff74">`);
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
    $$renderer2.push(`<!--]--></nav></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-BFDIrGzY.js.map
