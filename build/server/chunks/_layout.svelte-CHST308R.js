import { T as head } from './index-BrS9Qg4I.js';
import { h as html } from './html-FW6Ia4bL.js';
import './attributes-B1PJBKSq.js';
import 'clsx';

function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children, data } = $$props;
    head("12qhfyh", $$renderer2, ($$renderer3) => {
      $$renderer3.push(`<link rel="icon" type="image/png" href="/favicon.png"/> ${html(data?.monetization?.analyticsHeaderScript || "")} ${html(data?.monetization?.adGlobalHeaderScript || "")}`);
    });
    $$renderer2.push(`<div class="min-h-screen bg-white text-slate-900"><header class="border-b border-slate-200 bg-white"><div class="bc-container flex items-center justify-between py-3"><a href="/" class="flex items-center" aria-label="BayCharge.net home"><img src="/images/baycharge-logo-1_small.png" alt="BayCharge.net" class="h-12 w-auto"/></a> <div class="flex items-center gap-3"><nav class="flex items-center gap-5 text-sm font-medium text-slate-700"><a href="/">Home</a> <a href="/cities">Cities</a> <a href="/counties">Counties</a> <a href="/connectors">Connectors</a> <a href="/map">Map</a> <a href="/blog">Blog</a></nav> <button type="button" class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50" aria-label="Toggle search" title="Search"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg></button></div></div> `);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></header> `);
    if (data?.monetization?.adGlobalTop) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="bc-container my-4">${html(data.monetization.adGlobalTop)}</div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (data?.monetization?.adPageTop) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="bc-container my-4">${html(data.monetization.adPageTop)}</div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    children($$renderer2);
    $$renderer2.push(`<!----> `);
    if (data?.monetization?.adPageBottom) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="bc-container my-6">${html(data.monetization.adPageBottom)}</div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (data?.monetization?.adGlobalBottom) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="bc-container my-6">${html(data.monetization.adGlobalBottom)}</div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> ${html(data?.monetization?.analyticsFooterScript || "")} <footer class="mt-14 border-t border-slate-200 bg-slate-50"><div class="bc-container grid gap-6 py-10 md:grid-cols-3"><div><p class="text-base font-semibold">BayCharge.net</p> <p class="mt-2 text-sm text-slate-600">EV charging directory with city-first discovery and detailed station pages.</p></div> <div><p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Explore</p> <ul class="mt-2 space-y-2 text-sm"><li><a href="/cities">Browse cities</a></li> <li><a href="/counties">Browse counties</a></li> <li><a href="/map">Charging map</a></li> <li><a href="/blog">Charging blog</a></li></ul></div> <div><p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Top routes</p> <ul class="mt-2 space-y-2 text-sm"><li><a href="/city/san-francisco">San Francisco chargers</a></li> <li><a href="/city/oakland">Oakland chargers</a></li> <li><a href="/city/san-jose">San Jose chargers</a></li></ul></div></div></footer></div>`);
  });
}

export { _layout as default };
//# sourceMappingURL=_layout.svelte-CHST308R.js.map
