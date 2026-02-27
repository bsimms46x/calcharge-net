import { T as head, Y as ensure_array_like, Z as attr_class } from './index-BrS9Qg4I.js';
import { k as escape_html, q as attr } from './attributes-B1PJBKSq.js';
import { h as html } from './html-FW6Ia4bL.js';
import 'clsx';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const getLat = () => data.station.latitude ? Number(data.station.latitude) : null;
    const getLng = () => data.station.longitude ? Number(data.station.longitude) : null;
    const directionsUrl = () => {
      const lat = getLat();
      const lng = getLng();
      return lat && lng ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}` : null;
    };
    const embedUrl = () => {
      const lat = getLat();
      const lng = getLng();
      return lat && lng ? `https://www.google.com/maps?q=${lat},${lng}&z=14&output=embed` : null;
    };
    head("t4qahn", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.station.station_name ?? `Station ${data.station.id}`)} | BayCharge.net</title>`);
      });
    });
    $$renderer2.push(`<main class="bc-container py-8"><a href="/cities" class="text-sm text-[#1591D7]">← Back to cities</a> <div class="mt-4 grid gap-6 lg:grid-cols-[2fr,1fr]"><section class="bc-card p-6"><h1 class="text-3xl font-bold">${escape_html(data.station.station_name ?? `Station #${data.station.id}`)}</h1> <p class="mt-2 text-slate-600">${escape_html(data.station.street_address)}, ${escape_html(data.station.city)}, ${escape_html(data.station.state)} ${escape_html(data.station.zip)}</p> <div class="mt-4 flex flex-wrap gap-2"><span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">${escape_html(data.station.ev_network ?? "Unknown network")}</span> <span class="rounded-full bg-[#e8f5fc] px-3 py-1 text-xs font-semibold text-[#1591D7]">L2: ${escape_html(data.station.ev_level2_evse_num ?? 0)}</span> <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">DC Fast: ${escape_html(data.station.ev_dc_fast_num ?? 0)}</span></div> <div class="mt-6 border-t pt-5"><h2 class="text-xl font-semibold">Charging details</h2> <div class="mt-3 flex flex-wrap gap-2">`);
    if (data.station.ev_station_connectors.length) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.station.ev_station_connectors);
      for (let i = 0, $$length = each_array.length; i < $$length; i++) {
        let c = each_array[i];
        $$renderer2.push(`<span${attr_class(
          `rounded-full px-3 py-1 text-xs font-semibold ${[
            "bg-cyan-50 text-cyan-700",
            "bg-sky-50 text-sky-700",
            "bg-emerald-50 text-emerald-700",
            "bg-teal-50 text-teal-700",
            "bg-indigo-50 text-indigo-700"
          ][i % 5]}`,
          "svelte-t4qahn"
        )}>${escape_html(c.connector_type ?? "Unknown connector")}</span>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">Connector data unavailable</span>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="mt-6 border-t pt-5"><h2 class="text-xl font-semibold">Access &amp; pricing</h2> <p class="mt-2 text-slate-700">${escape_html(data.station.access_days_time ?? "Access hours not provided.")}</p> <p class="mt-2 text-slate-700">${escape_html(data.station.ev_pricing ?? "Pricing not provided.")}</p></div> `);
    if (data.photos?.length) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="mt-6 border-t pt-5"><h2 class="text-xl font-semibold">Photos</h2> <div class="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3"><!--[-->`);
      const each_array_1 = ensure_array_like(data.photos);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let photo = each_array_1[$$index_1];
        $$renderer2.push(`<img${attr("src", photo)}${attr("alt", `Photo of ${data.station.station_name ?? `Station ${data.station.id}`}`)} loading="lazy" class="h-36 w-full rounded-lg border object-cover" onerror="this.__e=event"/>`);
      }
      $$renderer2.push(`<!--]--></div></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (data.articleHtml) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="prose prose-slate article-content mt-6 max-w-none border-t pt-5 svelte-t4qahn"><h2>Local charging insights</h2> ${html(data.articleHtml)}</div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></section> <aside class="space-y-4"><div class="bc-card p-5"><h3 class="text-lg font-semibold">Quick actions</h3> <div class="mt-3 flex flex-wrap gap-2">`);
    if (directionsUrl()) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<a class="bc-btn px-3 py-1.5 text-xs"${attr("href", directionsUrl())} target="_blank" rel="noreferrer">Get directions</a>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <a class="bc-btn-outline px-3 py-1.5 text-xs"${attr("href", `/city/${(data.station.city ?? "").toLowerCase().replaceAll(" ", "-")}`)}>View city chargers</a></div></div> `);
    if (embedUrl()) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="bc-card overflow-hidden"><iframe title="Station map"${attr("src", embedUrl())} class="h-72 w-full border-0" loading="lazy"></iframe></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></aside></div></main>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-I4HV35Nf.js.map
