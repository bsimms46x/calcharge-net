import { T as head } from './index-BrS9Qg4I.js';
import { h as html } from './html-FW6Ia4bL.js';
import { q as attr } from './attributes-B1PJBKSq.js';
import 'clsx';

const favicon = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='107'%20height='128'%20viewBox='0%200%20107%20128'%3e%3ctitle%3esvelte-logo%3c/title%3e%3cpath%20d='M94.157%2022.819c-10.4-14.885-30.94-19.297-45.792-9.835L22.282%2029.608A29.92%2029.92%200%200%200%208.764%2049.65a31.5%2031.5%200%200%200%203.108%2020.231%2030%2030%200%200%200-4.477%2011.183%2031.9%2031.9%200%200%200%205.448%2024.116c10.402%2014.887%2030.942%2019.297%2045.791%209.835l26.083-16.624A29.92%2029.92%200%200%200%2098.235%2078.35a31.53%2031.53%200%200%200-3.105-20.232%2030%2030%200%200%200%204.474-11.182%2031.88%2031.88%200%200%200-5.447-24.116'%20style='fill:%23ff3e00'/%3e%3cpath%20d='M45.817%20106.582a20.72%2020.72%200%200%201-22.237-8.243%2019.17%2019.17%200%200%201-3.277-14.503%2018%2018%200%200%201%20.624-2.435l.49-1.498%201.337.981a33.6%2033.6%200%200%200%2010.203%205.098l.97.294-.09.968a5.85%205.85%200%200%200%201.052%203.878%206.24%206.24%200%200%200%206.695%202.485%205.8%205.8%200%200%200%201.603-.704L69.27%2076.28a5.43%205.43%200%200%200%202.45-3.631%205.8%205.8%200%200%200-.987-4.371%206.24%206.24%200%200%200-6.698-2.487%205.7%205.7%200%200%200-1.6.704l-9.953%206.345a19%2019%200%200%201-5.296%202.326%2020.72%2020.72%200%200%201-22.237-8.243%2019.17%2019.17%200%200%201-3.277-14.502%2017.99%2017.99%200%200%201%208.13-12.052l26.081-16.623a19%2019%200%200%201%205.3-2.329%2020.72%2020.72%200%200%201%2022.237%208.243%2019.17%2019.17%200%200%201%203.277%2014.503%2018%2018%200%200%201-.624%202.435l-.49%201.498-1.337-.98a33.6%2033.6%200%200%200-10.203-5.1l-.97-.294.09-.968a5.86%205.86%200%200%200-1.052-3.878%206.24%206.24%200%200%200-6.696-2.485%205.8%205.8%200%200%200-1.602.704L37.73%2051.72a5.42%205.42%200%200%200-2.449%203.63%205.79%205.79%200%200%200%20.986%204.372%206.24%206.24%200%200%200%206.698%202.486%205.8%205.8%200%200%200%201.602-.704l9.952-6.342a19%2019%200%200%201%205.295-2.328%2020.72%2020.72%200%200%201%2022.237%208.242%2019.17%2019.17%200%200%201%203.277%2014.503%2018%2018%200%200%201-8.13%2012.053l-26.081%2016.622a19%2019%200%200%201-5.3%202.328'%20style='fill:%23fff'/%3e%3c/svg%3e";
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children, data } = $$props;
    head("12qhfyh", $$renderer2, ($$renderer3) => {
      $$renderer3.push(`<link rel="icon"${attr("href", favicon)}/> ${html(data?.monetization?.analyticsHeaderScript || "")} ${html(data?.monetization?.adGlobalHeaderScript || "")}`);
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
//# sourceMappingURL=_layout.svelte-NKXKIwBX.js.map
